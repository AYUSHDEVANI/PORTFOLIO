// Group one second of footage per request. Each WebP carries its own RIFF size.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const output = "public/sequence";
const folder = "frames";
mkdirSync(output, { recursive: true });
for (let index = 0; index < 24; index++) {
  const frames = Array.from({ length: 24 }, (_, offset) => {
    const id = String(index * 24 + offset).padStart(4, "0");
    const bytes = readFileSync("public/" + folder + "/" + id + ".webp");
    if (bytes.readUInt32LE(4) + 8 !== bytes.length)
      throw Error("Invalid frame " + id);
    return bytes;
  });
  writeFileSync(output + "/" + index + ".bin", Buffer.concat(frames));
}
