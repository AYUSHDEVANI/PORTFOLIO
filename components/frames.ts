export const LAST_FRAME = 575;
const groupSize = 24;

// Display the closest decoded frame in the direction of travel.
export function createRenderer(
  canvas: HTMLCanvasElement,
  onPaint?: (frame: number) => void,
) {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  let frame = -1,
    target = -1,
    reduced = false,
    raf = 0;
  const sequence = openSequence(schedule, () => frame);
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
    ctx.drawImage(sequence.frames.get(best)!, 0, 0);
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

function openSequence(ready: () => void, pinned: () => number) {
  const source = (n: number) =>
    "/frames/" + String(n).padStart(4, "0") + ".webp";
  const directory = "/sequence/";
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
      group > 23 ||
      packs.has(group) ||
      pending.has(group) ||
      failed.has(group)
    )
      return;
    const abort = new AbortController();
    pending.set(group, abort);
    fetch(directory + group + ".bin", { signal: abort.signal })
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
      bitmaps.size > 0 &&
      !failed.has(Math.floor(n / groupSize))
    )
      return;
    if (!blob && n !== target) return;
    decoding.add(n);
    const input = blob
      ? Promise.resolve(blob)
      : fetch(source(n), { signal: controller.signal }).then((r) => r.blob());
    input
      .then((b) => createImageBitmap(b))
      .then((bitmap) => {
        if (disposed || Math.abs(n - target) > 16) bitmap.close();
        else {
          bitmaps.set(n, bitmap);
          ready();
        }
      })
      .catch(() => {
        if (disposed) return;
        if (!blob) unavailable.add(n);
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
    for (let i = 1; i <= 6; i++) decode(target + i * direction * stride);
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
      // Keep the first second ready for instant scrolling. Fetch the next
      // second only once playback starts. A static poster needs no pack.
      if (!reduced || n !== 0) requestPack(group);
      if (!reduced && n !== 0) requestPack(group + direction);
      for (const [key, bitmap] of bitmaps) {
        const distance = (key - n) * direction;
        if (key !== pinned() && (distance > 12 || distance < -4)) {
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
