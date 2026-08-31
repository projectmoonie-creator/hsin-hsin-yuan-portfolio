# Person Entity Links Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish one clean Contact utility row for Hsin-Hsin Yuan's confirmed LinkedIn, Instagram, and GitHub identities and generate precise `Person.sameAs` data from the same canonical records.

**Architecture:** A required root-level `identityProfiles` array in `data/site.json` becomes the sole source for visible identity links and JSON-LD. The static generator renders the shared profiles plus one localized Privacy link as two semantic groups inside the existing Contact row; CSS keeps the identity cluster together and pushes Privacy to the far edge without adding icons or a new section.

**Tech Stack:** Node.js ESM, JSON canonical data, static HTML/CSS generation, Schema.org JSON-LD, `node:test`, Vercel static `dist/` Preview.

**Spec:** `docs/superpowers/specs/2026-08-31-person-entity-links-design.md`

## Global Constraints

- Public identities are exactly LinkedIn `https://www.linkedin.com/in/hsinhsinyuan`, Instagram `https://www.instagram.com/yuan4608/`, and GitHub `https://github.com/projectmoonie-creator`, in that order.
- YouTube, Vimeo, platform icons, new biography copy, new animation, and a new homepage section are excluded.
- External identity links open in a new tab with `rel="noreferrer"`; localized Privacy remains internal and same-tab.
- `Person.sameAs` contains only the three canonical identity profile URLs; TaiwanPlus, Mirror Media, and Very Mulan evidence URLs remain visible elsewhere but are excluded from `sameAs`.
- Preserve homepage copy, media, Contact submission behavior, Privacy content, sitemap, robots, `llms.txt`, routes, Figma output, and deployment manifest.
- Do not touch the protected private document or any existing untracked iCloud conflict copy.
- Local edits, commits, tests, build, browser QA, and one static `dist/`-only Preview are covered. Git push, `main`, Production, alias/domain, Search Console, sitemap submission, indexing requests, and Contact/email submission are excluded.
- Before changing CSS, use the project-required `frontend-design` skill to confirm reuse of the current type, color, spacing, border, desktop, and mobile rules. Before browser QA, use `webapp-testing`. Before Preview creation, use `vercel-deploy` and remain in Preview mode.

---

### Task 1: Canonical identity pipeline from data to HTML and JSON-LD

**Files:**
- Create: `tests/person-entity-links.test.mjs`
- Modify: `tests/portfolio-contract.test.mjs:366-396`
- Modify: `scripts/lib/portfolio-contract.mjs:180-200`
- Modify: `data/site.json:1-128`
- Modify: `scripts/build-site.mjs:645-653,703-723,956-965`

**Interfaces:**
- Consumes: `validateSiteCopy(source: object): object`, `loadSiteData(baseDir?: string): object`, `renderPage({ lang, site, works }): string`.
- Produces: `site.identityProfiles: Array<{ id: string, label: string, href: string }>`; static `<nav class="contact-links">`; `Person.sameAs: string[]`.

- [ ] **Step 1: Add the failing canonical-data validation test**

In `tests/portfolio-contract.test.mjs`, replace the current site-copy test body with the following two tests so the existing availability contract retains coverage and the new identity contract fails against the current permissive validator:

