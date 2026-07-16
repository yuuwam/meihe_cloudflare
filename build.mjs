import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const outputDir = "dist";
await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp("index.html", `${outputDir}/index.html`);

for (const item of ["assets", "images", "css", "js", "_headers", "_redirects"]) {
  if (existsSync(item)) {
    await cp(item, `${outputDir}/${item}`, { recursive: true });
  }
}

console.log("Build complete: dist/index.html");
