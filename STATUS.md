# Portfolio Status

Updated: 2026-09-29

State: `READY`

## Current Bounded Package — Hero Reel And Timecode HUD (2026-09-29)

- Producer approval (2026-09-29, lo-fi proposal accepted in chat): replace the
  AI-looking laptop Hero with owned-work footage, add a silent Hero reel plus a
  "Play with sound" dialog for the 30-second portfolio film, add a decorative
  scroll timecode HUD, and fix the header overlap defect. Envelope: local
  source/tests/docs, commits on `codex/hero-cover-refresh`, one static Preview.
  Excluded: `main`, Production, alias/domain, Contact.
- Baseline `78792e7`; owned paths: `data/site.json` heroMedia, Hero
  derivatives, `public/assets/hero-reel/`, `scripts/build-site.mjs` Hero/HUD
  markup, `scripts/lib/portfolio-contract.mjs` reel contract, `src/hero-reel.js`,
  `src/timeline-hud.js`, `src/site-motion.js`, `src/styles.css`, tests, Figma
  export, design contract, Bible QA line.
- Hero still: `hero-paris-stage-acrobats.jpg` from the producer's My Art, My
  Voice master (external drive), rights `user-supplied-local-source`.
- Gates: full `197/197`, fresh build, design-contract audit pass; Playwright
  desktop 1440 / mobile 390 / reduced-motion checks pass (H.264 playback
  verified with VP9 stand-ins because the sandbox Chromium lacks H.264).
- Open items: (1) the film's music is the code-generated placeholder; replace
  with the producer's Artlist track and re-encode `hsin-hsin-yuan-promo-30s.mp4`;
  (2) Dragon TV and Screenhouse marks are illegible at logo-wall size;
  (3) empty Official-page thumbnail placeholders; (4) external review not yet run.
