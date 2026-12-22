// Each pass spans the entire film. The first provides every eighth frame,
// then subsequent passes fill the gaps without depending on scroll direction.
const passes = [0, 4, 2, 6, 1, 5, 3, 7];

export function motionFrames(ready: () => void, lastFrame: number) {
  const controller = new AbortController();
  const { signal } = controller;
  const blobs = new Map<number, Blob>();
  const frames = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  let target = 0;
  let direction = 1;
  let next = 0;
  let loading = false;
  let moving = false;

  async function load() {
    if (loading || signal.aborted) return;
    loading = true;
    while (next < (moving ? passes.length : 1) && !signal.aborted) {
      const start = passes[next++];
      try {
        const response = await fetch("/motion/" + start + ".bin", { signal });
        if (!response.ok) throw Error("Missing motion pass");
        const data = await response.arrayBuffer();
        if (signal.aborted) break;
        const view = new DataView(data);
        let offset = 0;
        for (let i = start; i <= lastFrame; i += 8) {
          const size = view.getUint32(offset + 4, true) + 8;
          blobs.set(
            i,
            new Blob([new Uint8Array(data, offset, size)], {
              type: "image/webp",
            }),
          );
          offset += size;
        }
        fill();
      } catch {
        // Other passes and full-resolution packs work independently.
      }
    }
    loading = false;
  }

  function decode(n: number) {
    const blob = blobs.get(n);
    if (!blob || frames.has(n) || decoding.has(n) || decoding.size >= 2) return;
    decoding.add(n);
    createImageBitmap(blob)
      .then((bitmap) => {
        if (signal.aborted || Math.abs(n - target) > 20) bitmap.close();
        else {
          frames.set(n, bitmap);
          ready();
        }
      })
      .catch(() => blobs.delete(n))
      .finally(() => {
        decoding.delete(n);
        fill();
      });
  }

  function fill() {
    if (signal.aborted || !moving) return;
    // Prefer frames we can present now, then prepare the next few.
    for (let i = 0; i < 8; i++) decode(target - i * direction);
    for (let i = 1; i <= 16; i++) decode(target + i * direction);
  }

  return {
    frames,
    draw(n: number, reduce: boolean) {
      if (reduce || signal.aborted) return;
      if (target !== n) direction = Math.sign(n - target);
      target = n;
      if (n > 0) moving = true;
      for (const [index, bitmap] of frames) {
        if (Math.abs(index - target) > 16) {
          bitmap.close();
          frames.delete(index);
        }
      }
      if (next < (moving ? passes.length : 1)) void load();
      fill();
    },
    dispose() {
      controller.abort();
      for (const bitmap of frames.values()) bitmap.close();
      frames.clear();
      blobs.clear();
    },
  };
}
