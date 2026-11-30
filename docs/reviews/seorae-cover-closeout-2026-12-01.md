# Portfolio cover — production release complete

Published: 2026-12-01 (Asia/Taipei).
Production: https://hsinhsinyuan.com/zh/ and https://hsinhsinyuan.com/en/
Source: 50743c276d3ff399bf3ffb4eadc28fac7e8c1a8f (origin/main read back).
Deployment: dpl_CA9z3adbGCoGTqrpGLUAxeYUfcMr, production READY, canonical aliases confirmed.
Rollback: dpl_C4EN9CZj7kinLQGVyGkSQ9Y4mUtS.

The approved 3554 portrait uses the accepted left-aligned small framing, black space, thin outline and acid-green rule. No generated fill. Public JPEG metadata removed without changing pixels. Source SHA256: 55493f38743012270716708b9c09bbcd96156f686f42daac770b23c177377f1f. APP1/APP13/COM scan empty.

## Verification

181/181 tests pass; build, Figma export, design contract, six featured reels and six hero derivatives pass. Production dependency audit reports zero vulnerabilities. Contact/API/env/domain configuration unchanged; no Contact submission performed.
Live English and Chinese desktop/mobile visually checked. Desktop 1440x1000: frame 300x375 at x64; mobile 390x844: frame 220x275 at x19.5. No horizontal overflow in measured views. Live screenshots: live-desktop.jpg (Chinese), live-mobile.jpg (English). Full no-JS/reduced-motion browser matrix was not rerun; static regression tests cover those paths.

## Reviews

Independent local review PASS. After explicit authorization to share nonpublic code differences, Claude opus-5-5 and Gemini 3.8 Flash each returned PASS. Reports: evidence/seorae-cover-2026-12-01/claude.md and gemini.md. Packet SHA256 d3da1ffee11edfa2c0870b0d6f63ea1a73cd2b4ecc9001e4e27909fbe25c49fd. Low-priority observations: desktop sizes overstates the 300px slot, harmless legacy CSS variables and justify-self declaration. No changes required for this accepted visual release.

## Post-publish PageSpeed (single diagnostic run)

Report: https://pagespeed.web.dev/analysis/https-hsinhsinyuan-com-en/65b75q7glvdcq7tvprldq2?form_factor=mobile
Captured 2026-12-01 01:01 GMT+8, after READY, exact /en/ canonical production URL. No CrUX field data. Lighthouse 13.6.0, emulated Moto G Power, Slow 4G, initial single-page load, HeadlessChromium 157.0.8103.38.
Performance 100, Accessibility 96, Best Practices 100, SEO 100.
FCP 0.9s; LCP 1.0s; TBT 0ms; CLS 0; Speed Index 1.0s; total transfer 12,513 KiB.

Prioritized follow-up observations (outside cover scope):
1. First party: archive trailer/credit links have insufficient touch target spacing. Consider a separate accessibility package.
2. First party: media transfer dominated by existing Slow Steps desktop/mobile video candidates (7,254.2 / 2,240.2 KiB); this resembles the already documented nonreproduced PageSpeed signal. Do not change runtime from one lab run. Existing poster image delivery has estimated savings 433 KiB.
3. Third party: Mirror Media image 1,649.5 KiB and TaiwanPlus image 386.5 KiB contribute to transfer; investigate only in a separate media delivery package.

No matching preceding canonical production baseline established in this check. The older Vercel-alias baseline is not comparable; no improvement claim made. Decision: accept cover release; record unrelated findings without runtime changes. Raw report evidence saved in pagespeed-evidence.txt.

## Closeout authorization and durability

Producer requested all closeout review, commits and pushes on 2026-12-01. This documentation-only follow-up records completed reviews and live evidence; no runtime, current rules, assets or public output change. Existing dual-provider reviews remain applicable to runtime 50743c2. A local independent reviewer returned PASS on the evidence-only closeout and concurred no new external review is needed; report archived as closeout-local.md. The non-force push includes main, a uniquely named backup branch and annotated seorae-cover-2026-12-01-closed tag; Git integration may build the identical site. Exact commit/ref and deployment readbacks are retained in task outputs after push (avoids recursive evidence commits).

Remaining risks: full no-JS/reduced-motion browser matrix was not rerun; no full-matrix PASS is claimed. Screenshots, final review reports and minimal model provenance are archived in this repository. Raw reviewer streams and local intermediate previews remain local working material, not unique source changes or deliverables. The protected producer document is not part of this isolated checkout and was never staged or altered. Contact remains outside this package; older Contact status should not be inferred as freshly verified.

Exact next action: maintenance; await the producer's next bounded request. No further cover changes are pending.

Plain-language closeout: the approved photo is now live in both languages and screen sizes; this is a real production release, not a rehearsal. Nothing blocks the cover package. Next work starts only from a new request.