- Exact next action: push the branch (producer's machine holds Git credentials),
  then create the standing-authorized Preview Shareable Link for review.

## Current Bounded Package — Identity Profile Logo Presentation

- Scope: replace the Contact text links for LinkedIn, Instagram, and GitHub
  with a larger, clean, monochrome logo cluster. URLs, Person JSON-LD
  `sameAs`, Privacy routing, and the existing platform wall remain unchanged.
- Sources are frozen locally with provenance: LinkedIn official `[in]` vector,
  GitHub official Invertocat, and the pinned Simple Icons Instagram mark. The
  public derivatives are self-contained SVGs with accessible `aria-label`
  links and no visible label text.
- Implementation commit: `e01be1c` on `codex/hero-cover-refresh`; no push,
  merge, `main`, or Production action was taken.
- Gates: focused and full `189/189` tests, fresh build, design-contract audit,
  Figma export, `npm audit --omit=dev` with zero vulnerabilities, and bilingual
  desktop/mobile Playwright checks all pass. `featured-reels:check` remains an
  existing open item caused only by untouched iCloud ` 2` conflict copies.
- Preview: Vercel `dpl_BSjqYTA37EAUKVquSnFQsxNjGEAp`, target `preview`,
  `READY`, URL `https://hsin-hsin-yuan-portfolio-preview-flhnvluve.vercel.app`.
  A new Shareable Link replaced the prior sole link; its access token remains
  outside the repository.
- Exact next action: choose whether to merge locally, push/create a PR, or
  keep this branch as-is. Production remains unchanged.

## Current Operating Rule — One Authorization Envelope Per Package

- The producer retired repeated action-by-action approval prompts on
  2026-08-13. Each bounded package now records one authorization envelope:
  goal, covered action classes, conditions, exclusions, and end point.
- Clear natural language is sufficient. When all enumerated package actions are
  authorized once, do not ask separately for review dispatch, Git push,
  `main`, Preview/Shareable Link, Production, alias/domain, or Contact actions
  already inside that envelope, and never require a prescribed approval phrase.
- Stop once only for scope expansion, a failed gate, or an unresolved material
  cost, recipient, private/secret destination, or destructive target. Bundle
  all foreseeable uncovered decisions into that one request. Silence remains
  non-authorization, and standing authorization remains revocable.
- This governance-only correction authorizes its local documentation and skill
  edits only. It does not itself authorize Contact configuration/submission,
  email, Git push, `main`, Production, alias/domain changes, purchases,
  destructive actions, or protected-file changes.

## Current Release Package — 8/24 Candidate To Main And Production

- Authorization: on 2026-08-24 the producer approved one integrated envelope
  to fast-forward the completed 8/24 candidate through `main` and Git-integrated
  Production, then perform public sitemap and Search Console readback plus one
  canonical-public Is Agentic scan. The completed bilingual Privacy pages and
  concise root `llms.txt` are the release priority.
- The same envelope permits the machine-readable `robots.txt` directive
  `Content-Signal: search=yes, ai-input=yes, ai-train=no`, implemented test-first
  and reviewed with the release. Content Signals are preference declarations,
  not technical crawler enforcement or a substitute for copyright terms.
- Covered actions: bounded local tests/source/docs, necessary read-only official
  research, full release gates, frozen Claude and Gemini review packets, coherent
  commits, non-force active-branch push, fast-forward-only `main` update,
  Git-integrated Production, exact remote/deployment readback, authenticated
  Search Console read-only inspection, and an anonymous canonical-public Is
  Agentic observation.
- Gates: focused RED/GREEN, full suite and build, design/media/privacy/protected-
  file checks, independent review and local adjudication, a Ready Production
  sourced from the intended commit, and public verification of Privacy,
  `llms.txt`, sitemap, robots/Content-Signal, and canonical response identity.
- Local pre-release gates are green: valid focused RED then 1/1 GREEN, full
  181/181, fresh build, design-contract audit, six Featured derivatives, zero
  production dependency vulnerabilities, generated-output privacy scan,
  protected-file baseline, and all 12 English/Chinese × desktop/mobile ×
  normal/reduced-motion/no-JavaScript browser cases. The two mobile-normal MP4
  aborts per locale are the existing tested warm-handoff cancellation, not a
  new runtime failure; no video code changed.
- Frozen packet SHA-256 is
  `e1c662651829639effc5a2738b3661e9a63c02c4e5e07fdcb79b5b4cc9f33915`.
  Gemini requested/observed/completed `gemini-3.7-flash`, returned `PASS`, and
  reported zero findings. Claude dynamic-`opus` attempt
  `4b1aa2df-9f1a-4cf5-abdb-d39538e623de` ended `claude-process-failed` with
  ambiguous dispatch and no observed/completed model or usable review; it was
  not retried or rerouted, so no dual-review consensus is claimed. Local
  adjudication is `PASS` for the bounded release.
- Hard exclusions: Contact or email submission/configuration/reset; duplicate
  sitemap submission or a new indexing request; domain/alias changes; purchases;
  analytics; homepage copy, works, media, or interaction changes; force/history
  rewrite; destructive actions; the protected untracked document; and sending a
  Preview token or private URL to Is Agentic.
- End point: record the public readbacks, Search Console state, canonical Is
  Agentic result and adjudication, exact Git/deployment identities, and the next
  bounded action. A failed gate stops public mutation; an in-scope defect may be
  corrected test-first and re-verified before continuing.
- Release completed at commit
  `39e18219faaebff70a3e64daa12b1030a8e0d0d3`; `origin/main` and the active
  branch read back at that exact SHA before closeout. Vercel Production
  `dpl_C4EN9CZj7kinLQGVyGkSQ9Y4mUtS` is `READY`, target `production`, with the
  same GitHub Production source and the canonical apex assigned.
- Public readback is exact: apex 308 to `/en/`; both homepages and both Privacy
  pages 200 and byte-identical for normal/Googlebot UAs; `robots.txt`,
  `llms.txt`, sitemap, and all four HTML outputs match the fresh candidate
  hashes. Sitemap exposes four canonical URLs and robots exposes the approved
  Content Signal; no `X-Robots-Tag` is present.
- Search Console read-only state is 3 indexed / 3 not indexed. The sole sitemap
  remains `Success`, last read 2026-08-22, with two discovered pages, so Google
  has not yet consumed the new four-URL bytes. No resubmission or indexing
  request was made.
- Canonical Is Agentic snapshot `2026-08-24T07-04-51-794Z` completed at 82/100
  (previous snapshot 77): Essential 5/7, Recommended 7/8, nine bonus signals.
  The prior when-to-use and Privacy trust-anchor gaps cleared. Remaining 404
  recovery-body and brand-discovery findings are nonblocking future candidates;
  Markdown negotiation is inapplicable because the site serves no such variant.
- Routine PageSpeed mobile-English readback returned official HTTP 429
  `RESOURCE_EXHAUSTED` / `RATE_LIMIT_EXCEEDED` with daily quota zero. No metric,
  regression, or remediation authority is claimed.
- Package verdict: `PASS`. The docs-only closeout stays off `main` to avoid a
  second Production and is pushed only to the active branch, with final SHA
  reported externally. During the branch switch iCloud created 108 additional
  untracked ` 2` conflict copies; all 109 untracked conflict entries, including
  the protected document, remain excluded and untouched. Exact next action is
  to wait for Google's sitemap reread; any 404-body or iCloud cleanup requires a
  separate explicit package.

## Current Governance Closeout — Is Agentic Release Gate And Durability

- On 2026-08-24 the producer authorized finishing the non-force push and
  closeout review, confirming backup completeness, and making Is Agentic a
  required website-creation step at the appropriate reusable layer. This
  covers the active portfolio and parent-skill branches, coherent docs/skill
  commits, and exact remote-tip readback. It excludes `main`, Production,
  aliases/domains, Contact/email, Search Console, force/history rewrite,
  destructive actions, unrelated dirty paths, and the protected document.
- The already-completed portfolio runtime package is not re-tested or
  re-reviewed. Its 181/181 suite, build, browser QA, privacy/media gates, two
  Gemini reviews, and static Preview remain the applicable evidence.
- The reusable rule lives in `portfolio-narrative-builder`, which already owns
  public portfolio validation and closeout. It was not added to the Work
  Charter because that charter requires two-project proof, and no new generic
  website skill was created before a second real consumer proves the boundary.
- The rule requires one completed Is Agentic observation against an anonymous
  canonical public target, or an explicit safe deferral. It forbids protected
  Preview tokens/private URLs, score chasing, and using the scan as a
  substitute for Search Console, accessibility, privacy/legal, security,
  performance, browser, Contact, or deterministic gates.
- Governance packet SHA-256 is
  `df5cb9d4b8c20ab93837018a7319b76fef10e7c2e6a74cbf8f66c95ed38182c4`.
  Gemini requested/observed/completed `gemini-3.7-flash` with no BLOCKER,
  MAJOR, or MINOR. Claude dynamic-`opus` attempt
  `148148e7-3550-42b1-8a58-cb3807c91bfc` failed ambiguously with no
  observed/completed model and was not retried, so no dual consensus is
  claimed.
- Existing completed Contact and LinkedIn closeout records that were still
  local-only are included in the durability docs commit after privacy review;
  they are not re-executed. The protected document remains excluded at exact
  SHA-256 `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- The final exact active-branch SHAs and remote readback are post-commit
  evidence reported externally to avoid a self-referential docs-only commit
  cycle. After readback, the next action is to wait for a separate `main` and
  Production decision; the next Is Agentic scan belongs after that anonymous
  canonical public release, not against the protected Preview.

## Current Bounded Package — Search Discovery, Privacy, Concise llms.txt

- Authorization: the producer requested this bounded package on 2026-08-24.
  It covers local investigation, TDD, source/data/style/docs changes, complete
  local gates, independent review, one coherent local commit, and the existing
  standing authorization for one fresh static `dist/`-only Preview plus direct
  Shareable-Link replacement. The later durability closeout authorizes a
  non-force active-branch push and exact remote readback. It still excludes
  `main`, Production, aliases/domains, Contact configuration or submission,
  Search Console mutation, paid promotion, analytics, and broader
  SEO/performance work.
- Implementation commit `9ccf75d` adds bilingual static Privacy pages at
  `/en/privacy/` and `/zh/privacy/`, locale-matched Contact-row links, the two
  page-family sitemap entries, and a concise root `llms.txt`. Existing homepage
  copy, work/media content, geometry, interaction, Contact runtime, and
  responsive-source behavior are unchanged.
- Official-law readback found and corrected one post-review omission: the final
  bilingual rights clause now covers inquiry/review, copy,
  supplement/correction, cessation of collection/processing/use, and deletion.
  The focused test first failed on the reviewed sentence and then passed.
- Final gates pass: focused 1/1, full 181/181, fresh build, design-contract
  audit, six Featured derivatives, zero-vulnerability production dependency
  audit, diff/privacy/protected-file checks, and desktop-English/mobile-Chinese
  browser QA with zero overflow, request, POST, console, or page failures.
- Gemini parent and narrow r2 reviews both requested/observed/completed
  `gemini-3.7-flash` with no BLOCKER, MAJOR, or MINOR; r2 confirms the final
  Article 3 wording and static-Preview readiness. Claude's one dynamic-`opus`
  attempt `73399628-2126-4e26-a061-0779f8e37660` ended
  `claude-process-failed` after 382,584 ms with ambiguous dispatch and no
  observed/completed model. It was not retried or rerouted, so no dual-review
  consensus is claimed.
- Preview `dpl_C37Hjv1zWnhWT4vCKENpKUaC5hfu` reads `Ready`, target `preview`,
  one static root and no functions. The 61-file public package is 96,794,779
  bytes with path-list SHA-256
  `34018a3c0dfabe74f98e8cfe57d6c7c9e05a3fc11039bfce79e84125261d35b6`;
  no API, source, test, internal document, environment value, or protected file
  was uploaded. Three iCloud conflict directories exist remotely only as empty
  directory records and contain no file or route payload.
- The official Vercel API created the exact Preview's new `shareable-link`
  bypass, replacing the prior sole Hobby link. The access URL stays outside Git
  at SHA-256
  `30a77076ad6854041408bfa532e56d9e376332d52c7d4ce533d9f11aa1fbc9fa`
  and was not fetched or sent to PageSpeed.
- Search status is unchanged: prior Search Console evidence has English indexed,
  Chinese queued, and the sitemap accepted, while current public search still
  does not surface the portfolio. No duplicate indexing request was sent; the
  new Privacy URLs remain Preview-only until a separately authorized release.
- Package verdict: `PASS`; the producer's closeout request accepts the already
  reviewed Preview package and authorizes its active-branch durability push.
  `main`, Production, and post-release sitemap/Search Console readback remain a
  separate future decision; no further runtime or SEO expansion is implied.

## Current Bounded Package — Contact Routing Production Activation

- Authorization: the producer approved one complete Contact envelope covering
  a restricted Resend key, the three required Vercel Production settings,
  same-source Production redeployment, one live inquiry, receipt and Reply-To
  testing, desktop/mobile/error QA, privacy checks, independent review, and
  final read-back. A later confirmation covered the bounded v3 diagnosis,
  Vercel replacement, v2 revocation, redeployment, and final real test as one
  sequence.
- No runtime, design, work, copy, media, Git ref, `main`, or public Contact
  address changed. Production remains source commit `9f2473f`; final deployment
  `BUuq3DqjdDxpgdwuE7NkciJdpdCG` is `Ready`, Production, and serves the custom
  apex.
- Resend v3 is limited to `Sending access` and `hsinhsinyuan.com`. Its official
  test-sink diagnostic returned HTTP 200 and `delivered`. Superseded v1 and v2
  are revoked; only v3 remains with activity.
- Vercel final read-back shows `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and
  `CONTACT_FROM_EMAIL` present exactly once as Sensitive, Production-only
  settings. No secret or private recipient value was read back or recorded.
- Final live `POST /api/contact` returned HTTP 200 / `{ "ok": true }`; Resend
  reported the Contact email delivered, the producer confirmed actual receipt,
  and authenticated Gmail located it in the configured inbox. Gmail's reply
  composer targeted `hello@hsinhsinyuan.com` and reported `Message sent`.
- Expected errors remain intact after the final deployment: GET 405 and invalid
  POST 400. English/Chinese desktop/mobile form QA passed with visible usable
  forms, no overflow, and zero Console errors.
- Local gates remain green: 180/180 tests, build, design audit, six Featured
  derivatives, diff check, privacy scan, and protected-file SHA-256. The
  post-publish PageSpeed attempt returned official HTTP 429 daily-quota
  exhaustion; no metric or regression is claimed.
- Operational package verdict: `PASS`. Gemini requested/observed/completed
  `gemini-3.7-flash` and returned `PASS` with no findings. Claude requested
  dynamic `opus`, but observed/completed remained null; attempt
  `dd28558c-131a-4481-ae0c-b33d472cea0a` ended
  `claude-process-failed` with ambiguous dispatch and no usable findings. No
  retry, downgrade, or provider fallback occurred, so dual-review consensus is
  not claimed. Frozen packet, evidence, and adjudication live in
  `docs/reviews/contact-routing-production-review-packet-2026-08-22.md` and
  `docs/reviews/contact-routing-production-closeout-2026-08-22.md` and
  `docs/reviews/contact-routing-production-adjudication-2026-08-22.md`.
- Exact next action: after the producer's Claude subscription window resets,
  start a new explicitly authorized formal-review attempt through the shared
  wrapper. Do not automatically resend the ambiguous attempt or make further
  runtime, Git, email, domain, or Production changes while waiting.

## Current Bounded Package — Google Search Discovery And Indexing

- Authorization: on 2026-08-21 the producer asked Codex to perform the
  previously described Search Console and technical-indexing work. This one
  envelope covers local tests/source/docs, creation and DNS verification of
  the `hsinhsinyuan.com` Search Console Domain property, one Vercel DNS TXT
  addition, sitemap submission, live inspection and indexing requests for
  `/en/` and `/zh/`, coherent local commits, non-force active-branch and
  `main` pushes, and one Production update after all gates pass.
- Goal: make both canonical language pages discoverable and observable in
  Google without changing approved copy or visual/interaction behavior.
- Gate conditions: focused RED/GREEN, full tests, build, exact SEO artifact
  checks, live desktop/mobile equivalence, independent low-risk review,
  privacy/protected-file checks, and post-action readback of DNS, Search
  Console, sitemap, both canonical pages, and the apex redirect.
- Hard exclusions: Contact/email configuration or submission, copy, media,
  layout, interaction, purchases, secrets in Git/output, force push,
  destructive DNS/Vercel actions, aliases beyond the existing canonical
  routing, and the protected untracked document.
- End condition: Search Console ownership, sitemap acceptance, both indexing
  requests, and the live permanent apex-to-English redirect are verified; or
  a named gate fails and the package stops without Production.
- Public diagnosis before implementation: `/en/`, `/zh/`, `robots.txt`, and
  `sitemap.xml` return 200; no `noindex` or `X-Robots-Tag` exists; canonical
  and reciprocal hreflang are correct; Googlebot receives byte-identical
  English HTML. Public DNS exposes no Google verification TXT. The sole local
  technical refinement is the root redirect's temporary `307` semantics.
- Local implementation: a focused test first failed on `permanent: false`,
  then passed after the one-line `true` correction. Full `npm test` passes
  180/180; fresh build, design-contract audit, six Featured derivatives,
  `git diff --check`, privacy scan, and protected-file hash all pass.
- Independent low-risk review returned `PASS` with no findings. The reviewer
  changed nothing and confirmed the real Vercel config, focused test, bounded
  envelope, dirty-path isolation, and protected-file integrity.
- External closeout: `hsinhsinyuan.com` ownership is verified in Google Search
  Console through one apex Vercel TXT record. The submitted
  `https://hsinhsinyuan.com/sitemap.xml` returned `Success`, was read on
  2026-08-22, and reports two discovered pages.
- URL Inspection found `/en/` already `URL is on Google`, indexed from the
  submitted sitemap, last crawled by Googlebot smartphone on 2026-08-16 with
  fetch, crawl permission, indexing permission, and inspected canonical all
  passing. A duplicate indexing request was intentionally not sent because
  Search Console already offered only `Request again`.
- URL Inspection found `/zh/` as `Discovered - currently not indexed`; its
  live eligibility check passed and Search Console accepted the request with
  `Indexing requested` / priority crawl queue confirmation. This is a crawl
  request, not a guarantee of immediate appearance in search results.
- Commit `9f2473f` was non-force pushed to both
  `codex/hero-cover-refresh` and `main`. Git integration created the expected
  branch Preview and exactly one Production deployment. Vercel reports
  deployment `6dAEBc8Dm4pv15Kjy6SYQYZRHCib` / source `9f2473f` as `Ready`,
  with `hsinhsinyuan.com` attached to that Production deployment. No second
  manual deployment or unrelated domain, Contact, content, media, layout, or
  interaction change was made.
- Formal closeout froze packet SHA-256
  `c6337892100f716412cfaae6141c9c2cd0ead54b9096eb46b9cf325961adacc6`.
  Gemini requested/observed/completed `gemini-3.7-flash` and returned
  `PASS` with no findings. Claude requested dynamic `opus`,
  observed/completed `claude-opus-5`, and returned `PASS` with no blocker
  or major; all six minor and two nit findings are resolved, corrected in
  active docs, accepted out of scope, or rejected with evidence in the dated
  adjudication.
- Fresh closeout read-back matches local build bytes for both language pages,
  robots, and sitemap; browser and Googlebot HTML also match for both
  languages. The apex remains HTTP 308 and desktop/mobile apex navigation
  reaches the English canonical with zero overflow or browser errors.
- The required PageSpeed attempt against the canonical English apex returned
  HTTP 429 because Google's official service reported zero available daily
  queries. No metric or regression is claimed. On or after 2026-08-29, retry
  once read-only only if official quota is nonzero or the official UI can
  produce a completed report; this authorizes no runtime or deployment work.
- Package verdict: `PASS`. The Chinese crawl and PageSpeed availability are
  external open items, not product blockers. The docs-only closeout commit is
  preserved on the active branch rather than `main`, so it creates no second
  Production. Full record:
  `docs/reviews/google-search-discovery-production-closeout-2026-08-22.md`.

## Current Governance Closeout — PASS; Durability Resolved

- Local implementation correctness passes for the project envelope, reusable
  portfolio skill, and `Provisional — Portfolio 1/2` startup experiment. Both
  skills validate; Work Charter main text and website runtime remain unchanged.
- The closeout found and corrected two record defects before external review:
  the work-charter skill is tracked by `$HOME/.mirasim/skills`, not unversioned,
  and current Production is domain-cutover deployment `dpl_BZJ7…Fz9y`, not the
  earlier Hero deployment.
- Frozen official-Gemini review completed with requested/observed/completed
  `gemini-3.6-flash`, no content findings, and a recommended `PASS`. Claude was
  not dispatched by producer quota prioritization; no dual consensus is claimed.
- The producer then approved one consolidated durability envelope with a
  contextual `好`: non-force push the three named branches, accept the
  portfolio branch's possible Git-integrated Preview, and read back every
  exact remote tip. `main`, Production, alias/domain, Contact/email, force
  push, destructive actions, unrelated dirty paths, and the protected file
  remained excluded.
- Exact readback matched: portfolio `cb83c91` at
  `origin/codex/hero-cover-refresh`, shared portfolio skill `eb1c812` at
  `origin/codex/web-video-preview-skill`, and user work-charter skill `0ae7b6a`
  at `origin/codex/work-charter-authorization-envelope`.
- The expected Vercel Preview side effect occurred for portfolio commit
  `cb83c91`; GitHub's Vercel status reported `success` / `Deployment has
  completed`. No Production operation was sent.
- The initial dated closeout remains append-only evidence of the former
  durability BLOCKER. Its outcome is superseded only on durability by
  `docs/reviews/authorization-friction-governance-durability-resolution-2026-08-13.md`.

## Former Launch Blocker — Contact Routing Resolved

- The custom-domain package is complete. `https://hsinhsinyuan.com` is the
  verified canonical Production origin, `https://www.hsinhsinyuan.com` is a
  Vercel-configured 308 redirect to the apex, and the prior Vercel project
  alias remains available as a rollback/reachability path.
- Contact was a functional launch blocker because the deployed `api/contact.js`
  required `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` while
  Vercel had none. The 2026-08-22 activation package above resolves that
  condition with restricted credentials, a same-source deployment, real
  delivery, receipt, and Reply-To evidence.
- The prior Production check proved only that the serverless function existed.
  Current evidence now proves the route is operational. The site is `READY`;
  Contact no longer blocks launch.

## Current Bounded Package — Custom Domain Production Cutover Completed

- The producer purchased `hsinhsinyuan.com`, approved connecting it to the
  formal portfolio, and separately approved transmitting the frozen review
  packet to the official Gemini API. Work stayed on
  `codex/hero-cover-refresh`; no reset, stash, clean, checkout, Git push,
  `main`, tag, Contact, or destructive Vercel action occurred.
- Test-first canonical-origin assertions failed against the former project
  URL, then passed after the smallest source change. The candidate changes only
  the website origin and active Figma consumer allowlist/URL. Focused 49/49
  and full 179/179 tests, fresh build, Figma export, design audit, six-reel
  integrity, zero-vulnerability production dependency audit, privacy scan,
  and `git diff --check` pass.
- Clean old-origin/new-origin builds have identical file lists and byte content
  except exactly `en/index.html`, `zh/index.html`, `robots.txt`, and
  `sitemap.xml`. A 12-case English/Chinese desktop/mobile normal,
  reduced-motion, and no-JavaScript matrix passed with expected canonical/OG
  URLs, zero overflow, zero Contact POST, and no page or console errors.
- Packet SHA-256 at review
  `6c3b0fa0e8128f52a335a78f5263de9a560b54e7805d883f394241ffebc0aaf5`
  received requested/observed/completed `gemini-3.6-flash`, `PASS`, with no
  findings and explicit cutover approval. The Claude subscription-only attempt
  `45ef1139-941e-4b3b-abec-2b01990e6500` failed after preflight with no
  observed/completed model, so no dual-review consensus is claimed. A separate
  local adjudication records two post-review metadata corrections: the private
  checkout path was replaced by a repo-relative label, and the provisional
  full candidate SHA was replaced by the actual content-equivalent local
  commit. Current tracked packet SHA-256 is
  `b1fa4f1afa275d4ac0cba74e2a4509996344509fecbc4adad731397cc02d902e`;
  no technical scope, diff, evidence, or validation claim changed.
- Isolated Production package: 59 files / 96,783,418 bytes / sorted path-list
  SHA-256
  `4a35f046c94f524bba31eb39be2526791922ea0860b95126cd7dcbf48a6dd8c7`.
  It contains exact fresh `dist/`, unchanged `api/contact.js`, and minimal
  equivalent Vercel configuration, with no source, tests, internal docs,
  environment payload, Shareable token, or protected document.
- Production `dpl_BZJ7LdJZ9a3xXXku48KvdPu1Fz9y` reads `READY` / `production`
  and includes `api/contact`. The old Vercel alias and both custom domains
  resolve through Vercel metadata to that deployment. Apex and `www` both read
  verified/configured correctly with no issues; the Dashboard confirms `www`
  uses 308 to the apex. Auto-renewing TLS certificate
  `cert_bJmcugPGdiM9e6DYlBRGURwO` covers `hsinhsinyuan.com` and
  `*.hsinhsinyuan.com`.
- The required post-publish PageSpeed mobile-English attempt reached Google's
  official API but returned HTTP 429 because its consumer had zero available
  daily queries. No score was produced and no performance failure is inferred.
  Full record:
  `docs/reviews/custom-domain-production-cutover-2026-08-13.md`.
- Package verdict: `PASS`. The public site has its canonical own domain, but
  overall state remains `BLOCKED` solely by the known non-operational Contact
  route. Exact next action is a separately approved Contact-routing package;
  make no further Production or domain change in this package.

## Current Bounded Package — Hero Cover Refresh Released To Production

- The producer supplied a retouched version of the existing top Hero photo and
  then requested a wider working-space composition with a less face-forward
  crop. Work is isolated on
  `codex/hero-cover-refresh` above the two retained local docs-only commits on
  `codex/mobile-preview-network-budget`; no prior commit was reset, stashed,
  overwritten, or discarded.
- The metadata-safe canonical JPEG remains at the stable public path and is now
  1280×960, 85,752 bytes, SHA-256
  `dadc009a2a204581bdecd9b4ea90c18c054adeef03be33e6e9fabce7619f5ba2`.
  Its pixels, 4:3 ratio, bilingual alt, focal points, frame geometry, copy,
  links, and reduced-motion/no-JavaScript behavior are unchanged.
- Responsive Hero derivatives were regenerated from the canonical source at
  640, 960, and native 1280 widths in AVIF/WebP/JPEG. The obsolete 1440
  derivatives are retired so the 1280 source is never upscaled. Website and
  Figma exports continue to consume the same canonical Hero record.
- Composition diagnosis found separate Hero magnification owners: the canonical
  slow-push began at 1.40 while static breakpoint CSS declared 142%, 132%, and
  136%. Test-first evidence failed those old values before the canonical range
  changed to 1.20–1.26 and static output began consuming the same 1.20 start
  value. The subject is approximately 14–15% smaller linearly while all frame
  variants remain fully covered. A diagnostic AI outpainting candidate was
  rejected before integration and never entered the repository or Preview.
- Focused and full 179/179 tests pass. Fresh build, Figma export, Hero 9/9 and
  Featured 6/6 integrity, design audit, privacy/path scan, and
  `git diff --check` pass.
- Local Chromium passes English desktop, Chinese mobile, mobile reduced-motion,
  and desktop no-JavaScript checks with the wider composition visible, expected
  responsive source, zero overflow, and no relevant image/page/console errors.
  Existing intentional mobile MP4 warm cancellation remains outside this
  Hero-composition package.
- The asset replacement received independent requested/observed/completed
  `gpt-5.6-sol` at `xhigh`, `PASS`, no P0/P1/P2. A separate incremental
  read-only review requested/observed/completed `gpt-5.6-sol` and also returned
  `PASS`, no P0/P1/P2. It confirmed full frame coverage, one scale truth across
  animation/static/reduced-motion/no-JS/Figma output, identical Figma JPEG
  payloads, and geometry-only SVG change.
- Fresh static `dist/`-only Preview `dpl_9M17tfzn6wdF9WnPAguCpKfAFECH`
  reads `READY`/`preview`: 57 files, 96,779,288 bytes, sorted path-list
  SHA-256 `27c6f05298168d82827ce2ff130211dd16ec96174ab77b35aa6c3656a31e30a9`,
  static `.` build root, and no functions, source, docs, tests, environment
  payload, or protected document.
- The Vercel Dashboard confirms anyone-with-link viewing for the new Preview.
  Its access-bearing URL remains outside Git at SHA-256
  `11e1684bfd75ef295e4fae5235a1cbf2d87a97b5806b2f802c75703e7b15b0d5`
  and was not fetched or sent to PageSpeed. Creating it revoked the previous
  sole Hero-cover Hobby Shareable Link.
- The producer accepted that wider-composition Preview and explicitly ruled
  `核准 Production、變更正式網站` on 2026-08-13. The isolated Production package
  contains 57 exact `dist/` files, unchanged `api/contact.js`, and minimal
  equivalent Vercel routing/cache config: 59 files / 96,783,855 bytes / sorted
  path-list SHA-256
  `a39d6d3a19105ac481688592d1bd0f7546c9fae5730a9f45a70ba302d66d6a40`.
  It contains no repository source, tests, internal docs, environment file,
  Preview access URL, or protected document.
- Production `dpl_5h1nsgGwCB5nDqFgkFEDHvYmG4XQ` reads `READY`/`production` at
  the canonical alias `https://hsin-hsin-yuan-portfolio.vercel.app`; read-back
  by deployment ID and alias agrees and includes `api/contact`. Previous
  Production `dpl_7qt7gWyC42yTqStMZtHTKRSpu3vn` remains the rollback identity.
  No Contact request, Git push, `main`, tag, force push, destructive Vercel, or
  protected-file action occurred.
- One post-publish PageSpeed mobile-English diagnostic reports Performance 73,
  Accessibility/Best Practices/SEO 100, FCP 1.0s, LCP 9.4s, TBT 0ms, CLS 0,
  Speed Index 4.3s, 12,511 KiB transfer, and no CrUX data. It again reports both
  Slow Steps desktop and mobile sources, while the closed nine-run matched
  local diagnosis observed zero dual-source runs. This single remote lab signal
  is recorded without reopening or changing runtime.
- The build-process retrospective is
  `docs/reviews/portfolio-build-process-review-2026-08-13.md`. Its redacted
  independent Gemini review requested/observed/completed `gemini-3.6-flash`
  and returned `PASS_WITH_REVISIONS`; local adjudication adopts maintenance
  mode, one explicit contract-promotion action, a five-way change router, and
  unified token ownership without opening a broad pre-Production rewrite.
- Full Production record:
  `docs/reviews/hero-cover-production-release-2026-08-13.md`. The overall state
  is now `BLOCKED` by the later-discovered non-operational Contact route; the
  release source's six local commits plus its release record also remain absent
  from every `origin` ref. The live Hero/site deployment itself is Ready.

## Current Bounded Package — Mobile Preview Network Budget Closed

- The producer-approved diagnosis ran on
  `codex/mobile-preview-network-budget` from the exact closed runtime commit
  `4193498208d74c01a4876f7550642c4cc8c7c3b4`; its preflight began at the
  required docs-only handoff child
  `3a97171913801149550543274b5370eda767276f` with only the protected untracked
  document in the worktree.
- Nine valid matched cold mobile runs cover immediate intent, three seconds of
  no interaction, and twelve seconds of no interaction. Every run selected
  the manifest-derived mobile Slow Steps derivative. Desktop-fallback requests
  and dual-source runs are both zero; no pre-intent Slow Steps `play()` occurs.
- The existing proximity warm starts one mobile metadata request after Hero
  readiness. At the three-second checkpoint its transferred-body median is
  zero; at twelve seconds it is 130,500 bytes. The same-URL zero-byte abort and
  HTTP 206 transition are not two responsive sources.
- Immediate no-lead cold intent reaches `playing`/poster reveal in a 5.49s
  median. Three-second lead reaches 2.07s, and a settled twelve-second metadata
  warm reaches 20.7ms. Hero LCP remains 1.38s, synthetic long-task blocking is
  36–38ms, and CLS is zero under the matched local harness.
- The PageSpeed observation of both Slow Steps sources and multi-megabyte
  initial video transfer is therefore not reproducible in the required median.
  Per the handoff stop rule, no runtime test or implementation phase opened;
  website source, media, manifest, tests, generated public output, interactions,
  and visual geometry are unchanged.
- Durable raw ledgers, machine summary, harness audit trail, and the decision
  are in `docs/reviews/evidence/mobile-preview-network-budget/` and
  `docs/performance/mobile-preview-network-budget-diagnosis-2026-08-12.md`.
  Package verdict: `PASS` / `NO_RUNTIME_CHANGE`. No Preview is needed because
  there is no public-output candidate. Git push, `main`, Production, aliases,
  Contact, destructive Vercel actions, and protected-file changes remain
  unauthorized.

## Current Baseline — 2026-08-12 Phase Closed And Production-Authorized

- The producer inspected the accessible Featured geometry Shareable Preview
  and ruled `預覽 OK，核准備份推送與收官；核准 main／Production` on
  2026-08-12. This closes the target-device visual open item and explicitly
  authorizes the final closeout commit, non-force remote backup, active-branch
  push, `main` fast-forward, annotated closeout tag, and Production release.
- The closed phase spans the linear `origin/main` baseline
  `7d76b891240d2a0850b14d4159052ef5bbca3273` through the final closeout commit.
  It includes producer-selected Hero portrait F, the bounded first-view Studio
  Cue plus Contact-dot tally, the proactive Shareable-Link handoff rule, and
  the four-card full-height-poster/16:9-playing geometry. It does not change
  Contact logic or submit Contact, add copy, alter work links, replace unrelated
  media, disclose a Shareable token, or modify the protected document.
- Final source validation passes 179/179 tests, fresh build, six-reel integrity,
  design-contract audit, zero-vulnerability production dependency audit,
  generated-output privacy scan, and `git diff --check`. The already-frozen
  phase-closeout browser evidence covers English/Chinese desktop, compact
  desktop/tablet, mobile/narrow mobile, reduced motion, no JavaScript,
  keyboard/intent/lifecycle/reset states, overflow, and zero Contact POST,
  console error, or page error. Matched Lighthouse medians show no material
  regression.
- Independent review is complete at the risk tier applied to each public
  package. Hero F and Featured geometry each received Codex
  requested/observed/completed `gpt-5.6-sol` at `xhigh` with `PASS` and no
  actionable finding. The Studio Cue package was a bounded renderer/CSS change
  covered by its 8-case visual matrix, performance comparison, producer
  inspection in the final cumulative Preview, and the producer's explicit
  closeout ruling. Incomplete Claude/Gemini attempts remain recorded honestly
  and are not represented as completed reviews.
- The accepted cumulative Preview is
  `dpl_Diifu1JzTyjjuAydEKPLJxFwg76t`, `READY`/`preview`, with 57 exact static
  `dist/` files and no functions or private/source payload. Its Shareable Link
  stays outside Git and was not sent to PageSpeed. Report `0gzingp9bc` measured
  Vercel's login page rather than the portfolio and remains retired as invalid
  product evidence.
- The final committed checkpoint is named by annotated tag
  `portfolio-phase-2026-08-12-closed`. Closeout requires that exact commit to
  be read back at the non-force dated backup, active branch,
  `origin/main`, and tag. The `main` push is the authorized Git-integrated
  Production release; the canonical alias is
  `https://hsin-hsin-yuan-portfolio.vercel.app`. The exact resulting Git
  Production deployment ID is read back after the self-referential closeout
  commit and reported in the external handoff rather than causing another
  docs-only Production cycle. In this project, `main`
  pushes are now known to trigger Production automatically.
- The protected untracked document remains outside Git, deployment, and every
  push at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  No remaining change in this closed phase exists only in chat or temporary
  storage. Outcome: `PASS`.

## Prior Accepted Work Package — Featured Poster-to-Reel Geometry

- Producer approved written Option 1 with the exact instructions
  `依方案 1 寫入規格並進入實作` and
  `書面規格OK，建立實作計畫並進入 test-first 實作`. This authorizes the
  bounded local implementation and the standing-authorized static Preview only;
  it does not authorize Git push, `main`, Production, alias, Contact, tag, or
  protected-file changes.
- Work remains on local `codex/hero-portrait-refresh` above accepted
  `origin/main` baseline `7d76b891240d2a0850b14d4159052ef5bbca3273`.
  Specification and plan are `35b87a6` and `dfeb66e`; canonical data,
  runtime/CSS, design-contract, lifecycle-test, and frozen-review commits are
  `77d0a65`, `f74696f`, `caff12b`, `3fd7fa4`, and `ded2d6c`.
- TDD first failed 3/3 canonical variant assertions, then passed 3/3 after the
  smallest data/contract change. Renderer/runtime RED then failed the two
  expected absent class/state assertions; the minimal implementation passed
  both. The first full run exposed that the runtime test fake lacked a frame
  `classList`; the test harness was completed and the final full suite passes
  179/179.
- Slow Steps, Tech Dreamers, My Art, My Voice, and Top Gear now declare one
  canonical `fill-poster-16x9-reel` variant. Above 820px their static, waiting,
  rejected, errored, and reset posters fill the approved media side; only a
  current valid `playing` event switches that frame to centered 16:9. Design &
  Brand Films and Nothing by Bus remain centered 16:9 in both states. At 820px
  and below all six remain 16:9 in both states. There are no slug selectors,
  `:has()` rules, extra controllers, copy/link/media changes, or panel-geometry
  changes.
- Deterministic gates pass: 179/179 tests, fresh build, six-reel integrity,
  design-contract audit, Figma export, `git diff --check`, generated-output
  privacy scan, and protected-file checks. The one disposable collision file
  emitted by the Figma export was removed; no tracked Figma drift remains.
- Native Chromium passes English and Chinese at 1440×900, 1024×768, 834×1112,
  390×844, and 360×800, plus reduced-motion and no-JavaScript fallback checks.
  At 1440px each switching poster measures 533.75×618.81 and its playing frame
  533.75×300.23, centered within the unchanged 1180×648 panel; the reference
  pair remains 533.75×300.23 in both states. Mobile keeps all six at 16:9.
  Reset/error restoration, zero overflow, zero Contact POST, and zero
  console/page errors pass.
- Three matched cold Lighthouse runs show no material performance regression.
  Mobile median remains score 0.81, TBT 0, CLS 0, and LCP
  5027.10→5027.59ms; desktop remains score 0.99, TBT 0, CLS 0, and LCP
  922.32→922.21ms. Transfer changes only 3,259,982→3,260,201 bytes on mobile
  and 1,570,015→1,570,224 bytes on desktop. These are local lab results, not
  CrUX.
- PageSpeed report `0gzingp9bc` is not a valid portfolio regression
  comparison: its tested navigation resolved to `vercel.com/login`, so the
  observed mobile 59 and desktop 85 describe Vercel's login gate rather than
  this site. The access-bearing Shareable Link is not sent to PageSpeed.
- Frozen packet SHA-256
  `fdafc6d3ede72f822e2539058c2b3553af63306e19a9b3fded4c3b807cf0cc2a`
  received independent Codex `gpt-5.6-sol` requested/observed/completed at
  `xhigh`: `PASS`, with no BLOCKER/MAJOR/MINOR. Its only residual note is a
  non-finding test-granularity gap because several lifecycle tests assert video
  state while sharing the same directly tested reset function. Claude dynamic
  `opus` attempt `e3b9082b-fe33-40d8-bcfc-ddacca4254c5` timed out after
  preflight, and Gemini requested `gemini-3.6-flash` but returned
  `empty-candidates`; neither has an observed/completed model or usable result.
- The protected untracked document remains outside Git and byte-identical at
  SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  Standing-authorized deployment `dpl_Diifu1JzTyjjuAydEKPLJxFwg76t` reads
  `READY`, target `preview`, at deployment identity
  `https://hsin-hsin-yuan-portfolio-7eim96sea.vercel.app`. Its exact static
  `dist/` package is 57 files / 96,765,750 bytes. Vercel's uploaded relative
  path list matches the local list at SHA-256
  `739aa47d64b95c5408dc11fd311f0c6841118fea3fc7e3a69c6025a974c1a5af`;
  inspect shows one Ready root build and no functions or middleware, and the
  package has no API, environment, source, review, test, or protected payload.
  The origin and Contact endpoint were not fetched or submitted.
- A new Vercel `shareable-link` bypass was proactively created for the exact
  Preview through the authenticated official API. Under the Hobby account's
  one-link limit it replaces and invalidates the prior Studio Cue Shareable
  Link. The new access-bearing URL stays outside Git and is recorded only by
  SHA-256
  `aaaa9f3e31451d3f74ee6021dd6b30d5f8ff7bc1fd92efd575ebdfa5a27c85de`;
  it was not fetched or sent to PageSpeed. Package verdict is
  `PASS_WITH_OPEN_ITEMS` only for producer inspection through that Shareable
  Link. Production and every other gated boundary remain untouched.

## Prior Local Work Package — Studio Cue + Contact Tally Implementation

- Producer authorization is the exact instruction `核准實作，選 2`, received
  2026-08-12 08:02:37 +08:00. It authorizes inline execution of the bounded
  plan only. It does not authorize Git push, `main`, Production, alias, Contact,
  tag, protected-file, or other external changes.
- The package remains on local `codex/hero-portrait-refresh` above Hero F
  closeout `f0c2f9cd48bad123dedc78e27820fa6c0987d0bc`; `origin/main` remains
  `7d76b891240d2a0850b14d4159052ef5bbca3273`. The plan-portability remediation
  is `4fba180b10b8e59d84d22d06d61ce50cb31ea59c`.
- TDD RED is reproducible at
  `c6d85ac2bdf1391ac4acb03f87fcb18afb5eb7a1`; both new Studio Cue contract
  tests fail there for the absent bootstrap/light/tally contract. The smallest
  GREEN implementation is
  `57acb905ab8bd9bb2662fab4c7064c1312bf8b10` and changes only
  `scripts/build-site.mjs` plus `src/styles.css`.
- Runtime behavior is first-view-only per tab: a synchronous, fail-open head
  bootstrap opts eligible sessions into three 320ms opacity/8px entrance
  beats; a neutral Hero-bounded softbox surface begins after 940ms for 480ms.
  Repeat, reduced-motion, no-JavaScript, and storage-failure paths are static.
  The existing Contact dot uses a transform-only 1.9× tally on keyboard focus
  and fine-pointer hover without changing pill geometry.
- Focused GREEN passes 2/2. Fresh full validation passes 179/179 tests,
  `npm run build`, `npm run audit:design-contract`, `npm run figma:export`,
  `npm run featured-reels:check`, Hero delivery/media 7/7,
  `git diff --check`, generated-output privacy scans, and
  `npm audit --omit=dev` with zero vulnerabilities. Figma export creates no
  tracked drift; runtime scope from Hero F is exactly build renderer, CSS, and
  their contract test.
- Native Chromium passes 8/8 English/Chinese desktop, tablet, mobile, narrow,
  reduced-motion, no-JavaScript, and storage-failure cases at 0/440/940/1420ms.
  First view runs six bounded Studio Cue animations; anchor navigation does not
  restart them; reload and language navigation do not opt in. Headless history
  return used a fresh document rather than BFCache (counter reset to 0), but
  remained unopted with `animation-name: none`, proving no replay. All cases
  have zero Contact requests, console/page errors, overflow, or light-specific
  resource requests.
- Matched 3× desktop/mobile performance passes: median LCP 88→84ms and
  84→80ms; median long-task duration 63→62ms and 62→64ms; resource counts stay
  exactly 20/21. Visual inspection accepts quiet paired desktop/tablet spill,
  one upper-left mobile spill, natural portrait-F skin tone and contrast,
  seamless bottom fade, stable Contact geometry, and no neon-beam reading.
- The protected untracked document remains outside the index and byte-identical
  at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  Standing-authorized static `dist/`-only deployment
  `dpl_4554GhqKKSytQ478ryqZdJurHNbr` independently reads `Ready`, target
  `preview`, at
  `https://hsin-hsin-yuan-portfolio-mm791x16s.vercel.app`. Its 58 public files
  total 96,765,625 bytes with sorted path-list SHA-256
  `2654e4dcca190f43397d41bdc2058fa8dc4b704e66e9e07a89c5225fe5c0cc23`.
  Inspect shows one static `.` build and no functions; there is no `api/`,
  environment, source, review, or protected-file payload. The origin and
  Contact endpoint were not fetched or submitted. Vercel's authoritative Share
  control was changed to
  `Anyone with the link can view and comment`; visitors need login only to
  comment. The prior Hobby Shareable Link was revoked and replaced. The new
  access-bearing URL was delivered outside Git and is recorded only by SHA-256
  `303e978be164c7885dd72ff3394467e0f0828cebce5c06f017e16bc972b850ed`;
  it was not fetched or sent to PageSpeed.
  The producer's clarified 2026-08-12 standing instruction makes Shareable-Link
  creation/replacement a proactive completion step for every future
  standing-authorized portfolio Preview. Do not first try or deliver the
  login-protected direct Preview origin, do not wait for an access failure, and
  do not ask again. Deliver the Shareable Link outside Git, then report that
  the old sole link is invalid. The direct origin remains deployment identity
  and inspection evidence only.
  Package verdict remains `PASS_WITH_OPEN_ITEMS` only for producer visual
  inspection. Do not touch Production or any other gated boundary.

## Prior Local Work Package — Hero Portrait Refresh (Producer-selected F)

- Branch `codex/hero-portrait-refresh` was created from the accepted
  Production-aligned `origin/main` baseline
  `7d76b891240d2a0850b14d4159052ef5bbca3273`; it has no upstream and remains
  local-only. The closed tag still peels to `82893899dad3e4f393720e2efd71b1e1cb02a350`.
- The producer selected candidate F. Its raw 1448×1086 PNG SHA-256 is
  `e5d87d13191ab8f69d86a9181decf0d4fddb850ce4422d85a4014b516b707eb3`.
  The metadata-safe canonical JPEG is 83,727 bytes at the stable public path,
  SHA-256 `d775b50dfe3efb9e675e923600043f69b8fab547bf2b2acd1c852f7c029ea7ee`.
- `data/site.json.heroMedia` remains the only authored Hero truth. Existing
  bilingual alt, focal points, 4:3 geometry, text/layout, and 18-second
  transform-only slow push are unchanged; reduced motion remains static.
- The repeatable Hero prepare pipeline now emits nine AVIF/WebP/JPEG files at
  640, 960, and 1440 widths. Obsolete 1920 derivatives are removed rather than
  upscaling the 1448-wide source; mobile preloads 960 and desktop preloads 1440.
- Website and Figma still consume the same canonical record. Regeneration
  changed only the embedded Hero payload in desktop/mobile home SVGs; source
  label, crop, focal coordinates, and all non-payload bytes remain identical.
- TDD RED failed on the prior SHA/dimensions/1920 candidates/12-file manifest;
  focused GREEN passed 54/54. Final gates pass 177/177 tests, build,
  design-contract audit, Figma export, six-reel integrity, and diff checks.
- Local Chromium passes 6/6 English/Chinese desktop, tablet, mobile, narrow,
  reduced-motion, and no-JavaScript cases with responsive AVIF, high-priority
  discovery, zero overflow/error/Contact POST, and preserved crop geometry.
- Independent Codex requested/observed/completed `gpt-5.6-sol` at `xhigh` and
  returned `PASS` with no P0/P1/P2. Gemini requested `gemini-3.6-flash` but
  returned empty candidates, so no observed/completed Gemini model is claimed.
- No Preview, Production, alias, Git push, `main`, Contact, light effect, copy,
  or unrelated media change occurred. The protected file remains the only
  protected untracked item at its exact expected hash.
- Producer-selected F, the implementation, local browser evidence, and
  independent review are accepted and closed in local commit `f0c2f9c`.
  Package verdict is `PASS`; no Preview was required for local closeout.
  Production and Git integration remain separately gated.

## Prior Accepted Work Package — Production Durability And Portable Vercel Builds

- Producer authorized both the non-force dated backup and `main` integration.
  The original release record `790f834` was first read back at
  `backup/2026-08-11/790f834` and `main`; no force push, merge commit, tag
  change, Contact POST, or protected-file action occurred.
- Those Git pushes correctly triggered Vercel through the repository
  integration. Both source builds failed before deployment because Vercel's
  Node 24 image had no system `ffprobe` (`spawnSync ffprobe ENOENT`). The
  canonical alias remained on the already-Ready isolated Production throughout
  the failure and therefore had no outage or rollback.
- The build now pins project-owned `ffmpeg-static@5.3.0`. One shared inspector
  validates Hero AVIF/WebP/JPEG and all registered MP4s without a machine-wide
  executable, preserves exact hashes/sizes/codecs/dimensions/color/stream
  counts/faststart, and reads exact video duration from the ISO-BMFF media
  header. No runtime HTML, CSS, JavaScript, copy, image, video, Figma, Contact,
  or interaction contract changed.
- TDD first reproduced the empty-system-`PATH` failure and fail-closed mismatch
  path. A real Linux Vercel build then exposed platform-specific stream-mapping
  ordering; a second RED→GREEN fixture proves mapping lines cannot be counted
  as media streams.
- Final local validation passes 177/177 tests, `npm run build`, six-reel
  integrity, design-contract audit, Figma export with no tracked drift,
  dependency install audit at zero vulnerabilities, and `git diff --check`.
- Runtime remediation checkpoint `7c2d8b62c72a4786914948cadf995226190d2343`
  was read back exactly at `backup/2026-08-11/7c2d8b6` and `origin/main` and
  remains an ancestor of the later docs-inclusive `origin/main` tip.
  Historical closed tag `portfolio-phase-2026-08-10-closed` remains peeled to
  `82893899dad3e4f393720e2efd71b1e1cb02a350`.
- Backup Git Preview `dpl_8RBrgmGb4fzs1ZG6YXHoXmEQXXUv` and Git Production
  `dpl_Gbgq19daqHoafQKHGW8najWGc863` both read `READY`. Production logs prove
  the Linux checkout installed dependencies, ran `npm run build`, completed
  the build, and deployed output successfully.
- Runtime checkpoint Production `dpl_Gbgq19daqHoafQKHGW8najWGc863` and direct
  deployment `https://hsin-hsin-yuan-portfolio-et8wq5yku.vercel.app` read
  `READY`. Later docs-only closeout pushes repeat the same source build and move
  `https://hsin-hsin-yuan-portfolio.vercel.app` to the newest Ready
  docs-inclusive Git deployment without changing runtime bytes; use Vercel
  alias inspection for its self-changing deployment ID. `api/contact` remains
  on Node 24. No deployed page or Contact endpoint was fetched or submitted.
- The protected review document remains the only protected untracked file and
  stays outside Git and deployment output at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  The incomplete post-publish PageSpeed observation remains an optional
  read-only retry, not a release or durability blocker.
- Package verdict is `PASS`. Exact next action: open a new bounded package for
  the lo-fi light/button microinteraction specification from this accepted
  Production baseline. Do not implement or deploy the light effect until the
  producer approves that proposal.

## Prior Accepted Work Package — Featured Reel Desktop 16:9

- Local branch `codex/featured-reel-16x9` starts from accepted Archive intent
  handoff `059cc8cc67472aac3c43b9783b1e9c112149a6a7`. Formal
  `origin/main` remains `eb444a6`, and the closed phase tag remains peeled to
  `8289389`. No Git push, Contact POST, `main`, protected-file, or tag action
  occurred. Local implementation/review handoffs are `09c1d78` and `df77f1c`.
- Root cause is canonical presentation data, not video encoding: Slow Steps,
  Tech Dreamers, My Art, My Voice, and Top Gear used `fill-card`, producing a
  533.75×690.81 (0.7726:1) desktop media surface, while Design & Brand Films
  and Nothing by Bus already used the shared `centered-16x9` path.
- The four records now declare the existing `centered-16x9` variant. All six
  approved Featured poster/reel surfaces therefore use one normalized data →
  renderer → `media-frame-wide` CSS path with no slug exception or second
  truth. No renderer, CSS, JavaScript, media, or Figma generator changed.
- At 1440px, English and Chinese now measure 533.75×300.23 (1.7778:1) for all
  six media frames while every outer panel remains 1180×720. Direct visual
  inspection passes all six posters; copy, columns, order, links, and card
  geometry remain unchanged. Mobile retains its existing 16:9 rule.
- TDD RED failed on Slow Steps `fill-card`; focused GREEN passes 6/6. Full
  validation passes 174/174, build, six-reel derivative check, design-contract
  audit, Figma export with no tracked drift, and `git diff --check`.
- Local Chromium passes 8/8 English/Chinese desktop/tablet/mobile,
  reduced-motion/no-JavaScript geometry cases and 9/9 existing interaction
  regressions. Every media frame is 16:9, poster/video boxes are coextensive,
  fallback timing is 709.7ms, and there is zero overflow, Contact POST,
  console error, or page error.
- Independent Codex review requested/observed/completed `gpt-5.6-sol` at
  `xhigh`: `PASS`, no BLOCKER/MAJOR/MINOR, smallest coherent fix, validation
  sufficient. Gemini requested `gemini-3.6-flash` but returned empty
  candidates; Claude requested dynamic `opus` through the subscription wrapper
  but exited 90 after preflight. Neither failed lane is represented as
  completed or as a finding.
- Standing-authorized Preview `dpl_7LpcyJSqLfM1QmbFNh2H9rHoi8jC`
  independently reads `Ready`, target `preview`, at the protected deployment
  origin `https://hsin-hsin-yuan-portfolio-j1aqc6zk4.vercel.app`. The fresh
  static `dist/`-only package contains 61 public files / 96,949,164 bytes; its
  sorted path-list SHA-256 is
  `75b92a3e9c33a1884da282f0a5235f358d5acce16f59445c13b4b525df981533`.
  It contains no source, tests, reviews, environment files, Contact function,
  or protected document and was not fetched after deployment.
- Vercel's authoritative Share control reads `Anyone with the link can view
  and comment`; visitors must log in only to comment. The access-bearing URL
  stays outside Git at SHA-256
  `4df9dc34110193a4a51638f37ac224ab7c8abefdaa378a9d4ade0676f3e88a81`.
  Creating it revoked the prior Archive Preview share link under the Hobby
  account's one-link limit.
- The producer inspected the Shareable Link on the target device, accepted the
  modifications as `OK`, and explicitly authorized Production plus the formal
  alias on 2026-08-11. This closes the real-device visual/interaction open item
  and is the producer ruling for release despite the already-recorded Gemini
  and Claude lane unavailability.
- Production deployment `dpl_DkverSo4XRigmsw9ksJCHKUCbLLw` reads back
  `READY`, target `production`; both deployment-ID and canonical-alias lookup
  resolve to it. The formal site is
  `https://hsin-hsin-yuan-portfolio.vercel.app`, replacing prior Production
  `dpl_14E9G3amzXj2iL6xKvQZQWadypXq`. The isolated package contained 60 exact
  `dist/` files plus the unchanged Contact function and deployment config: 62
  files / 96,953,254 bytes, sorted path-list SHA-256
  `d6d28e0912470d98514abe6a236992b735f4f5c199d87837215b4145c94decb9`.
  Vercel lists `api/contact` on Node 24; no Contact POST occurred, and the
  protected document never entered the deployment package.
- Post-publish PageSpeed mobile English attempt created report
  `https://pagespeed.web.dev/analysis/https-hsin-hsin-yuan-portfolio-vercel-app-en/euy5bzixwx?form_factor=mobile`
  at 2026-08-11 23:17:54 +08:00, but the public API returned quota 429 and the
  report UI remained loading through the final wait window. No new score,
  metric, CrUX claim, or baseline comparison is represented as complete; this
  external observation failure does not contradict the Ready deployment.
- At this historical handoff the release verdict was `PASS_WITH_OPEN_ITEMS`
  because 19 commits were not reachable from an origin ref. The current
  durability package above supersedes and closes that open item by preserving
  the chain on dated backup refs and `main` and proving the Git source build in
  Vercel Linux.

## Prior Accepted Work Package — Archive Reel Intent Playback

- Local branch `codex/archive-reel-intent-playback` starts from accepted
  Featured handoff `02fee43edb5cdc200483a277b28353301d3de4ff`.
  Specification/plan/RED/implementation/remediation commits are `486a7f2`,
  `e4dafff`, `0b6a153`, `e328ea8`, and `1042461`. Formal
  Production/`origin/main` remains `eb444a6`, and the closed phase tag remains
  peeled to `8289389`. No push, Production, alias, Contact, `main`, protected-
  file, or tag action occurred.
- The shared `bindReelIntentSurface()` interaction contract now serves
  Featured and the three Archive video cards without merging their loading or
  ownership systems. Desktop pointer hover and keyboard focus request an
  immediate preview. On mobile linked Archive media, the first stationary tap
  previews and suppresses only that click; the second opens the canonical
  destination. The unlinked Mechanic card previews/retries without navigation,
  and movement over 12px or pointer cancellation remains scrolling.
- Archive retains one owner, nearest-center 35% visibility, and the 1.4-second
  passive fallback (1405.6ms observed). Only the explicitly selected Archive
  reel metadata-primes; there is no proactive Archive warm. Lifecycle and
  generation guards prevent a stale play/error event from revealing or
  clearing the wrong reel, while hover and focus release independently.
- Posters, crops, copy, card geometry, URLs, canonical media data, Featured
  warm/screening behavior, Hero, Figma, and Contact remain unchanged.
  Reduced-motion and no-JavaScript stay fully static and request no Archive
  MP4. The visual baseline is exact at 1440×900 and 390×844: zero-pixel
  geometry drift and byte-stable screenshot hashes.
- TDD reproduced the missing interaction contract, then focused tests passed
  74/74. Final validation passes 173/173, production build, six-reel integrity,
  design-contract audit, Figma export with no tracked drift, privacy, and diff
  checks. Local Chromium QA passes 13/13 across English/Chinese desktop,
  tablet, mobile, reduced-motion, no-JavaScript, keyboard, touch movement,
  pointer cancellation, overflow, and canonical navigation, with zero Contact
  POST, console error, or page error.
- Codex review requested/observed/completed `gpt-5.6-sol` at `xhigh` and
  initially returned `BLOCK`; all three findings were remediated in `1042461`
  and covered by new RED→GREEN race/composition tests. Gemini requested
  `gemini-3.6-flash` but returned empty candidates. Claude requested dynamic
  `opus` through the subscription wrapper but its helper failed before a usable
  result. Neither failed lane is represented as completed; final local verdict
  is `PASS_WITH_OPEN_ITEMS` pending real-phone inspection.
- Standing-authorized Preview `dpl_5JtanoCS9TYrzxjQTMNCAKDzsU2V`
  independently reads `Ready`, target `preview`, at
  `https://hsin-hsin-yuan-portfolio-iciywpf2j.vercel.app`. The fresh static
  `dist/`-only upload contains 60 public files / 96,948,359 bytes; its sorted
  path-list SHA-256 is
  `0c55a54186906fe4859b7c6524aeb61668169d24b2c08649b18ccdc0f28b861f`.
  It contains no source, tests, reviews, environments, Contact function, or
  protected document.
- The Vercel dashboard's permission control remained visually stuck on
  `Loading`, so the same standing-authorized share refresh was completed with
  Vercel's authenticated official API. An independent logged-out browser then
  loaded the complete portfolio without an access gate. The access-bearing URL
  stays outside Git at SHA-256
  `c9930cba6fa9af805072c7cba5a274c5c43b5f8c3ec8fd7ee42fec5664adcb86`;
  the prior Featured Preview link was tested and is revoked. Post-publish
  PageSpeed remains access-blocked because that token was not disclosed to
  Google.
- Exact next action: producer opens the delivered Shareable Link on the target
  iPhone and checks all three Archive reels for first-tap preview, second-tap
  navigation where linked, Mechanic preview/retry, scroll handoff, initial
  wait, Low Power Mode, and Wi-Fi/cellular switching. Production, alias,
  Contact, push, or integration remains separately gated.

## Prior Accepted Work Package — Featured Reel Intent Playback

- Local branch `codex/featured-reel-intent-playback` starts from screened
  handoff `6b7ffdd4da038512bae7b210832015539c92817b`; implementation commit is
  `d890c58`. Formal Production/`origin/main` remains `eb444a6`, and the closed
  phase tag remains peeled to `8289389`. No push, Production, alias, Contact,
  `main`, protected-file, or tag action occurred.
- Producer-selected hybrid B preserves the passive 35% plus 700ms mobile /
  1.4s desktop fallback. Desktop panel hover and focus-within immediately
  request that reel. On mobile linked media, the first stationary tap previews
  and suppresses only that click; a second tap opens the canonical official
  destination. Movement over 12px stays scrolling, and rejection/error leaves
  the next tap available to navigate.
- Screening Strip pointerdown/click primes only its canonical matching reel;
  arrival bypasses the passive hold, while an interrupted offscreen prime
  expires after three seconds. The late-`pageshow` race is fixed: once scroll,
  pointer, or keyboard navigation starts, startup restoration cannot yank the
  page to the top or reset the selected reel.
- Initial HTML stays `preload="none"`. After the canonical Hero image loads,
  mobile may metadata-warm one settled candidate within two viewports. It
  cancels on ownership/lifecycle changes and skips desktop, reduced motion,
  no-JavaScript, Save-Data, slow-2G, 2G, hidden pages, and active playback.
- Three matched 390×844/DPR3 cold runs at 150ms/1.6Mbps show direct Slow Steps
  `play()` request 656.4→2.9ms but visible `playing` only 6049.8→5905.7ms. With
  1500ms page-top lead, the single warm starts 1403.1ms before touch and visible
  `playing` reaches 4389.9ms, a 1659.9ms median improvement. Lab data is not
  CrUX and does not remove physical cold-network delay.
- The retained MP4 warm starts near 1.71s, after measured Hero LCP near 1.22s.
  Passive LCP medians are 1172→1216ms with overlapping runs; the later request
  provides no causal Hero-contention signal. TBT and CLS remain zero. The
  rejected one-viewport variant requested zero bytes and supplied no benefit.
- Final TDD/full validation passes 163/163, build, design-contract audit, Figma
  export with no tracked drift, six-reel integrity, privacy, and diff checks.
  Local browser QA passes 9/9: Tech Dreamers first/second tap, touch movement,
  exact small-card target, desktop hover/focus, 35%+700ms (710.9ms observed),
  reduced motion, Save-Data, 2G, no-JS, overflow, and zero Contact POST/error.
- Gemini requested `gemini-3.6-flash` but returned empty candidates; Claude
  requested dynamic `opus` through the subscription wrapper but its helper
  failed with request state unknown. Both observed/completed models are null;
  no external finding or completed independent review is claimed. Local
  adjudication has no current P0/P1 finding.
- Visuals, HTML/CSS geometry, posters, crops, copy, languages, canonical data,
  URLs, encodes, Figma, Archive, and Contact remain unchanged. Real iPhone
  Safari, Low Power Mode, and network switching remain pre-Production checks.
- Producer-authorized Preview `dpl_8VzU9VCYyhJAHmgz2PLdmPC1bxM3` independently
  reads `Ready`, target `preview`, at
  `https://hsin-hsin-yuan-portfolio-aapbryi8b.vercel.app`. The fresh static
  `dist/`-only upload contains 61 public files / 96,942,772 bytes; its sorted
  path-list SHA-256 is
  `75b92a3e9c33a1884da282f0a5235f358d5acce16f59445c13b4b525df981533`.
  It contains no repo source, tests, reviews, environments, Contact function,
  or protected document; no deployed page or Contact endpoint was requested.
  Post-publish PageSpeed is access-blocked because the direct URL requires
  login and the access-bearing Shareable Link was not disclosed to Google.
- Vercel replaced the Hobby account's sole prior Shareable Link and confirms
  `Anyone with the link can view and comment`; login is required only to
  comment. The new access-bearing URL stays outside Git at SHA-256
  `1d3876c6370a0c6672933b12714035c3b774e9b9db0c8b369dd76984ce84c0e1`;
  the previous Screening Strip review link is revoked.
- Producer ruling: one static `dist/`-only Preview per completed bounded
  package is now a standing-authorized review handoff after the normal safety
  gates pass. When direct protection blocks requested phone review, refreshing
  the sole Shareable Link for that Preview is included after revocation is
  disclosed. Production, alias, Git push, `main`, Contact/functions, broader
  access changes, and destructive Vercel actions remain separately gated.
- Exact next action: producer opens the delivered Shareable Link on the target
  phone and checks first-play delay, first-tap preview/second-tap navigation,
  Screening Strip priming, and scroll handoff. Real iPhone Safari, Low Power
  Mode, and network switching remain open before any Production decision.

## Prior Open Work Package — Screening Strip Navigation Repair

- Local branch `codex/screening-strip-navigation` starts from Featured Reel
  handoff `cad590e`; formal Production/`origin/main` remains `eb444a6`. No
  push, Production, alias, Contact, `main`, or tag action occurred. The
  producer separately authorized one dist-only Preview from source `66a40cd`.
- Root cause: Tech Dreamers alone declared `watchLoopTarget: "watch"`, and the
  already-shared `renderWatchLoopItem()` honored it as an external link while
  existing tests explicitly protected that exception.
- The source exception and renderer branch are removed. Every small Screening
  Strip card now derives the same `#<featured-slug>` target from the shared
  component; `watchLoopTarget` is retired and stripped during normalization.
- Tech Dreamers still owns the same canonical TaiwanPlus `watchUrl`. Its large
  Featured media action and audited Official page remain external; copy,
  visuals, media, reel lifecycle, CSS, Figma geometry, and Contact are unchanged.
- TDD reproduced five expected contract/render failures, then focused suites
  passed 62/62. Full `npm test` passes 156/156 plus build, design audit, Figma
  export/no-diff, mobile reel integrity, privacy, and `git diff --check`.
- Generated English and Chinese HTML each change exactly one line: the Tech
  Dreamers small-card href becomes `#tech-dreamers` and loses small-card
  `target`/`rel`; no other generated-page difference exists.
- Browser QA passes English desktop pointer, Chinese 390×844 touch, and English
  360×800 no-JavaScript keyboard. All six hrefs are internal, Tech Dreamers is
  visible after activation, new windows and Contact POSTs are zero, and both
  intended large-card external links remain.
- Independent review requested/observed/completed `gemini-3.6-flash`: `PASS`,
  no P0/P1/P2.
- The audited Preview package contains 61 public files / 96,933,972 bytes;
  sorted path-list SHA-256 is
  `267394ea78521b69969304608b7c4d6a69e3386ce716679f085bc9be7dd678b0`.
  It excludes source, tests, internal docs, environments, Contact API, and the
  protected document. Vercel deployment
  `dpl_3zjGjz9fkpNnXiJjyBQ3MVJTq9iZ` independently reads `Ready`, target
  `preview`, at `https://hsin-hsin-yuan-portfolio-6rwcoi6j9.vercel.app`; its
  build is a static root with no functions, and the URL was not fetched.
- After the direct URL required login, the producer authorized a directly
  accessible check link. Vercel replaced the Hobby account's sole prior
  Shareable Link and now confirms `Anyone with the link can view and comment`;
  login is required only to comment. The access-bearing URL stays outside Git
  at SHA-256
  `9a29fc38348ef93ec9a72ad9eeb26d973d2bac07c2b089354729775eac2b83b1`.
- The reusable lesson is extracted into outer-workspace
  `website-production-builder/references/preview-access-and-review-links.md` at
  local skill commit `a1033f4` on `codex/website-production-skills`. It defines
  deployment identity, reviewer-access identity, and Production identity as
  separate gates; this extraction changes no portfolio output or deployment.
- Exact next action: producer opens the delivered Shareable Link and confirms
  the Tech Dreamers small card scrolls to its large Featured card while both
  large-card official links still open TaiwanPlus. Production, alias, Contact,
  push, or integration requires a separate decision.

## Prior Open Work Package — Featured Reel Mobile Performance Option B

- Local-only branch `codex/featured-reel-mobile-performance` starts at reviewed
  decision head `bb08d51`; formal Production/`origin/main` remains `eb444a6`.
  This package has made no push, Preview, Production, alias, Contact, `main`,
  deployment, or closed-tag/history change.
- `data/media-manifest.json` is the only authored delivery truth. It derives six
  source-verified 960×540 silent H.264 BT.709 faststart mobile reels while
  retaining the 720p desktop fallbacks; `featured-reels:prepare` is staged and
  repeatable, and build/check fail on source, recipe, media, or hash drift.
- The six mobile files total 16,708,502 bytes versus 60,135,762 bytes (-72.2%).
  A 640/960 Slow Steps gate selected 960 because DPR3 VMAF improved 80.42→84.21
  while measured average bitrate stayed about 611kbps.
- Initial HTML remains `preload="none"` and emits one media-qualified mobile
  source before the desktop fallback. After page `load`, mobile may metadata-
  warm one settled nearby reel; it cancels on ownership/lifecycle changes,
  never warms beside active playback, and skips detectable Save-Data/2G plus
  desktop/reduced-motion/no-JavaScript states.
- Three matched 390×844 DPR3 cold runs at 150ms/1.6Mbps show immediate
  `playing` 3471→1791ms and ten-second waiting 4 events/1239ms→0. With 1500ms
  proximity lead, `playing` is 3469→708ms with 130,500 pre-eligibility bytes;
  native metadata byte volume remains a browser hint, not a universal budget.
- Three Lighthouse 13.4.1 mobile-simulate runs per side remain Performance
  0.82, TBT 0, CLS 0, and LCP 4951.662→4951.728ms. Hero priority is High and
  initial Featured MP4 requests are zero in all six runs.
- TDD RED/GREEN completes; full `npm test` passes 155/155 plus build, design
  audit, Figma export/no-diff, delivery check, diff, and six-case bilingual
  desktop/tablet/mobile/reduced-motion/no-JavaScript/keyboard/overflow/zero-
  Contact browser QA. Static no-JS mobile output is byte-identical before/after.
- Frozen implementation review completed requested/observed/completed
  `gemini-3.6-flash`: `PASS`, no P0/P1/P2. Synthetic Chromium evidence is not
  CrUX; unsupported Safari cannot expose Save-Data/2G signals.
- Open/exact next action: producer inspects this local handoff. Real iPhone
  Safari, Low Power Mode, and Wi-Fi/cellular switching are pre-Production
  checks; any Preview, push, integration, or deployment requires a new explicit
  decision for this package.

## Prior Open Work Package — P0 Hero LCP / Image Component Originalization

- Local package branch `codex/hero-lcp-optimization` starts from docs-only
  checkpoint `5483bfa02d2586d981e241d7903b8a857aace530`; the closed phase tag
  remains peeled to `82893899dad3e4f393720e2efd71b1e1cb02a350`, its remote
  backup remains aligned, and public `origin/main` remains `eb444a6`.
- Reviewed implementation commit `e45a5969f22b6300206e85ea3bd90374ce4c5b10`
  and final local handoff head `2b25f3de9db0884f626a92bf32c2676d9a3205ca`
  are read back exactly at `backup/2026-08-10/hero-lcp-e45a596` and
  `backup/2026-08-10/hero-lcp-2b25f3d`; both refs are backup only, not `main`.
- `data/site.json.heroMedia` remains the sole authored Hero truth. Its source,
  bilingual alt, dimensions, focal points, motion recipe, responsive profiles,
  encoder settings, and source hash now derive website candidates/preloads and
  continue feeding the unchanged Figma crop.
- The website now emits an initial-HTML `<picture>/<img>` with explicit size,
  bilingual alt, media-matched AVIF/WebP/JPEG candidates, eager synchronous
  decode, and high-priority image/preloads. The slow push animates only
  `transform`; reduced motion is fully static.
- `npm run hero:prepare` reproducibly creates and probes 12 derivatives. A
  generated non-public manifest binds source and recipe to every derivative
  hash/byte count; `npm run build` fails closed on stale or mixed output.
- Five frozen before/after visual cases pass with 0px geometry drift; RGB MAE is
  0.442–0.717/255 and at least 99.8815% of channel samples stay within 16.
  English/Chinese desktop, compact, tablet, mobile, no-JS, reduced-motion,
  keyboard, overflow, and zero-Contact-POST QA passes 7/7.
- Matching-condition local mobile medians use three runs per side. Direct
  DevTools throttling records LCP 6733.564→2017.077ms, Hero transfer
  195225→4410 bytes, initial priority Low→High, and non-composited animation
  items 1→0; TBT and CLS remain zero. Lighthouse simulation is disclosed as
  effectively flat at 4878.116→4877.315ms, so no production/CrUX claim is made.
- Full validation passes 148/148 plus build, Hero manifest check, design audit,
  Figma export with byte-identical SVGs, privacy, diff, and protected-file
  checks. Formal Gemini (`gemini-3.6-flash`) and Claude (`opus`) attempts both
  remained incomplete with no observed/completed model; local adjudication
  found no current P0/P1/P2 implementation finding.
- The producer separately authorized a Preview from final handoff head
  `2b25f3d`. A fresh allowlisted dist-only package contains 47 public files /
  78,555,125 bytes; sorted path-list SHA-256 is
  `f7da8543915f997eb951dd8ad05e7075d50960e433ea03562d64525515aa8262`.
  It excludes nine unreferenced copied assets, repo source, tests, internal
  documents, environments, the Contact API, and the protected document.
- Vercel deployment `dpl_7syJAsyC85BncuAh9JD2WLw48jx2` independently reads
  back `Ready`, target `preview`, with a static root and no functions:
  `https://hsin-hsin-yuan-portfolio-5v98ywoxl.vercel.app`. The URL was not
  fetched under the active deployment policy, and no Contact request ran.
- Vercel build logs later proved that GitHub backup pushes also auto-deployed
  three Ready Git-integrated Previews with the full repo build and Contact
  function: `e45a596` → `dpl_9mPj5S2ShHoo2V3qydXgTfVcwAz4`, `2b25f3d` →
  `dpl_ADzMGirbpbPP1UD6xV6sjw3nijpo`, and `bfe7df0` →
  `dpl_y6jjYWwhcC1aZbbiG1NXeowZ63b7`. The first two occurred before the
  producer's Preview authorization, correcting the earlier false claim that
  no Preview occurred; the third followed the authorized Preview record.
  None targeted Production or received a Contact request. They remain intact
  because deployment deletion was not authorized.
- Preview-time metadata inspection found a pre-existing Production identity
  drift: the canonical alias resolves to Ready/Production
  `dpl_14E9G3amzXj2iL6xKvQZQWadypXq`, created three minutes after the recorded
  `dpl_4i1jTqt3Qq9FjchMnMXEGKrEYwkv`. Both expose the same build configuration
  and Contact-function digest; Vercel inspect does not expose their source
  commit, so no content-equivalence claim is made. This Preview did not change
  Production or its aliases, and `origin/main` remains `eb444a6`.
- Open items: producer inspection of the direct Preview and any later
  accessible online/PageSpeed measurement. Optional lighting/button work
  remains deferred. The producer must also decide whether to retain/delete the
  three Git-integrated Previews and how future backup pushes avoid deployment.
  No shareable-link replacement, Production deployment, alias change, Contact,
  `main` merge, or `main` push occurred.

## Prior Work Package — Portfolio Phase Closeout

- Public-output baseline `eb444a6dade9a721d97adf239468bf22d3360bf8`
  contains the producer-approved Chinese Copy Round 2 Production release.
  `origin/main` remains exactly at that commit. The docs-only closeout evidence
  is retained on `codex/three-minute-watch-link`; it changes no website source,
  public build, deployment configuration, alias, media, or Contact behavior.
- Full `npm test` passes 144/144. Build, Figma export, design-contract audit,
  privacy, protected-file, and diff checks pass. The released package retains
  its 14/14 bilingual desktop/tablet/mobile, reduced-motion, and no-JavaScript
  browser evidence plus four visually inspected screenshots.
- Gemini requested/observed/completed `gemini-3.6-flash` for the production
  package and returned `PASS` with no findings. The formal phase-closeout
  review later requested dynamic `opus`, observed/completed `claude-opus-5`,
  and returned `PASS_WITH_OPEN_ITEMS`; its public-product assessment found no
  truth, privacy, rights, accessibility, functional, or deployment blocker.
  An earlier Chinese-package Claude timeout remains historical incomplete
  evidence and is not counted as review coverage.
- Production deployment `dpl_4i1jTqt3Qq9FjchMnMXEGKrEYwkv` remains the
  closeout's recorded release identity. Later Preview-time metadata readback
  found the canonical alias on `dpl_14E9G3amzXj2iL6xKvQZQWadypXq`; see the
  current-package section above. The historical closeout itself created no
  Preview or Production deployment and submitted no Contact request.
- Formal recovery names are
  `backup/2026-08-10/portfolio-phase-closeout` and annotated tag
  `portfolio-phase-2026-08-10-closed`, both pointing to the final docs-only
  closeout commit after push/readback. `main` is not moved by this closeout.
- The protected user-owned document remains outside Git and byte-identical at
  SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  It is the only untracked file that must never be staged or committed.

## Prior Work Package — Final Chinese Interface Preview

- Frozen release candidate `0ad90f2a2e6e244f986ae52e05ad657f6d605cd5`
  applies the final producer workbook through 54 stable-key entries: 19 P0,
  35 P1, 50 Chinese replacements, four Chinese blanks, and 54 English keeps.
  The workbook SHA-256 is
  `ebc35ed3ec878e6a9f4eaafcf9e1a04529eb4fc7bc436b44a31a7fb64959c2f4`.
- All 108 final locale postconditions match. The four exact-empty Chinese
  fields remain canonical but omit their complete rendered elements: the
  second Hero title line, two official-page card titles, and the Top Gear
  tagline. Whitespace-only remains invalid; later refill uses the same keys.
- Chinese Hero now renders one `袁欣欣` line. Both official cards retain image,
  `官方頁面`, source, destination, and audit metadata without an empty title
  gap. English remains independently populated; built English HTML is exactly
  unchanged at SHA-256
  `84e7933a7c41fa5a867c0f6fd8423dbd57e1afeb41576eb97280ea74e548d7b3`.
- Full `npm test` passes 139/139; build, Figma export, design-contract audit,
  and diff checks pass. Native Chromium passes 16/16 bilingual desktop,
  compact, tablet, mobile, reduced-motion, no-JavaScript, keyboard, overflow,
  empty-element, error, and Contact-submission cases. Mobile Featured playback
  began at about 740ms after the 700ms poster-hold contract.
- Local adjudication is `APPROVE_PREVIEW` with no P0/P1/P2 findings. Gemini
  remained incomplete because external-payload escalation was denied before
  execution; Claude remained `handoff-to-active-session` with no request.
  No external model, spend, or cross-model consensus is claimed.
- Exact recovery ref
  `backup/2026-08-09/final-chinese-portfolio-0ad90f2` was pushed and read back
  at `0ad90f2a2e6e244f986ae52e05ad657f6d605cd5`.
- The privacy-scanned dist-only package contains exactly 42 public files /
  80,018,591 bytes; sorted path-list SHA-256 is
  `bc6f8e208fd2ed414bd75212bc156c98cffe397d76374b49ea45a05e3b30f143`.
  Repo source, tests, internal reviews, environments, Contact API, and the
  protected document were not uploaded.
- Vercel deployment `dpl_H2i7G3DdyWeqSfFLFLEubq6Rx9r2` was independently
  read back as `Ready`, target `preview`:
  `https://hsin-hsin-yuan-portfolio-lujpvjbpo.vercel.app`. Per deployment
  policy, the deployed page itself was not fetched after creation.
- The producer-authorized Hobby share-link replacement succeeded. Vercel now
  displays `Anyone with the link can view and comment` and confirmed that a
  new shareable link was generated/copied; the prior shareable link is revoked.
  The access-bearing clipboard value was read once for producer delivery and
  remains outside Git; its SHA-256 is
  `ef3b854bba5653caf6402fc35261254f98f464a13ac83dd22e6cb39c02902dff`.
- No `main`, Production, alias, Contact POST, or protected-file mutation
  occurred. The protected untracked review remains outside Git and
  byte-identical at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
  Exact next action: producer inspects this Preview; only an explicit approval
  after inspection permits fast-forwarding `main` and Production.

## Prior Work Package — Mobile Featured Reel Trigger

- Approved design checkpoint `2c5c6ca` scopes the change to Featured reels at
  `820px` and below: among 35%-eligible videos, the viewport-center reel owns
  playback and holds its poster for 700ms. Desktop retains last-DOM ownership
  and 1.4 seconds; Archive retains nearest-center ownership and 1.4 seconds.
- Implementation `a20997a` reuses one generic center-distance selector for
  Featured and Archive, keeps the Archive compatibility export, refreshes
  Featured ownership through a requestAnimationFrame-throttled scroll/resize
  listener, and safely replaces in-flight timers when crossing the breakpoint.
  Content, media, links, card geometry, CSS, Figma output, and reduced-motion
  behavior are unchanged.
- TDD observed three initial contract failures plus a separate breakpoint-timer
  failure, then passed 13/13 focused runtime/selection tests. Full `npm test`
  passes 132/132; build, design-contract audit, Figma export, and diff checks
  pass with no tracked Figma delta.
- Native Chromium QA passed English and Chinese at 390×844 and 360×800,
  desktop at 1440×900 and 1200×900, and tablet at 834×1112. Mobile `play`
  events arrived in 821–994ms including browser/media startup; the selected
  center reel alone gained `is-playing` and advanced past 0.1s, then reset and
  handed off correctly on scroll. Desktop remained on the 1.4-second policy.
- Reduced-motion hid all six Featured videos and made zero MP4 requests;
  no-JavaScript also made zero MP4 requests. Served-build identity, ten-step
  keyboard focus, horizontal overflow, console/page errors, same-origin request
  failures, and Contact POST checks all passed. Two bilingual mobile screenshots
  were visually inspected; the existing poster-to-video crossfade and layout
  remain intact.
- Dated backup
  `backup/2026-08-09/mobile-featured-reel-trigger-local-b103409` was pushed and
  read back exactly at `b103409ed2264ffc39b830501313c5dcd496cc74`. This
  local validation package was closed at `3a5bf52` and read back from
  `backup/2026-08-09/mobile-featured-reel-trigger-final-3a5bf52` before the
  later Preview authorization.
- The authorized fresh dist-only package contained exactly 42 public files /
  80,019,103 bytes, with sorted public path-list SHA-256
  `0f377720c89e087b1898e84045b34fdc4f4b1a0243ce622a028556de6f351c05`.
  Repo source, internal docs, environments, Contact API, and the protected file
  were excluded; Vercel CLI 58.9's unsupported `--dry-run` flag failed before
  any upload, so the local file-level privacy audit served as the release gate.
- Deployment `dpl_BJ35n23AjLaDfevrDpmEJy6R1Xia` was read back by Vercel CLI as
  `Ready`, target `preview`:
  `https://hsin-hsin-yuan-portfolio-bj2vc0fqq.vercel.app`. The URL was not
  fetched after deployment under the active deployment skill; no browser or
  Contact request was made against it.
- A later producer authorization replaced the Hobby account's sole prior
  Shareable Link for this exact Preview. Vercel confirmed
  `Anyone with the link can view and comment`; login remains required only to
  comment. The access-bearing URL stays outside Git at SHA-256
  `6ad616ea8e08a003db1556245196d46c969afada15d838d3d106b3534c75e440`.
  Project-level `Require Log In` remains enabled for direct Preview URLs.
- No `main`, Production, alias, deployment-content, or Contact action occurred.
  External AI review was skipped as a narrow, reversible, fully tested
  regression; the required parent `docs/TOOLING.md` reviewer source was absent,
  no model request was sent, and no external-review claim is made. The formal
  records are `docs/reviews/mobile-featured-reel-trigger-preview-2026-08-09.md`
  and `docs/reviews/mobile-featured-reel-shareable-access-2026-08-09.md`.
  The protected untracked review remains byte-identical at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- Exact next action: the producer should open the new share URL on the target
  mobile browser and manually check the 700ms autoplay/scroll handoff. Any
  `main` or Production integration remains a separate explicit authorization.

## Prior Work Package — Intentional Localized Blanks

- The producer approved six Chinese values as intentionally blank while
  retaining every field/key and allowing English to remain populated. Source
  data now keeps `zh.availability[5]` as the sixth array slot and five
  `tagline.zh` properties as exact empty strings; no field was deleted or
  reindexed.
- `editorial/copy-work-orders/2026-08-09-intentional-zh-blanks.json` records
  six English keeps and six explicit Chinese blanks with exact-current guards.
  The reusable mechanism now supports named `blank` operations and guarded
  refill from `expected: ""`.
- Featured taglines remain structurally bilingual but may be empty per locale;
  titles, roles, and descriptions remain non-empty. Site availability retains
  matching bilingual array shape and accepts only populated or exact-empty
  string slots. Missing, null, non-string, and whitespace-only values fail.
- The renderer omits the complete empty tagline/pill element, not merely its
  text. CSS and component geometry are unchanged, so the next sibling moves up
  in normal flow and no empty DOM/spacer remains.
- TDD reproduced the three old assumptions before implementation. Focused
  tests pass 69/69; full `npm test` passes 128/128; build, Figma export,
  design-contract audit, and diff checks pass.
- Chromium QA passed `/en/` and `/zh/` at 1440×1100 and 390×844. English keeps
  six availability/tagline outputs; Chinese renders five availability pills
  and only the one still-populated Top Gear tagline. Empty elements, console
  errors, and page errors are zero. Twelve section screenshots were inspected.
- Final review packet SHA-256 is
  `95ca9c4475824b33dd476c918e38c2174419fc9f7325eaa54030b075b7c46d9a`.
  Gemini requested/observed/completed `gemini-3.6-flash`, returned PASS with no
  findings, and used 1,823 input / 130 output / 2,997 total tokens. Local
  adjudication requires no remediation.
- The producer authorized an online Preview and `main` on 2026-08-09. The
  privacy-audited dist-only Preview dry-run contained exactly 42 public files /
  80,017,465 bytes. Deployment `dpl_7FFRu6wKnygpKymrCHHcquwqM4WX` is `READY`,
  target `preview`, with no serverless output:
  `https://hsin-hsin-yuan-portfolio-2bxarvj4o.vercel.app`. Project SSO remains;
  the Hobby account's existing shareable link was not revoked or replaced.
- Preview browser QA passed English and Chinese at 1440×900, 1200×900,
  834×1112, 390×844, and 360×800: six Featured and five Archive records remain,
  localized optional counts are exact, empty DOM nodes and horizontal overflow
  are zero, keyboard order is usable, and console/page errors are zero.
- Remote `main` was backed up first at
  `backup/2026-08-09/pre-bilingual-main-03ad08a`, read back exactly at
  `03ad08ac4dd3a47d300cab99f2dd569353e13ec9`, then fast-forwarded to reviewed
  release source `332d9ed853516a9c192f0e5596fc6b2311a6e8ee`.
- The Git integration created Production
  `dpl_5C2gcfoRqjEmVb3DbZ1Kh57Hs1E4`, which is `READY` and owns canonical alias
  `https://hsin-hsin-yuan-portfolio.vercel.app`. Production browser QA passed
  14 English/Chinese cases: the same five viewport sizes plus reduced motion
  and no JavaScript, with HTTP 200, no overflow, no same-origin failures, and
  no console/page errors. Contact remained unsubmitted.
- Reviewed implementation `e13c5d512ee8a942bbe895d040c320e911f38b11`
  remains recoverable at the feature branch and implementation backup; the
  source-plus-documentation checkpoint is preserved by the final dated backup
  reported externally after this record commits. The protected untracked file
  remains outside Git and byte-identical at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- Exact next action: producer review may use the direct Preview while logged in
  to Vercel or the public Production alias. The remaining 44 Chinese
  differences, role-taxonomy/JSON-LD alignment, lighting, or replacement of the
  existing Hobby shareable link each requires a separate bounded approval.

## Prior Work Package — Guarded Bilingual Copy Work Order

- Branch `codex/three-minute-watch-link` resumed at frozen baseline
  `2f56352cb3049ab8fb535c0ae3c1d0fa57cb599f`. Batch 0 mechanism is
  `6fb3501cdce17902691d41c8aeaaf66c8cff5e36`; P0 site copy is
  `e0c5e3566dc66c6556817d715de41df7f73bf695`; reviewed P1 Featured copy is
  `d5942d13c7af212db8e63ff9fd5e180bae737198`.
- The producer-approved Excel/JSON selection is preserved as schema-v1 work
  order `editorial/copy-work-orders/2026-08-09-priority-bilingual.json` with
  source SHA-256 records. Stable `site.*` and `featured.<slug>.*` keys,
  paired `en`/`zh`, exact expected-current preconditions, explicit
  replace/keep operations, dry-run default, P0-before-P1, sibling staging,
  handled rollback, and replay rejection make later replacement repeatable.
- P0 changed exactly 13 site keys / 26 bilingual values in `data/site.json`.
  P1 changed exactly 18 Featured keys / 31 values, with five explicit English
  keeps, across six canonical work files. Generated Figma handoff updated only
  the corresponding editable text layers; layout/component geometry did not
  change.
- TDD covered schema, safe CLI, structural duplicate-token targeting,
  P0/P1 preconditions, rollback cleanup, final bilingual postconditions, and
  replay rejection. Full `npm test` passes `123/123`; build, Figma export,
  design-contract audit, old-copy search, privacy, and diff checks pass.
- English/Chinese Chromium QA passed at 1440×900 and 390×844. Hero,
  collaboration copy, all six Featured works, and Contact remain within the
  viewport; long English mobile copy wraps without clipping. Contact exposes
  seven fields. Horizontal overflow, console errors, page errors, and failed
  requests are all zero; no form was submitted.
- Frozen final review packet SHA-256 is
  `7049638fa070980def02e4b52b746d348766fe95833e3ab8f77073168b87246e`.
  Gemini requested/observed/completed `gemini-3.6-flash` and returned `PASS`
  with no findings (input 2,191 / output 162 / total 3,614 tokens). Local
  adjudication requires no remediation. The architecture brainstorm's Claude
  lane remains `handoff-to-active-session`; no Claude model request was sent,
  no paid fallback was used, and no dual-review consensus is claimed.
- Remote durability refs read back exactly: P0
  `backup/2026-08-09/bilingual-copy-p0-e0c5e35` at `e0c5e35`, and P1
  `backup/2026-08-09/bilingual-copy-p1-d5942d1` at `d5942d1`. Earlier Batch 0
  is preserved at `backup/2026-08-09/bilingual-copy-work-order-6fb3501`.
- This branch was not merged or pushed to `main`; no Preview, Production,
  alias, deployment, or Contact action occurred. The protected untracked file
  remains outside Git and byte-identical at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- Open producer decisions: the broader revised workbook retains 44 actual
  Chinese differences outside this package; `site.heroRoles` and static
  JSON-LD `jobTitle` retain the older taxonomy because they were not among the
  31 approved keys. Either follow-up requires a new bounded approval.

## Prior Editorial Artifact — Chinese Interface Manager

- The originally delivered XLSX was recorded as
  `../outputs/hsin-hsin-yuan-zh-manager-2026-08-09/Hsin-Hsin-Yuan-Portfolio-Chinese-Interface-Manager-2026-08-09.xlsx`,
  SHA-256
  `fceaaf17714ad6513d88c052b8e91b378553095f148455d3768ac8ef2d28326d`.
  That exact path is no longer present. The producer-owned offline directory
  currently contains a Numbers file (SHA-256
  `adf3e0dd5acc9dc34ac2bff901c193efc958565730e7b37e258b71ad1dac3ea0`)
  and `Hsin-Hsin-Yuan-Portfolio-Chinese-Interface-Manager-2026-08-09-recovered.xlsx`
  (SHA-256
  `5efb3d319c1b0cc78778c3776edb1ddf55f85df8d742db2dda05b05a78cf17e5`).
  This closeout does not modify or declare either file authoritative.
- It merges the newer producer/ChatGPT proposal layer with the 169-key schema
  and current repo at `8627640`. The 31 already-applied P0/P1 keys are rebased;
  the remaining 44 actual Chinese differences are preserved as pending
  proposals. The stale bilingual `Codex 套用清單` was removed.
- Column G is the only Chinese edit surface. A blank means that locale's element
  does not render while its stable key/field remains; English is a separate
  read-only reference and does not move with Chinese. All nonblank intentions
  are prefilled, so later producer-cleared cells are unambiguous.
- Exactly eight Chinese proposal cells are blank: the six approved localized
  omissions plus already-empty `site.worksHint` and
  `site.contactTitleBridge`. Status totals are 44 `需修改`, 88 `已確認`, and
  37 `保留原文`.
- Verification passes seven sheets, 169 unique keys, 190 formulas, exact data
  validations, filters/freeze panes, zero external links, zero formula-error
  strings, and a valid XLSX package. LibreOffice calculated 169 / 44 / 125 and
  rendered nine pages; every page passed visual inspection with Chinese text
  and layout intact. The workbook uses `Arial Unicode MS` for cross-machine
  CJK coverage while preserving the existing template styling.
- Original sources remain unchanged at SHA-256 `1d0210c…c9600` and
  `e047223…dd897`. Formal record:
  `docs/reviews/chinese-interface-manager-workbook-2026-08-09.md`.
- The manager files remain offline and outside Git; no website, English,
  Figma, deployment, Contact, or protected-file action occurred. Before a
  future Chinese-copy package, the producer must select the authoritative
  manager file and export one explicit XLSX for a guarded Chinese-only dry-run.

## Prior Local Work Package — Three-Minute Full-Series Link

- Branch `codex/three-minute-watch-link` starts from local `main`
  `8b183320b7e96cdf065ef8d727e2049224eba097`. The exact pre-change state is
  preserved and read back at remote backup
  `backup/2026-08-06/pre-three-minute-watch-link-8b18332`.
- The Three-Minute Micro Drama Series Archive card now uses the existing
  repo-configured `watchUrl` / `watchLabel` contract to open the producer-
  supplied public playlist
  `https://www.youtube.com/playlist?list=PLDTnN3czXyG8`. Its localized actions
  are exactly `Watch the full series` and `觀看完整系列`; no renderer, CSS,
  JavaScript, media, Figma, card-order, or slideshow behavior changed.
- TDD observed the missing URL and one-link Archive count fail, then pass.
  Focused tests pass `2/2`, the build-site suite passes `38/38`, and the full
  suite passes `111/111`; build, Figma export, design audit, and diff checks
  pass with no tracked Figma delta.
- English desktop and Chinese mobile browser QA verify the exact destination,
  localized visible text and accessible name, dispatched click target, zero
  horizontal overflow, and zero console, same-origin-request, or Contact
  errors.
- Frozen review packet SHA-256 is
  `484262875809a7cfcc5602d8faa6f69bbfd67916313bc46796bf558eab859cd1`.
  Gemini requested/observed/completed `gemini-3.6-flash` and returned `PASS`
  with no findings. Local adjudication accepts the sole residual risk: future
  YouTube availability and playlist visibility remain external dependencies.
- This package is local only. It has not been merged into `main`, pushed to
  `origin/main`, deployed to Preview or Production, aliased, or used to submit
  Contact. The protected untracked review file remains user-owned, unmodified,
  and outside Git.

## Prior Integrated Work Package — Ghost Hand Archive Slideshow

- Source branch `codex/ghost-hand-archive-slideshow` starts from local and remote
  baseline `03ad08ac4dd3a47d300cab99f2dd569353e13ec9`. Local `main` was
  fast-forwarded to reviewed package head
  `233abbceffec03c9c940f09c55f3b41e560563f7` on 2026-08-06. Validated behavior
  head is `9d84132e650027ad1dbfeb4211ead9a99f776e3c`; this documentation-only
  integration follow-up is reported externally after commit.
- The approved six-still `Gui Shou Shen Che` package is now one repo-configured
  vertical slice: `slideshow.json` owns order, source fingerprints, dimensions,
  focal points, 50-frame slots, 1→1.035 motion, eight-frame dissolves, poster,
  stable public paths, rights, and bilingual alt. The generic recipe validator,
  HyperFrames HTML generator, guarded CLI, WebP privacy parser, and rollback
  writer contain no Ghost Hand special case.
- Raw producer-approved originals remain ignored and outside Git. Six tracked
  1280×720 metadata-safe WebPs are authoring derivatives only. The public poster
  is 144,878 bytes, SHA-256
  `fadb961b9eed9ec4f4f4e77e0afa0a9ac25050a7a95398d2d19b407adcbca5f3`;
  the silent 10-second MP4 is 3,838,732 bytes, SHA-256
  `9a602f249559cbb613180e4c6eb173ea10060818a69a11b5907789cf16b62b52`.
- HyperFrames provenance: initial plan/scaffold pin requested `0.7.88`; the
  official upgrade check observed `0.7.94`; authoring check and completed render
  used pinned `0.7.94`. The output is H.264 1280×720 yuv420p BT.709, one video
  stream, zero audio, faststart, and full-decode clean.
- TDD covered still-vs-video poster provenance, recipe/timeline safety, generic
  composition reuse, redacted dry-run, metadata fail-closed behavior, atomic
  rollback, exact media integration, normalized focal CSS, and nearest-visible
  Archive reel arbitration. Full `npm test` passes `111/111`; build, Figma
  export, design audit, manifest/media integrity, HyperFrames strict check,
  privacy scan, and `git diff --check` pass.
- English desktop 1440×1000 and Chinese mobile 390×664 Playwright QA confirm
  poster hold, Ghost Hand playing after 1.4 seconds, exactly one active Archive
  reel, successful poster/MP4 requests, and mobile scroll handoff from Ghost
  Hand to Three-Minute. Reduced motion keeps the static poster. Console errors,
  same-origin request failures, and Contact POSTs are all zero.
- Formal closeout reviewed local-main checkpoint
  `4dab6d77c87ddddd5564bf709016ada99c6e0b57`. Frozen packet SHA-256 is
  `c075e4f486b66d272ac00b88ceba253faf6193a404dcfd0d536ca4d98ef4293f`.
  Gemini requested/observed/completed `gemini-3.6-flash` and returned `PASS`
  with no findings. Claude remains `handoff-to-active-session`; no model
  request was sent and no dual-review consensus is claimed. Local adjudication
  requires no remediation.
- The producer authorized a shareable Preview on 2026-08-06. Exact source
  commit `b7d3fe142b3c82fbcaeb384adc7209fc3089ab75` fixes the closeout artifact's
  private-path regression and passes `111/111` plus build. Vercel dry-run
  enumerated exactly 42 public `dist/` files / 80,016,741 bytes. Adopted
  deployment `dpl_Gy96AtLGzKzLyAwQEzVhwbtUw7Rz` is `READY`, target `preview`,
  with no serverless-function output:
  `https://hsin-hsin-yuan-portfolio-ku5d9znnk.vercel.app`. It excludes repo
  source, internal reviews, environments, `api/contact.js`, and the protected
  file; Contact delivery is intentionally unavailable. Project SSO still
  protects the direct URL. The producer explicitly authorized replacing the
  Hobby account's old shareable link; Vercel confirmed `Anyone with the link`,
  revoked the old link, and generated a new protected-bypass URL. Its full
  access parameter is delivered only in conversation, not Git; URL SHA-256 is
  `c262013b2f03a8485b29a42c45f8308f80700ee9d607dc571e778dd619b4f4f3`.
- The producer approved the local Preview and authorized the local-main merge
  on 2026-08-06. The merge is complete. Remote backup
  `backup/2026-08-06/ghost-hand-main-ae20130` read back at the pre-record
  checkpoint `ae201300c6925b46097fbfca57319495a0a5a4e5`; final backup ref
  `backup/2026-08-06/pre-shutdown-final` preserves this documentation follow-up.
  Separate legacy backup `backup/2026-08-06/cinematic-b29b745` read back at
  `b29b7459860844f462f1e1bb8a166bb4ba0e4a25`. `origin/main` remains
  `03ad08ac4dd3a47d300cab99f2dd569353e13ec9`. No Production promotion,
  Production deployment, alias change, or Contact submission occurred. The
  protected untracked review file remains user-owned, unmodified, and outside
  Git; its SHA-256 remains the required
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- Next action: send the generated shareable URL for outside Chinese-copy
  feedback, consolidate responses, then start a separate bounded Chinese-copy
  and bilingual-layout normalization package while preserving the approved
  English baseline. Revoke the shareable link after feedback closes. Lighting
  remains later, after bilingual geometry approval. Any further Preview,
  feature or `main` push, or Production action requires separate explicit
  authorization; a `main` push is Production-affecting. Backup refs and
  checkpoint tags are durability-only and are not releases.

## Prior Work Package — Collaboration Logo Wall Component

- Branch `codex/collaboration-logo-wall` starts from inherited package head
  `c33b2f810e95ba2a38146b2daf7ff1220b0d1712`; the logo-completion increment
  starts from `7ba8a6215bd49714c3690e66b3a5ba74b44c3b1e` and its validated
  implementation commit is `f900e7b31321e7b702d4c659340c6b4c85e5f02e`.
- `data/collaborations.json` now owns one normalized seven-entry collection
  consumed by both website and Figma export. Six entries use verified or
  producer-supplied SHA-locked sources plus deterministic local cream
  derivatives. Women Make Waves remains the sole visible text fallback pending
  a trustworthy standalone asset.
- The shared component provides strict public/evidence separation, three
  optical tokens, accessible logo/fallback semantics, four desktop slots, two
  mobile slots, centered incomplete rows, and no collaborator-specific layout
  code. Normal add/remove work is data-only; verified mark replacement uses the
  offline SHA-locked `npm run collabs:prepare` path. ScreenHouse exercises one
  allowlisted evidence-only SVG treatment that removes its two opaque
  background rectangles without editing the preserved official source.
- TDD passed for contract, asset safety/integrity, website, Figma parity, and
  fallback semantics. Full `npm test` passed `93/93`; asset prepare produced six
  derivatives; build, Figma export, and design audit passed. Implementation
  paths pass `git diff --check`; the immutable frozen packet retains four
  intentional Markdown hard-break spaces and is recorded by exact SHA-256.
- English/Chinese Chromium QA passed at 1440×900 and 390×844: complete images,
  canonical order, exact 4+3 / 2+2+2+1 rows, centered final rows, visible focus,
  no horizontal overflow or evidence leak, and no console/page/request errors.
- Frozen review packet SHA-256 is
  `531d94258ebb6c4ec3762cc336aaa07f873802a75323e53091ff475d4deba7e8`.
  Gemini requested/observed/completed `gemini-3.6-flash` and returned PASS with
  no actionable findings. Claude remains `handoff-to-active-session`; no model
  request was sent and no dual-review consensus is claimed.
- The producer authorized GitHub preservation and a temporary formal release on
  2026-08-06. Remote backup ref
  `backup/2026-08-06/pre-lighting-zh-refinement` and annotated tag
  `portfolio-baseline-2026-08-06-pre-lighting` were pushed and read back at
  checkpoint `4d4a27ae23fa6950000dedaeb3883da52c352b84`, which contains
  implementation `f900e7b`. `origin/main` first reached that checkpoint and
  then received only this deployment-record follow-up; public source output is
  unchanged by the follow-up.
- The `origin/main` push automatically triggered GitHub deployment
  `5774226594` for Production at exact checkpoint `4d4a27a`; GitHub reported
  `success` / `Deployment has completed` with environment URL
  `https://hsin-hsin-yuan-portfolio-vvbwab0q9.vercel.app`. No manual Vercel
  command, alias change, or Contact submission occurred. The protected
  untracked file remains outside Git at SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.
- Accepted next-phase direction: normalize Chinese copy and bilingual layout
  variants before reintroducing light effects. Preserve English copy as the
  approved baseline; move intentional language differences into canonical
  localized data and named component/layout variants, then add lighting as a
  separate visual package against the stabilized bilingual geometry.

## Prior Work Package — Overclocking Static Poster And Mobile Reel Diagnosis

- Branch `codex/overclocking-static-poster` starts from backed-up local `main`
  `58a57511825fb54edd53f7883483abb2bfa8b50e`; implementation commit is
  `7dddff985727840afd796ddccfa6d41a9c4b8b5c`.
- The user-approved local production photo `P1070715.jpg` is now the canonical
  Overclocking poster derivative. The public WebP remains on the stable
  1280×720 path, is 68,144 bytes, and has SHA-256
  `d892d7a8c8375c6097952551b121cfa2ba98c410816b4430b69b1a0e6d38490c`.
  The source basename and SHA are retained as evidence without storing its
  private absolute path; the obsolete video timecode was removed.
- TDD observed the replacement contract fail against the old poster evidence,
  then pass. Full `npm test` passed `79/79`; build, Figma export, design audit,
  manifest integrity, `git diff --check`, and a 390×664 mobile poster-load
  probe passed.
- Three-Minute Micro Drama was diagnosed without changing playback code. At
  mobile size with normal motion preference, the existing 1.4-second hold
  resolves `video.play()` and advances the 10-second muted inline reel. With
  `prefers-reduced-motion: reduce`, the current accessibility contract hides
  the reel and keeps the poster static, so no autoplay request is made.
- The recorded Vercel Preview remains protected by Vercel login for automated
  QA. It was not replaced or redeployed in this package and therefore does not
  contain the new Overclocking poster. `origin/main`, Production, aliases,
  Contact, and the protected untracked file remain untouched.

## Prior Integrated Baseline — HeroMedia Closeout Remediation

- Local `main` was fast-forwarded from
  `e2d75f0e57ff0d6f0d64ff5381a04a3314b35481` to reviewed closeout head
  `bba4ea0d32b60121ada26ae1b2dfaf20af4dedc1` on 2026-08-04. This
  documentation-only integration status follow-up is reported externally after
  commit.
- Source branch `codex/hero-media-closeout-remediation` was pushed and read
  back exactly at `bba4ea0d32b60121ada26ae1b2dfaf20af4dedc1` before the local
  merge.
- Remote backup ref `backup/2026-08-04/e2d75f0` was created before remediation
  and read back at the exact pre-remediation commit above.
- Validated implementation head is
  `63e51bf0f93cc8b4da3894dac091dd0ad5e2978b`; the later commits add durable
  handoff, reviewer provenance, and adjudication only.
- The bounded TDD package closes four review findings: fail-closed JPEG APP
  metadata, Figma/live Hero starting-crop parity, responsive focal points during
  motion, and this cold-resume record.
- Focused tests passed `54/54`; the full suite passed `79/79`. Design audit,
  build, Figma export, `git diff --check`, public-Hero integrity, and protected
  file integrity passed. Local browser QA passed English desktop, Chinese
  stacked, and English mobile reduced-motion cases with no Play/video,
  overflow, console, page, or request errors.
- Frozen review packet SHA-256:
  `368e0fe6909791c854f217c80dcdc9499b66b30a3e2a664626ec2ff74ca113fd`.
  Gemini completed `PASS` with no findings on requested/observed/completed
  `gemini-3.6-flash`; local adjudication closes all four original findings as
  `already-fixed`. The raw response's conflicting self-label was rejected in
  favor of the wrapper's machine provenance. Claude remains
  `handoff-to-active-session` with no model request sent, so no dual-review
  consensus is claimed.
- A mobile-ready feature Preview was created from the committed public `dist/`
  generated at local `main` commit
  `e9f09afdd8de220c4c4455dfc4e9a3dccd584164`:
  `https://hsin-hsin-yuan-portfolio-mve5a1pl9.vercel.app`. Vercel deployment
  `dpl_8vwDEtrbrG5vzqreik78rnqMH4Ax` was read back as target `preview`, status
  `Ready`, on 2026-08-05. The upload contained only 33 public build files; repo
  sources, internal review docs, the protected file, and `api/contact.js` were
  not uploaded.
- `origin/main`, aliases, Contact submission, and Production remain untouched.
  The protected untracked review file remains unmodified and outside Git.

## Prior Accepted Work Package — HeroMedia Component And Showreel Retirement

- Reviewed feature branch: `codex/hero-media-component`; package base and full
  rollback point: `fb6517591e34b9cb20d814891c0177cf2ac9ba2c`.
- Local `main` was fast-forwarded to validated behavior head
  `0d110353a9b0133878271f5eebc1ab69bcc9d6cd` on 2026-08-04. This local
  integration has not been pushed; `origin/main` remains
  `382e02a21fbcf6ffef68881b7e497235eaf8a7a8`. The documentation-only status
  commit is reported externally after commit.
- The parity-preserving extraction commit is
  `5539c43373ac6d024d51b8f27c8aa8e1577991b3`; reverting the subsequent
  behavior commit reported externally after commit restores Play/showreel
  while keeping the canonical HeroMedia component.
- Hero is now one validated, localized, non-interactive image component shared
  by the website and authoritative Figma SVG export. The exact approved
  18-second slow push remains; reduced motion is static.
- The active Hero Play/video path, bilingual showreel copy, playback JS/CSS,
  and public website reel MP4/poster are retired. Authoring evidence remains
  recoverable under `showreel/website-visual-reel/` with an explicit note.
- The public 1920×1440 JPEG now has SHA-256
  `756c072edb8f760718d903b8bd5cfc9e53a343efec69bc2821b78e3043f67bac`.
  Removing 5,848 metadata bytes did not change decoded pixels; before/after
  frame MD5 is `374cfe5ba6ee18ea0a402016f8a160aa`.
- Focused suites passed 53/53; full `npm test` passed 78/78. Design audit,
  build, Figma export, diff check, English/Chinese desktop/mobile browser QA,
  reduced-motion, no-JS, console/request checks, and protected-file recheck
  passed.
- Frozen review packet SHA-256:
  `fed9a94679092b2f5f0f0c13640d02574d21c186cbfd81591290c6330188e959`.
  Gemini completed `PASS` with no findings on `gemini-3.6-flash`; Claude is
  honestly `incomplete` at subscription-session handoff, so no dual-review
  consensus is claimed.
- Vercel Preview, aliases, Contact, and Production are untouched. The protected
  untracked review file remains unmodified and outside Git.

## Prior HeroMedia Open Item

Submit the same frozen packet to the active Claude subscription lane when it is
available. The usable Gemini lane plus local gates close this producer-gated
feature package; the missing lane remains a recorded review follow-up.

## 2026-08-04 Process Diet Finalized

- `PROJECT_BIBLE.md` and `AGENTS.md` amended per
  `docs/reviews/2026-08-04-process-diet-proposal.md` (v2, Codex-audited);
  Bible stays at 165 lines; `npm test` 61/61; `git diff --check` clean.
- Backup refs read back verbatim: `backup/main-2026-08-04`,
  `backup/2026-08-04/f13a70c`, `backup/2026-08-04/d04e7f1`.
- `origin/main`, merges, Preview, and Production unchanged; those still
  require separate explicit producer authorization.

## Prior Work Package — Portfolio Studio A0

- Package: repo-backed Archive media manifest + dry-run planner, carried
  end-to-end by the approved Three-Minute Micro Drama reel and poster.
- Branch: `codex/portfolio-studio-a0`; baseline and rollback checkpoint:
  `382e02a21fbcf6ffef68881b7e497235eaf8a7a8`.
- Validated implementation head and pushed remote readback:
  `9fb0f2c929ad497100baba11cade6fd618d3ac08`.
- Coherent commits: `d82c0ba` manifest foundation, `c0b33d5` dry-run planner,
  and `9fb0f2c` Three-Minute steel-thread integration. The documentation-only
  closeout commit is reported externally after commit.
- The exact 10-second silent H.264 1280×720 reel and 1280×720 WebP poster are
  protected by size, SHA-256, profile, owner, and content-link checks. Source
  masters and absolute source paths remain outside Git.
- `npm test` 71/71, design audit, build, Figma export, diff check, full decode,
  manifest verification, and desktop/mobile browser QA passed.
- Frozen review packet SHA-256:
  `2e1780988bc43b0972ff1fc82e57fc2012cfdb50af2a4a78187b0f0fc6bec88b`.
  Gemini completed `PASS` with no findings on `gemini-3.6-flash`; Claude is
  honestly `incomplete` at subscription-session handoff, so no dual-review
  consensus is claimed.
- `origin/main`, Vercel Preview, aliases, Contact, and Production are untouched.
  The protected untracked review file remains unmodified and outside Git.

## A0 Open Item

Submit the same frozen packet to the active Claude subscription lane when it is
available. Under the Work Charter, the usable Gemini lane plus local gates may
close this producer-gated feature package, but the missing lane must be recorded
and later supplemented without regenerating the packet.

## Prior Accepted Work Package — Top Gear

- Package: `Top Gear Featured Preview Reel v1` — implemented and reviewed
  locally with deterministic, media, bilingual browser, fallback, privacy, and
  repository-hygiene evidence complete.
- Branch: `codex/top-gear-featured-preview-reel`.
- Base and rollback checkpoint:
  `0e79852f7552af42b25d0e1adc9f746f98828fb6` (also current local `main`).
- Validated implementation head:
  `c4c284707edd1f6560081ef9df3b56b0ba5f9bc5`.
- Closeout record:
  `docs/reviews/top-gear-featured-preview-reel-v1-2026-08-03.md`.
- Design, plan, contract, draft, refined-cut, and exact-evidence commits are
  `cfea3cdd1ceec22dcb892077282ad3c3082d0e24`,
  `9d1da19a042d2ff8031735da8f6296e5c583add5`,
  `17f40857bbfb6c02c790d1b0a2fc2377f56d5b89`,
  `8c3b66aa5806a34866cd616aa915b238a70c0a9a`,
  `36305c8d86c4d3541358798491a2c0a1eaeaa903`, and
  `c4c284707edd1f6560081ef9df3b56b0ba5f9bc5` respectively.
- Initial documentation-only closeout commit:
  `e5a34db485a36952a5f83334e75092a14bee22d0`.
- The subsequent browser-evidence clarification commit is reported externally
  after commit and intentionally is not self-referenced in committed files.
- Approved direction: approximately 30 seconds, `B · Cross-border story` plus
  `A · Action-led`, with an aircraft shot explicitly included.
- Design specification:
  `docs/superpowers/specs/2026-08-03-top-gear-featured-preview-reel-design.md`.
- Implementation plan:
  `docs/superpowers/plans/2026-08-03-top-gear-featured-preview-reel.md`.
- The exact public derivative is 8,651,457 bytes, 29.960000 seconds, one
  silent H.264 1280×720 yuv420p BT.709 stream, SHA-256
  `4d57e75a81e2ebf0e398a08b57c8e99ddcb0973bc1562db8036221b9a014db72`;
  faststart and full decode passed.
- The user-supplied source remains outside the repository. Its approved
  basename, `3195.042540`-second duration, 1920×1080 dimensions, and SHA-256
  are recorded without its absolute path.
- The local preview served exactly ignored `dist/` on port `4873` during QA.
  It was stopped after evidence capture; no listener remains and
  `http://127.0.0.1:4873/en/` and `/zh/` are inactive. This was not a
  deployment.
- No Vercel Preview or Production deployment, push, main merge, Contact
  submission, external message, or source-file move/deletion occurred.

## Prior Top Gear Verification

- `npm test`: `61/61` passed; Featured lifecycle: `6/6` passed.
- Design audit passed with `6` Featured, `5` Archive, `2` global Press, and
  `3` Work Press entries. Build, Figma export, exact generated markup, Figma
  diff, media manifest, faststart, stream probe, and full decode passed.
- All four current Figma hashes remained exact and unchanged; the closeout
  record contains the fingerprints.
- Session-only connected-browser QA covered `10/10` English/Chinese cases at
  1440×900, 1200×900, 834×1112, 390×844, and 360×800. It observed poster-first,
  one-second hold, actual playing, last-eligible ownership, exact
  wrapper/source, no overflow, no extra title overlay, and approved responsive
  geometry in-session; its per-case tool output was not durably retained.
- The session-only adapted six-reel harness returned `PASS`. Its ten-row matrix
  recorded structural, geometry, destination, network/error, and Contact
  predicates in its session-only `/private/tmp` packet, not per-case temporal
  lifecycle evidence.
- A dedicated English 1440×900 interaction run measured the poster at
  `1018.4` ms and actual playing at `1434.6` ms, plus exit/reset/re-entry,
  natural last-eligible arbitration, media error, BFCache, and controlled
  visibility. Separate reduced-motion and no-JavaScript checks ran at 1200×900;
  keyboard ownership ran at 1440×900. Their local page/console/request/HTTP
  error ledgers were empty.
- The aircraft exterior and cockpit exchange were visibly captured in-session
  at reel times `22.44` and `24.61` seconds.
- Browser evidence recorded zero `/api/contact` POSTs and zero submit events.
  The protected untracked file retained SHA-256
  `945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`.

## Prior Top Gear Open Risks

- The Top Gear-specific adapted harness, JSON results, and screenshots existed
  only under `/private/tmp/top-gear-browser-qa.9Ab009`; they are not durably
  retained in Git or another recorded backup. A future audit must adapt and
  rerun the durable preceding harness under
  `docs/reviews/evidence/featured-preview-reels-browser-qa-r2/`.
- Matched pre-package browser comparison remains unavailable because the
  recorded historical Vercel Preview redirects unauthenticated QA through
  Vercel SSO. No matched portfolio DOM, screenshot, geometry/crop comparison,
  or pixel statistic is claimed. This is inherited external-state evidence,
  not a local product defect; unchanged Figma hashes support but do not replace
  the unavailable comparison.

This historical section is superseded by the current A0 baseline and retained
only as prior verification evidence.

## Prior Accepted Work Package

- Package: `Featured Preview Reels and Implicit Press v1` — locally complete
  with one external comparison open item.
- Branch: `codex/featured-preview-reels-implicit-press`
- Base and rollback checkpoint:
  `be5ff4fe3d828a85c955764dedf9e0ce1200e0f6`
- Validated implementation head:
  `f264f471e7c69acc2a2573e4d18fc2145c3ef5bd`
- Closeout record:
  `docs/reviews/featured-preview-reels-and-implicit-press-v1-2026-08-03.md`
- Initial closeout commit, which first added the dated report:
  `8a52d8506ee155b0450508430583416e08cb008b`; its parent is the validated
  implementation head `f264f471e7c69acc2a2573e4d18fc2145c3ef5bd`.
- The subsequent evidence-hardening commit adds the tracked sanitized QA
  package and corrected closeout wording. Its exact SHA is reported externally
  after commit and is not self-referenced in committed files.
- Durable QA evidence:
  `docs/reviews/evidence/featured-preview-reels-browser-qa-r2/README.md` and
  `results-summary.json`; reproduction harness/commands and a manifest are in
  the same directory.
- Exact encoding recipe and source/output ledger:
  `showreel/featured-preview-reels/README.md`.
- This branch has no configured upstream and no local remote-tracking ref. No
  push or remote metadata readback was performed for this package.
- Every delegated role requested `gpt-5.6-sol`. Task 1 spec review and the
  media/lifecycle implementation explicitly exposed requested/observed/
  completed `gpt-5.6-sol`; other delegated runtimes did not expose independent
  IDs, so none are inferred. No Claude or Gemini collaboration request was
  made in this package.

Three complete silent optimized reels now cover Slow Steps, Tech Dreamers, and
My Art, My Voice. All five Featured reels use canonical `after-hold` behavior:
35% eligibility, last eligible DOM reel, 1.4-second poster hold until `playing`,
and safe reset/generation/visibility/error/BFCache handling. Existing posters
and destinations remain canonical; Slow Steps remains unlinked. Work Press no
longer renders the redundant visible group heading, while its localized
semantic group and visible per-card types remain. Global Press is unchanged.
Current design/Figma rules are aligned and Figma output is unchanged.

## Prior Package Verification

- `npm test`: `61/61` passed; Featured runtime lifecycle `6/6` passed.
- Focused contract, media, renderer, audit, and Figma checks passed.
- `npm run audit:design-contract`, `npm run build`,
  `npm run figma:export`, `git diff --check`, and privacy checks passed.
- The three complete public timelines passed exact byte/hash/duration,
  H.264 1280×720 yuv420p BT.709, video-only, faststart, and full-decode checks.
- All four current Figma fingerprints remained exact and unchanged.
- Local browser QA passed `10/10` English/Chinese viewport cases with no
  overflow or local errors. Real hold/playing/reset/re-entry and natural
  two-reel arbitration passed; synthetic media-error/BFCache, controlled
  visibility, reduced motion, no JavaScript, keyboard, semantic, and
  contact-without-submit checks also passed.
- The browser request ledger contains zero `/api/contact` POSTs. No deployment
  command ran, and the identified local port was stopped. The tracked worktree
  returned to protected-file-only status: no tracked or staged changes
  remained; ignored `dist/` may exist.
- r2 evidence manifest: `98/98`, SHA-256
  `418ece08fd3b13ec2a2f8f8d5e20794f82fc1fdcf9333f9a070d108394d6d1d6`.
- No baseline pixel-diff claim is made.

## Accepted Open Items

- PageSpeed report `0gzingp9bc` measured Vercel's login page and is retired as
  invalid portfolio evidence. A future PageSpeed retry is optional only
  against an independently public URL; the Shareable Link token must not be
  disclosed to the measurement service. This does not affect the accepted
  matched-performance evidence or the closed release.
- The offline Chinese manager directory contains a Numbers file and a recovered
  XLSX rather than the originally recorded XLSX path. Before any future
  Chinese-copy import, the producer selects one authority and exports a fresh
  explicit XLSX; this does not block the closed public baseline.

## Protected Worktree Item

The following user-owned file remains outside Git, byte-identical, and must
never be staged or committed:

`docs/reviews/screening-strip-media-contract-v1-2026-07-29 2.md`

SHA-256:
`945d4df9a06f33b55d843afed34d65d4e42b527d07c7b64629712f3f251d28fc`

## Exact Next Action

Open one bounded Contact-routing package for `hsinhsinyuan.com`:
choose the public alias and private forwarding destination through a secret-safe
channel, then define authenticated sending, provider/DNS ownership, Vercel
environment setup, failure fallback, required deployment/Git actions, and a
consented receive/reply test. The PageSpeed result does not reopen the retired
mobile network-budget finding.

## Cold Resume

1. Read `AGENTS.md`, `PROJECT_BIBLE.md`, this file, and
   `docs/reviews/LOG.md`, the two 2026-08-10 closeout reports,
   `docs/reviews/portfolio-phase-closeout-2026-08-12.md`, and
   both `docs/performance/mobile-preview-network-budget-handoff-2026-08-12.md`
   and `docs/performance/mobile-preview-network-budget-diagnosis-2026-08-12.md`.
2. Verify annotated tag `portfolio-phase-2026-08-12-closed`, its recorded dated
   backup, `origin/codex/hero-portrait-refresh`, and `origin/main` all resolve
   to the same final closeout commit. The earlier
   `portfolio-phase-2026-08-10-closed` tag remains historical evidence at
   `82893899dad3e4f393720e2efd71b1e1cb02a350`.
3. Verify the protected file above remains untracked and matches its exact
   SHA-256 before changing anything.
4. The closed phase includes Hero F, Studio Cue, and Featured poster-to-reel
   geometry. Its dated report is
   `docs/reviews/portfolio-phase-closeout-2026-08-12.md`; the accepted Preview
   is `dpl_Diifu1JzTyjjuAydEKPLJxFwg76t`.
5. The current local work branch is `codex/hero-cover-refresh` and retains the
   two mobile-network-budget docs commits plus the Hero replacement,
   wider-composition refinement, process review, Hero Production release,
   custom-domain cutover, and authorization-governance records above the closed
   remote baseline. Current Production is
   `dpl_BZJ7LdJZ9a3xXXku48KvdPu1Fz9y` at `hsinhsinyuan.com` and includes
   `api/contact`; previous Hero Production `dpl_5h1nsgGwCB5nDqFgkFEDHvYmG4XQ`
   is the rollback identity. Report branch, HEAD, origin reachability,
   worktree, protected-file status, and Production read-back, then wait for the
   next producer decision.
6. Vercel Production currently has no environment variables. Treat the visible
   Contact form as non-operational until all three required names are configured
   through an approved secret-safe package and an end-to-end receive/reply test
   passes. Read `PRODUCT-WISHES.md` before planning that package.
   Future static Previews still require proactive Shareable-Link replacement
   without another question. For every new package, record one authorization
   envelope for any Git push, `main`, Production, Contact, or other external
   action; do not turn the covered sequence into separate approval prompts.
   Destructive actions and protected-file changes remain excluded unless the
   producer explicitly names their exact targets.
7. The authorization-governance package is `PASS`; its former durability
   BLOCKER was resolved by the producer-approved three-branch non-force push
   and exact remote-tip readback. Read both the initial closeout and
   `docs/reviews/authorization-friction-governance-durability-resolution-2026-08-13.md`,
   verify the current portfolio branch against its origin tip, and do not
   reopen the accepted governance design during the Contact package.
