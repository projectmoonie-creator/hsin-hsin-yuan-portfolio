import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import * as identityLogoAssets from "../scripts/prepare-identity-profile-logos.mjs";

const root = process.cwd();

test("package exposes the offline identity profile logo preparation command", () => {
  const packageJson = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

  assert.equal(
    packageJson.scripts["identity:prepare"],
    "node scripts/prepare-identity-profile-logos.mjs",
  );
  assert.equal(existsSync(join(root, "scripts/prepare-identity-profile-logos.mjs")), true);
});

test("identity profile logos freeze verified sources into local monochrome derivatives", () => {
  assert.equal(typeof identityLogoAssets.prepareIdentityProfileLogos, "function");

  const records = JSON.parse(readFileSync(join(root, "data/site.json"), "utf8")).identityProfiles;
  assert.equal(records.length, 3);

  for (const profile of records) {
    const source = readFileSync(join(root, profile.logo.sourceFile));
    const actual = createHash("sha256").update(source).digest("hex");
    assert.equal(actual, profile.logo.sourceSha256, profile.id);
    assert.equal(profile.logo.sourceTreatment, "monochrome-white");
    assert.match(profile.logo.src, /^\/assets\/logos\/identity-[a-z0-9-]+-mono\.svg$/);
    assert.equal(existsSync(join(root, "public", profile.logo.src.slice(1))), true);
  }
});