```js
const sampleIdentityProfiles = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hsinhsinyuan" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/yuan4608/" },
  { id: "github", label: "GitHub", href: "https://github.com/projectmoonie-creator" },
];

test("site availability keeps a shared positional shape while each locale may intentionally blank a slot", () => {
  const source = {
    identityProfiles: sampleIdentityProfiles,
    en: { navPrimaryAria: "Primary", availability: ["Research", "Editing"] },
    zh: { navPrimaryAria: "主要導覽", availability: ["研究", ""] },
  };

  assert.equal(validateSiteCopy(source), source);
  assert.equal(source.zh.availability.length, 2);
  assert.equal(source.zh.availability[1], "");
  assert.throws(
    () => validateSiteCopy({
      ...source,
      en: { navPrimaryAria: "Primary", availability: ["Research", "Editing"] },
      zh: { navPrimaryAria: "主要導覽", availability: ["研究"] },
    }),
    /matching availability shape/,
  );
  assert.throws(
    () => validateSiteCopy({
      ...source,
      en: { navPrimaryAria: "Primary", availability: ["Research", "Editing"] },
      zh: { navPrimaryAria: "主要導覽", availability: ["研究", "   "] },
    }),
    /availability\[1\].*empty string/,
  );
  assert.throws(
    () => validateSiteCopy({
      ...source,
      en: { navPrimaryAria: "Primary", availability: ["Research"] },
      zh: { availability: ["研究"] },
    }),
    /zh.*navPrimaryAria/,
  );
});

test("site copy requires canonical identity profiles and rejects retired locale links", () => {
  const source = {
    identityProfiles: sampleIdentityProfiles,
    en: { navPrimaryAria: "Primary", availability: ["Research"] },
    zh: { navPrimaryAria: "主要導覽", availability: ["研究"] },
  };

  assert.equal(validateSiteCopy(source), source);
  assert.throws(
    () => validateSiteCopy({
      ...source,
      identityProfiles: [...sampleIdentityProfiles, { ...sampleIdentityProfiles[0], id: "linkedin-copy" }],
    }),
    /duplicate href/,
  );
  assert.throws(
    () => validateSiteCopy({
      ...source,
      en: { ...source.en, contactLinks: [] },
    }),
    /retired contactLinks/,
  );
});
```

- [ ] **Step 2: Run the focused validator test and verify RED**

Run:

```bash
node --test --test-name-pattern="site copy requires canonical identity profiles" tests/portfolio-contract.test.mjs
```

Expected: FAIL because `validateSiteCopy` does not yet reject duplicate `href` values or retired locale-level `contactLinks`.

- [ ] **Step 3: Add the failing rendering and JSON-LD tests**

Create `tests/person-entity-links.test.mjs` with:

```js
import assert from "node:assert/strict";
import { join } from "node:path";
import test from "node:test";

import { loadSiteData, loadWorks, renderPage } from "../scripts/build-site.mjs";

const root = process.cwd();
const expectedProfiles = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/hsinhsinyuan" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/yuan4608/" },
  { id: "github", label: "GitHub", href: "https://github.com/projectmoonie-creator" },
];
const excludedEvidenceUrls = [
  "https://www.taiwanplus.com/shows/documentary/arts/410/my-art-my-voice/250220001/whats-the-vibe-in-taiwan-my-art-my-voice",
  "https://www.mirrormedia.mg/story/20250224insight002",
  "https://www.verymulan.com/story/真誠地往前走，走進創作的大海：專訪巴黎文化奧運紀錄片導演袁欣欣-15241.html",
];

function render(lang) {
  const site = loadSiteData(root);
  const works = loadWorks(join(root, "content/works"));
  return { site, html: renderPage({ lang, site, works }) };
}

function contactNav(html) {
  const match = html.match(/<nav class="contact-links"[\s\S]*?<\/nav>/);
  assert.ok(match, "Contact utility navigation must be rendered");
  return match[0];
}

function personJsonLd(html) {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, "Person JSON-LD must be rendered");
  return JSON.parse(match[1]);
}

test("site data owns one ordered identity profile collection", () => {
  const { site } = render("en");
  assert.deepEqual(site.site.identityProfiles, expectedProfiles);
  assert.equal(Object.hasOwn(site.site.en, "contactLinks"), false);
  assert.equal(Object.hasOwn(site.site.zh, "contactLinks"), false);
});

test("bilingual Contact renders one centralized profile cluster and localized Privacy", () => {
  for (const [lang, navLabel, profilesLabel, privacyLabel] of [
    ["en", "Profiles and privacy", "Public profiles", "Privacy"],
    ["zh", "公開平台與隱私權", "公開平台", "隱私權說明"],
  ]) {
    const { html } = render(lang);
    const nav = contactNav(html);
    assert.match(nav, new RegExp(`aria-label="${navLabel}"`));
    assert.match(nav, new RegExp(`<div class="contact-profile-links" role="group" aria-label="${profilesLabel}">`));

    for (const profile of expectedProfiles) {
      const escaped = profile.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(nav, new RegExp(`<a href="${escaped}" target="_blank" rel="noreferrer">${profile.label}<\\/a>`));
      assert.equal(html.split(profile.href).length - 1, 2, `${profile.label} appears once in HTML and once in JSON-LD`);
    }

    const privacyPattern = new RegExp(
      `<a class="contact-privacy-link" href="/${lang}/privacy/">${privacyLabel}<\\/a>`,
    );
    const privacyMatch = nav.match(privacyPattern);
    assert.ok(privacyMatch, "Localized Privacy must be rendered as the separate utility link");
    assert.doesNotMatch(privacyMatch[0], /target=|rel=/);
  }
});

test("Person sameAs contains only confirmed identity profiles", () => {
  const { html } = render("en");
  const person = personJsonLd(html);
  assert.deepEqual(person.sameAs, expectedProfiles.map((profile) => profile.href));
  for (const url of excludedEvidenceUrls) assert.equal(person.sameAs.includes(url), false);
});

```

