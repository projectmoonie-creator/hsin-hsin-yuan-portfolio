#!/usr/bin/env node

import { dirname, extname, join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import {
  assertSafeSvg,
  buildMonochromeSvg,
  verifySourceSha256,
} from "./prepare-collaboration-logos.mjs";

const WHITE = Object.freeze({ r: 1, g: 1, b: 1 });

export function prepareIdentityProfileLogos({ baseDir, profiles }) {
  if (!Array.isArray(profiles)) throw new Error("identityProfiles must be an array");
  const prepared = [];

  for (const profile of profiles) {
    const logo = profile.logo;
    if (!logo) continue;
    const sourcePath = join(baseDir, logo.sourceFile);
    const source = readFileSync(sourcePath);
    verifySourceSha256(source, logo.sourceSha256, profile.id);
    const extension = extname(logo.sourceFile).toLowerCase();
    const mime = extension === ".png" ? "image/png" : "image/svg+xml";
    if (mime === "image/svg+xml") assertSafeSvg(source.toString("utf8"));

    const derivative = buildMonochromeSvg({
      source,
      mime,
      width: logo.dimensions.width,
      height: logo.dimensions.height,
      targetRgb: WHITE,
    });
    const outputRelative = join("public", logo.src.replace(/^\//, ""));
    const outputPath = join(baseDir, outputRelative);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, derivative);
    prepared.push(outputRelative);
  }

  return prepared;
}

function main() {
  const baseDir = process.cwd();
  const site = JSON.parse(readFileSync(join(baseDir, "data/site.json"), "utf8"));
  const prepared = prepareIdentityProfileLogos({ baseDir, profiles: site.identityProfiles });
  console.log(`Prepared ${prepared.length} identity profile logo derivative${prepared.length === 1 ? "" : "s"}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
