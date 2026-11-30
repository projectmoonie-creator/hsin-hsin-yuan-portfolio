# Production release review — PASS

2026-12-01. Independent, same-environment cold-context Codex review; reviewer did not implement the change. This is the WORK-CHARTER §四-1 substitute lane, not heterogeneous or dual-provider consensus. External Claude/Gemini reviews were not completed; independent external follow-up remains deferred.

Reviewed frozen packet SHA-256 `d3da1ffee11edfa2c0870b0d6f63ea1a73cd2b4ecc9001e4e27909fbe25c49fd`, actual working-tree diff against `39e18219faaebff70a3e64daa12b1030a8e0d0d3`, Hero renderer/CSS, source configuration, delivery manifest, Figma changes, tests, and authorization record.

No actionable release defect found.

- Accepted-preview parity: `src/styles.css` and `scripts/build-site.mjs` are byte-identical to `../cover-preview`; parsed `data/site.json` is identical (formatting only differs). The canonical JPEG and all six derivatives are also byte-identical. No new image generation or pixel alteration is introduced by this release promotion.
- Geometry: `scripts/build-site.mjs:174` uses cover-aware start scale and proportional end scale; `src/styles.css:1682` uses the same static cover height for motion. Desktop/mobile portrait dimensions and stage sizes match the approved variant. Reduced-motion retains static cover sizing.
- Integrity/scope: independently verified the canonical JPEG and six derivative SHA-256 values against the manifest. Non-Hero site data is unchanged. No `api/`, client runtime, or Vercel configuration changes are present; Contact behavior is preserved. Existing images remain in place. Diff is confined to Hero source, corresponding assets/tests/Figma outputs, and release documentation.
- Validation evidence: `../release-tests.log` records 181 tests passed, zero failures. Independent `git diff --check` passed. Full build/Figma/audit checks are reported in the frozen packet; this read-only reviewer did not rerun mutating generators or use a browser.

This PASS covers the reviewed release source, not completion of deployment. Commit must include the seven new image files and exclude the untracked `node_modules` link. Exact remote-main readback, Ready production deployment identity, and public desktop/mobile verification remain release-owner obligations before reporting completion. Independent external second-eye follow-up should be retained as deferred provenance, not represented as completed review.