- [ ] **Step 4: Run the new focused test and verify RED**

Run:

```bash
node --test tests/person-entity-links.test.mjs
```

Expected: FAIL because `data/site.json` has no root `identityProfiles`, Contact is still a flat `<div>`, and JSON-LD still mixes evidence pages into `sameAs`.

- [ ] **Step 5: Enforce the canonical identity data contract**

In `scripts/lib/portfolio-contract.mjs`, insert this complete helper before `validateSiteCopy`:

```js
function validateIdentityProfiles(source, kind) {
  const profiles = source.identityProfiles;
  if (!Array.isArray(profiles) || profiles.length === 0) {
    throw new Error(`${kind} identityProfiles must be a non-empty array`);
  }

  const ids = new Set();
  const hrefs = new Set();
  for (const [index, profile] of profiles.entries()) {
    const profileKind = `${kind} identityProfiles[${index}]`;
    requireObject(profile, profileKind);
    rejectUnknownFields(profile, ["id", "label", "href"], profileKind);
    for (const field of ["id", "label", "href"]) {
      if (typeof profile[field] !== "string" || !profile[field].trim()) {
        throw new Error(`${profileKind} requires ${field}`);
      }
    }
    if (!/^https:\/\/[^\s]+$/.test(profile.href)) {
      throw new Error(`${profileKind} href must be an absolute HTTPS URL`);
    }
    if (ids.has(profile.id)) throw new Error(`${profileKind} has duplicate id ${profile.id}`);
    if (hrefs.has(profile.href)) throw new Error(`${profileKind} has duplicate href ${profile.href}`);
    ids.add(profile.id);
    hrefs.add(profile.href);
  }
}
```

Immediately after the existing `requireObject(source, kind);` line, insert:

```js
validateIdentityProfiles(source, kind);
```

Immediately after the existing locale-level `requireObject` line inside the
`for (const locale of ["en", "zh"])` loop, insert:

```js
if (Object.hasOwn(source[locale], "contactLinks")) {
  throw new Error(`${kind} ${locale} contains retired contactLinks`);
}
```

- [ ] **Step 6: Migrate canonical site data**

In `data/site.json`, add this root-level collection immediately after `heroMedia` and before `en`:

```json
"identityProfiles": [
  {"id": "linkedin", "label": "LinkedIn", "href": "https://www.linkedin.com/in/hsinhsinyuan"},
  {"id": "instagram", "label": "Instagram", "href": "https://www.instagram.com/yuan4608/"},
  {"id": "github", "label": "GitHub", "href": "https://github.com/projectmoonie-creator"}
],
```

Add these two accessibility strings to the English Contact copy:

```json
"contactLinksAria": "Profiles and privacy",
"identityProfilesAria": "Public profiles",
```

Add these two accessibility strings to the Chinese Contact copy:

```json
"contactLinksAria": "公開平台與隱私權",
"identityProfilesAria": "公開平台",
```

Delete the locale-level `contactLinks` arrays from both `en` and `zh`.

- [ ] **Step 7: Render semantic Contact groups from canonical data**

Replace `renderContactLinks` in `scripts/build-site.mjs` with:

