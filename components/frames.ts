export const LAST_FRAME = 575;
function useFullHD() {
  const { connection, deviceMemory } = navigator as Navigator & {
    connection?: {
      saveData?: boolean;
      effectiveType?: string;
    };
    deviceMemory?: number;
  };
  if (
    connection?.saveData ||
    (connection?.effectiveType && connection.effectiveType !== "4g") ||
    (deviceMemory && deviceMemory <= 2)
  )
    return false;
  return Math.max(innerWidth, (innerHeight * 16) / 9) * devicePixelRatio > 1100;
}

// Display the closest decoded frame in the direction of travel.
export function createRenderer(
  canvas: HTMLCanvasElement,
  onPaint?: (frame: number) => void,
) {
  // Select once per mount so rotating or resizing never resets playback.
  const hd = useFullHD();
  canvas.width = hd ? 1920 : 1280;
  canvas.height = hd ? 1080 : 720;
  const ctx = canvas.getContext("2d", { alpha: false })!;
  let frame = -1,
    target = -1,
    reduced = false,
    raf = 0;
  const sequence = openSequence(schedule, () => frame, hd);
  function schedule() {
    if (!raf && frame !== target) raf = requestAnimationFrame(paint);
  }
  function paint() {
    raf = 0;
    const step = Math.sign(target - frame);
    if (!step) return;
    let best = -1;
    for (const n of sequence.frames.keys()) {
      if (
        n !== target &&
        (reduced ||
          frame < 0 ||
          (n - frame) * step <= 0 ||
          (target - n) * step < 0)
      )
        continue;
      if (best < 0 || Math.abs(target - n) < Math.abs(target - best)) best = n;
    }
    if (best < 0) return;
    ctx.drawImage(
      sequence.frames.get(best)!,
      0,
      0,
      canvas.width,
      canvas.height,
    );
    frame = best;
    canvas.dataset.frame = String(frame);
    onPaint?.(frame);
  }
  return {
    draw(n: number, reduce = false) {
      target = n;
      reduced = reduce;
      sequence.draw(n, reduce);
      schedule();
    },
    dispose() {
      cancelAnimationFrame(raf);
      sequence.dispose();
    },
  };
}

function openSequence(ready: () => void, pinned: () => number, hd: boolean) {
  const groupSize = hd ? 8 : 16;
  let posterFailed = false;
  const source = (n: number) =>
    hd && !posterFailed && n === 0
      ? "/hd/poster.webp?v=2"
      : "/frames/" + String(n).padStart(4, "0") + ".webp?v=2";
  const directory = hd ? "/hd/" : "/sequence/";
  const packs = new Set<number>();
  const pending = new Map<number, AbortController>();
  const blobs = new Map<number, Blob>();
  const unavailable = new Set<number>();
  const failed = new Set<number>();
  const bitmaps = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  const controller = new AbortController();
  let target = -1,
    direction = 1,
    disposed = false,
    reduced = false,
    stride = 1;
  function requestPack(group: number) {
    if (
      group < 0 ||
      group * groupSize > LAST_FRAME ||
      packs.has(group) ||
      pending.has(group) ||
      failed.has(group)
    )
      return;
    const abort = new AbortController();
    pending.set(group, abort);
    fetch(directory + group + ".bin?v=2", { signal: abort.signal })
      .then(async (response) => {
        if (!response.ok) throw Error("Unavailable frame group");
        const data = await response.arrayBuffer();
        if (disposed || abort.signal.aborted) return;
        const view = new DataView(data);
        let offset = 0;
        for (let i = 0; i < groupSize; i++) {
          const bytes = view.getUint32(offset + 4, true) + 8;
          blobs.set(
            group * groupSize + i,
            new Blob([new Uint8Array(data, offset, bytes)], {
              type: "image/webp",
            }),
          );
          offset += bytes;
        }
        packs.add(group);
      })
      .catch(() => {
        if (!abort.signal.aborted) failed.add(group);
      })
      .finally(() => {
        if (pending.get(group) === abort) pending.delete(group);
        if (!disposed) fill();
      });
  }
  function decode(n: number) {
    if (
      n < 0 ||
      n > LAST_FRAME ||
      unavailable.has(n) ||
      decoding.has(n) ||
      bitmaps.has(n) ||
      decoding.size >= 4
    )
      return;
    const blob = blobs.get(n);
    if (
      !blob &&
      n !== 0 &&
      (hd || bitmaps.size > 0) &&
      !failed.has(Math.floor(n / groupSize))
    )
      return;
    if (!blob && n !== target) return;
    decoding.add(n);
    async function bitmapForFrame() {
      if (blob) return createImageBitmap(blob);
      // Use the same image cache as the CSS background and preload.
      if (hd && n === 0 && !posterFailed) {
        const poster = new Image();
        poster.src = source(n);
        await poster.decode();
        return createImageBitmap(poster);
      }
      const response = await fetch(source(n), { signal: controller.signal });
      return createImageBitmap(await response.blob());
    }
    bitmapForFrame()
      .then((bitmap) => {
        if (disposed || Math.abs(n - target) > 16) bitmap.close();
        else {
          bitmaps.set(n, bitmap);
          ready();
        }
      })
      .catch(() => {
        if (disposed) return;
        if (!blob && hd && n === 0 && !posterFailed) posterFailed = true;
        else if (!blob) unavailable.add(n);
        else {
          blobs.delete(n);
          failed.add(Math.floor(n / groupSize));
        }
      })
      .finally(() => {
        decoding.delete(n);
        if (!disposed) fill();
      });
  }
  function fill() {
    decode(target);
    if (reduced) return;
    for (let i = 1; i <= (hd ? 4 : 6); i++)
      decode(target + i * direction * stride);
    for (let i = 1; i <= 2; i++) decode(target - i * direction);
  }
  return {
    frames: bitmaps,
    draw(n: number, reduce = false) {
      if (n === target && reduced === reduce) return;
      const delta = n - target;
      if (delta) {
        direction = Math.sign(delta);
        stride = Math.min(2, Math.abs(delta));
      }
      target = n;
      unavailable.delete(n);
      reduced = reduce;
      const group = Math.floor(n / groupSize);
      for (const [key, abort] of pending)
        if (Math.abs(key - group) > 2) {
          abort.abort();
          pending.delete(key);
        }
      // Keep the first pack ready for instant scrolling. Fetch the next
      // pack only once playback starts. A static poster needs no pack.
      if (!reduced || n !== 0) requestPack(group);
      if (!reduced && n !== 0) requestPack(group + direction);
      for (const [key, bitmap] of bitmaps) {
        const distance = (key - n) * direction;
        if (
          key !== pinned() &&
          (distance > (hd ? 8 : 12) || distance < (hd ? -2 : -4))
        ) {
          bitmap.close();
          bitmaps.delete(key);
        }
      }
      fill();
    },
    dispose() {
      disposed = true;
      controller.abort();
      for (const abort of pending.values()) abort.abort();
      for (const bitmap of bitmaps.values()) bitmap.close();

      blobs.clear();
      packs.clear();
      bitmaps.clear();
    },
  };
}
