## Verdict: **PASS**

No release blockers or regressions found in the supplied diff. The findings below are Low or Info and do not need changes before the Production push.

### Geometric coverage: verified

- **Source cover scale.** The frame is 4:5 (0.8) and the source is 853/1280 (0.66641), so the cover scale is 1024/853 ≈ 1.20047. `max(1.20, 1.20047)` gives an image width of exactly the frame width. The 120% height covers vertically, and the 4% focal point leaves no top gutter (image top ≈ −0.008H).
- **Delivered derivatives.** 640×960 and 852×1278 are exactly 2:3, which is slightly wider than the source. Even if `focalPercent` rounds the cover scale down to `120%`, the delivered images still cover the frame exactly. Only the 853×1280 `<img>` fallback could show a sub-pixel (~0.14px) shortfall, and every viewport matches one of the `<source>` media queries, so that fallback is effectively never shown.
- **Static and animated states.** `--hero-static-scale` drives the static height and the animated height (`build-site.mjs`, `styles.css:1678`). Start and end transforms are derived from the same cover-adjusted start scale, with the original 1.26/1.20 ratio preserved. This is consistent across the wide, stacked and mobile layouts.
- **Figma export.** It uses the same `max(startScale, 0.8/sourceAspect)` formula, and the new test checks that the image fills both frames with no gutters.

### Scope and consistency: verified

- The changes are limited to hero data, hero CSS and markup, the Figma hero layers, tests, and one design-contract clause. Typography, copy, Contact, environment and domain are untouched.
- The source SHA, dimensions, derivative inventory (6), widths (640/852, no upscaling), manifest binding and preload paths all agree between `data/site.json` and the tests.
- The original image and old derivatives are not deleted, as required.

### Non-blocking findings

| Sev | File | Finding |
|---|---|---|
| Low | `data/site.json` (desktop `sizes`) | `(min-width: 1281px) 47vw, 90vw` overstates the real 300px slot. At DPR 1 desktop, browsers fetch 852 when 640 would do. The cost is a few KB and it matches the approved preview. Can be tightened in a later pass. |
| Low | `build-site.mjs` / `tests/build-site.test.mjs` | `--hero-motion-start-scale` and `--hero-motion-end-scale` are still emitted and pinned by a test, but the image height no longer reads them. They are harmless leftovers. No test asserts the `--hero-*-cover-scale` values themselves. |
| Low | `src/styles.css` `.hero-media` | `justify-self: start` does nothing now that the parent is a flex container. Left alignment actually comes from the stage's `justify-content: flex-start`. |
| Info | `data/site.json` | The heroMedia block was reformatted from inline to expanded JSON. This is noise in the diff only; there is no semantic change. |
| Info | asset paths | The public filenames and directory (`hsin-seorae-3554`, `hero-seorae`) expose the studio label and frame number. Fine if that attribution is intended. |

### Evidence still required (outside this packet)

1. **Commit scope.** `git diff --stat 39e1821..50743c2` should match this packet plus the binary hero assets and generated Figma artifacts only. `node_modules` is untracked and must stay out of the commit.
2. **Source metadata.** The public source JPEG `/assets/portfolio/hsin-seorae-3554.jpg`, not just the derivatives, should have no APP1, APP13 or COM segments. The packet asserts it was sanitized, but the binary is not included here.
3. **Push and deployment.** Do a fast-forward push to `origin/main`, read back the remote main SHA (expect `50743c2`), confirm the new deployment is READY on hsinhsinyuan.com, then run the public desktop and mobile browser checks. Keep `dpl_C4EN9CZj7kinLQGVyGkSQ9Y4mUtS` as the rollback target. Do not declare completion until the browser matrix and post-production readback are done.