```js
function renderContactLink(link, { className = "" } = {}) {
  const external = /^https?:\/\//.test(link.href);
  const target = external ? ' target="_blank" rel="noreferrer"' : "";
  const classAttribute = className ? ` class="${escapeHtml(className)}"` : "";
  return `<a${classAttribute} href="${escapeHtml(link.href)}"${target}>${escapeHtml(link.label)}</a>`;
}

function renderContactLinks({ profiles, privacyLink, ariaLabel, profilesAriaLabel }) {
  return `<nav class="contact-links" aria-label="${escapeHtml(ariaLabel)}">
              <div class="contact-profile-links" role="group" aria-label="${escapeHtml(profilesAriaLabel)}">
                ${profiles.map((profile) => renderContactLink(profile)).join("")}
              </div>
              ${renderContactLink(privacyLink, { className: "contact-privacy-link" })}
            </nav>`;
}
```

Replace the Contact call site with:

```js
${renderContactLinks({
  profiles: site.site.identityProfiles,
  privacyLink: { label: site.privacy[lang].privacyLinkLabel, href: `/${lang}/privacy/` },
  ariaLabel: copy.contactLinksAria,
  profilesAriaLabel: copy.identityProfilesAria,
})}
```

- [ ] **Step 8: Generate precise Person `sameAs`**

Replace the current mixed `sameAs` construction in `renderPersonJsonLd` with:

```js
function renderPersonJsonLd(site) {
  const en = site.site.en;
  const sameAs = Array.from(
    new Set(site.site.identityProfiles.map((profile) => profile.href)),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hsin-Hsin Yuan",
    alternateName: "袁欣欣",
    url: SITE_ORIGIN,
    jobTitle: ["Documentary Director", "Writer", "Producer", "Cross-Cultural Storyteller"],
    description: en.metaDescription,
    sameAs,
  };
}
```

- [ ] **Step 9: Run focused tests and verify GREEN for data and rendering**

Run:

```bash
node --test --test-name-pattern="site copy requires canonical identity profiles" tests/portfolio-contract.test.mjs
node --test --test-name-pattern="site data owns|bilingual Contact|Person sameAs" tests/person-entity-links.test.mjs
```

Expected: both commands PASS.

- [ ] **Step 10: Update the legacy JSON-LD assertion to the new exact contract**

In `tests/build-site.test.mjs`, replace the old assertion that checks only for
GitHub at the beginning of `sameAs` with:

```js
assert.match(
  html,
  /"sameAs":\["https:\/\/www\.linkedin\.com\/in\/hsinhsinyuan","https:\/\/www\.instagram\.com\/yuan4608\/","https:\/\/github\.com\/projectmoonie-creator"\]/,
);
```

- [ ] **Step 11: Run the full test suite before committing the pipeline**

Run:

```bash
npm test
```

Expected: PASS with no warnings.

- [ ] **Step 12: Commit the canonical entity pipeline**

```bash
git add data/site.json scripts/build-site.mjs scripts/lib/portfolio-contract.mjs tests/build-site.test.mjs tests/person-entity-links.test.mjs tests/portfolio-contract.test.mjs
git commit -m "feat: add canonical person entity links"
```

Expected: one commit containing only the canonical-data, generator, and test changes; no CSS or generated `dist/` files.

---

### Task 2: Clean Contact utility-row layout

**Files:**
- Modify: `src/styles.css:1289-1305`
- Test: `tests/person-entity-links.test.mjs`

**Interfaces:**
- Consumes: `<nav class="contact-links">`, `<div class="contact-profile-links">`, and `<a class="contact-privacy-link">` produced by Task 1.
- Produces: one text-only flex row whose profile cluster wraps internally and whose Privacy link uses `margin-inline-start: auto`.

- [ ] **Step 1: Load `frontend-design` and freeze the existing visual choices**

Confirm that implementation reuses the current `var(--line)`, `var(--muted)`, uppercase 0.9rem/800 link typography, 44rem maximum width, and 0.8rem × 1.2rem spacing. Record no new color, icon, typeface, motion, shadow, or section heading.

- [ ] **Step 2: Add the failing CSS contract test**

