import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { transform } from "lightningcss";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "css", "mirul.css");
const outputPath = join(root, "css", "mirul.min.css");

const source = await readFile(sourcePath, "utf8");

const { code, warnings } = transform({
  filename: sourcePath,
  code: Buffer.from(source),
  minify: true,
  sourceMap: false,
});

await writeFile(outputPath, code);

if (warnings.length) {
  for (const warning of warnings) {
    console.warn(`[mirul] ${warning.message}`);
  }
}

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
console.log(
  `[mirul] built css/mirul.min.css — ${kb(Buffer.byteLength(source))} → ${kb(code.length)}`,
);