Add this import to `tests/person-entity-links.test.mjs`:

```js
import { readFileSync } from "node:fs";
```

Append this test:

```js
test("Contact profile utility CSS keeps the cluster together and Privacy at the far edge", () => {
  const css = readFileSync(join(root, "src/styles.css"), "utf8");
  assert.match(css, /\.contact-links\s*{[\s\S]*?align-items:\s*center;[\s\S]*?flex-wrap:\s*wrap;/);
  assert.match(css, /\.contact-profile-links\s*{[\s\S]*?display:\s*flex;[\s\S]*?flex-wrap:\s*wrap;/);
  assert.match(css, /\.contact-privacy-link\s*{[\s\S]*?margin-inline-start:\s*auto;/);
});
```

- [ ] **Step 3: Run the CSS contract test and verify RED**

Run:

```bash
node --test --test-name-pattern="Contact profile utility CSS" tests/person-entity-links.test.mjs
```

Expected: FAIL because `.contact-profile-links` and `.contact-privacy-link` do not exist and `.contact-links` lacks `align-items: center`.

- [ ] **Step 4: Apply the minimal layout CSS**

Replace the existing `.contact-links` block and add the two child rules before `.contact-links a`:

```css
.contact-links {
  align-items: center;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.2rem;
  margin-top: 2rem;
  max-width: 44rem;
  padding-top: 1rem;
}

.contact-profile-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.2rem;
}

.contact-privacy-link {
  margin-inline-start: auto;
}
```

Keep the existing `.contact-links a` typography declaration unchanged.

- [ ] **Step 5: Run the focused CSS and rendering tests and verify GREEN**

Run:

```bash
node --test tests/person-entity-links.test.mjs
```

Expected: PASS for canonical data, bilingual HTML, exact JSON-LD, and CSS layout contracts.

- [ ] **Step 6: Build and inspect generated Contact markup**

Run:

```bash
npm run build
rg -n 'contact-links|contact-profile-links|contact-privacy-link|linkedin.com/in/hsinhsinyuan|instagram.com/yuan4608|github.com/projectmoonie-creator' dist/en/index.html dist/zh/index.html
```

Expected: both generated pages contain one semantic Contact nav, three external profiles, and one localized Privacy link. No generated page contains locale-level `contactLinks` data or any platform icon.

- [ ] **Step 7: Commit the visual layout**

```bash
git add src/styles.css
git commit -m "style: centralize portfolio identity links"
```

Expected: one CSS-only commit.

---

### Task 3: Deterministic and browser verification

**Files:**
- Verify only: `data/site.json`, `scripts/build-site.mjs`, `scripts/lib/portfolio-contract.mjs`, `src/styles.css`, `tests/build-site.test.mjs`, `tests/person-entity-links.test.mjs`, `tests/portfolio-contract.test.mjs`, generated `dist/`.

**Interfaces:**
- Consumes: Task 1 canonical entity pipeline and Task 2 layout CSS.
- Produces: local PASS evidence proving exact data, accessibility, rendering, responsive behavior, and unchanged excluded surfaces.

- [ ] **Step 1: Run all deterministic gates**

```bash
npm test
npm run build
npm run audit:design-contract
npm run figma:export
npm run featured-reels:check
npm audit --omit=dev
node --test tests/privacy-agent-discovery.test.mjs
git diff --check d9a17f0..HEAD
```

Expected: every command exits 0; no dependency vulnerability, design-contract drift, media drift, or whitespace error is introduced.

- [ ] **Step 2: Verify exact generated identity and exclusion contracts**

```bash
node --input-type=module -e 'import {readFileSync} from "node:fs"; for (const lang of ["en","zh"]) { const html=readFileSync(`dist/${lang}/index.html`,"utf8"); const json=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]); console.log(lang, JSON.stringify(json.sameAs)); }'
rg -n 'youtube.com/@hsin54|vimeo.com/user4059915|platform-icon|contactLinks' dist/en/index.html dist/zh/index.html
```

Expected: both JSON-LD arrays equal the three confirmed profile URLs in order. The exclusion scan returns no matches.

- [ ] **Step 3: Inspect the implementation diff and protected boundaries**

```bash
git diff --stat d9a17f0..HEAD
git diff --name-status d9a17f0..HEAD
git status --short
```

Expected: tracked implementation changes are limited to the files named in Tasks 1–2. Existing untracked iCloud conflict copies remain untouched and untracked.

- [ ] **Step 4: Load `webapp-testing`, serve the exact fresh build, and verify preview identity**

Preflight port 4197:

```bash
lsof -nP -iTCP:4197 -sTCP:LISTEN
```

Expected: no output. Start the server from this exact worktree:

```bash
python3 -m http.server 4197 -d dist
```

Before screenshots, verify `http://127.0.0.1:4197/en/` contains `contact-profile-links` and the exact LinkedIn URL so the browser is not attached to a stale build.

- [ ] **Step 5: Run the matched browser matrix without submitting Contact**

Inspect `/en/` and `/zh/` at 1440 × 900, 390 × 844, and 360 × 800. For each page verify:

- LinkedIn, Instagram, and GitHub are one compact text cluster below the form;
- Privacy is at the far edge on desktop and wraps cleanly when necessary on mobile;
- no clipping, overlap, horizontal overflow, icon, new heading, or unexpected color appears;
- keyboard Tab reaches all four links with visible focus in reading order;
- external links expose `_blank` and `noreferrer`; Privacy remains same-tab;
- `document.documentElement.scrollWidth === document.documentElement.clientWidth`;
- reduced-motion and JavaScript-disabled render the same static links;
- console, page, and same-origin request errors remain zero;
- no Contact form submission or external profile navigation is performed.

Expected: all six language × viewport cases plus the matched reduced-motion and no-JavaScript cases PASS.

- [ ] **Step 6: Stop the local server and confirm no runtime process remains**

Terminate only the exact server session started in Step 4, then run:

```bash
lsof -nP -iTCP:4197 -sTCP:LISTEN
```

Expected: no output.

---

### Task 4: Static Vercel Preview and producer handoff

**Files:**
- Deploy only: fresh local `dist/` directory.
- Do not commit: Preview URL, Shareable Link, access token, Vercel response payload, or temporary checksum files.

**Interfaces:**
- Consumes: Task 3 green build and browser evidence.
- Produces: one Ready Preview deployment containing only `dist/`, plus one replacement Shareable Link delivered outside Git.

- [ ] **Step 1: Load `vercel-deploy` and inspect the exact static package**

```bash
command -v vercel
rg --files dist | sort > /private/tmp/person-entity-links-dist-paths.txt
wc -l /private/tmp/person-entity-links-dist-paths.txt
du -sk dist
```

Expected: Vercel CLI path is present; the file list contains only generated public site artifacts and no source, test, review, credential, or protected file.

- [ ] **Step 2: Create one Preview deployment from `dist/` only**

```bash
vercel deploy dist -y
```

Expected: command returns a Preview deployment URL; it is not a Production deployment and receives no custom-domain alias. Per `vercel-deploy`, do not curl or fetch the direct deployment URL.

- [ ] **Step 3: Confirm deployment identity read-only**

Use the authenticated Vercel project view or official API to confirm the returned deployment is `READY`, target `preview`, contains no functions, and was sourced from the local static `dist/` package. Do not mutate Production, aliases, domains, environment variables, or Contact configuration.

- [ ] **Step 4: Replace the Hobby account's sole Shareable Link for this exact Preview**

In the authenticated Vercel deployment view, choose the exact new Preview, set access to `Anyone with the link can view and comment`, and accept the disclosed one-link replacement. Confirm Vercel reports that the previous sole Shareable Link was revoked and the new link targets this exact deployment. Keep the access-bearing URL outside Git and do not send it to PageSpeed, Search Console, or any third party.

- [ ] **Step 5: Deliver the openable Shareable Link and stop at the Production boundary**

Report the Shareable Link to the producer, the exact Preview deployment ID, the local commit identities for Tasks 1–2, and the complete local gate verdict. Explicitly disclose that the previous sole Shareable Link was replaced. Stop before Git push, `main`, Production, custom-domain alias, Search Console, indexing requests, Contact/email submission, or destructive cleanup.
