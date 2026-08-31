# Person Entity Links Design

Date: 2026-08-31
Status: producer-approved design; implementation pending written-spec review

## Goal

Strengthen the portfolio's public person-entity signals by exposing Hsin-Hsin
Yuan's confirmed LinkedIn, Instagram, and GitHub identities in one clean,
centralized Contact utility row and generating `Person.sameAs` from the same
canonical records. Preserve the approved editorial visual system and bilingual
homepage content.

## Authorization envelope

This bounded package covers the design specification and, after written-spec
review, local source/data/test/documentation edits, focused and full tests, a
fresh build, privacy and protected-file checks, matched desktop/mobile visual
QA, and the project's standing-authorized static Preview handoff.

It excludes YouTube, Vimeo, new biography copy, icons or downloaded platform
assets, Contact or email submission, Search Console changes, sitemap or indexing
requests, Git push, `main`, Production, aliases, domains, purchases, destructive
actions, protected private evidence, and the existing untracked iCloud conflict
copies. Production remains a separate producer decision after Preview evidence.

## Confirmed public identities

The producer confirmed this exact public set:

1. LinkedIn — `https://www.linkedin.com/in/hsinhsinyuan`
2. Instagram — `https://www.instagram.com/yuan4608/`
3. GitHub — `https://github.com/projectmoonie-creator`

These are public identity links. They are not proof of additional credits,
employment, metrics, or rights.

## Chosen presentation

Reuse the Contact section's existing top-border utility row. On desktop,
LinkedIn, Instagram, and GitHub form one compact left-aligned identity cluster;
the localized Privacy link remains in the same row but is pushed to the far
right. On mobile, the row may wrap naturally without truncation, horizontal
scroll, or icon-only controls.

Links remain text-only, muted, uppercase, and typographically consistent with
the current editorial system. No platform logos, colored brand treatments,
new section heading, animation, or additional homepage section is introduced.
Keyboard focus must remain visible and each external link must open in a new tab
with `rel="noreferrer"`. The same-language Privacy link remains an internal
same-tab navigation.

Rejected alternatives:

- A separate `Profiles` / `公開平台` subsection: semantically clear but adds
  unnecessary visual hierarchy and vertical weight to Contact.
- Platform icon buttons: recognizable but visually fragmented, asset-heavy,
  and inconsistent with the existing text-led language.

## Canonical data and rendering contract

Add one root-level `identityProfiles` array to `data/site.json`, separate from
the localized `en` and `zh` copy. Each record contains a stable `id`, public
`label`, and exact `href`. English and Chinese rendering consume the same
ordered array; the existing duplicated locale-level `contactLinks` records are
retired so profile identity cannot drift between languages.

The Contact renderer receives two explicit groups:

- external identity profiles, generated from `identityProfiles`;
- one localized internal Privacy link, generated from `data/privacy.json`.

The grouping is represented in markup and CSS rather than inferred from link
position. Existing external-link safety behavior remains centralized in the
renderer.

## Structured data contract

`renderPersonJsonLd` generates `sameAs` only from `identityProfiles`, preserving
the canonical order and removing duplicates. Project pages and press articles
remain visible evidence elsewhere on the portfolio but are not identity
profiles and therefore no longer populate `sameAs`.

The existing `Person` name, Chinese alternate name, canonical URL, job titles,
and description remain unchanged. This package does not add a Knowledge Panel
claim, Business Profile, `ProfilePage`, unverified account, or inferred social
handle.

## Accessibility and responsive behavior

- The identity cluster receives an accessible group label in both languages.
- Link text uses the public platform names, so icons and hidden fallback labels
  are unnecessary.
- Existing color tokens must retain readable contrast and visible focus.
- At 390 px and 360 px widths, all four links remain reachable without clipping
  or horizontal overflow.
- Reduced-motion and no-JavaScript output are identical because this feature is
  static HTML and CSS.

## Test-first implementation contract

Before production code changes, add the smallest failing tests proving:

1. `loadSiteData` exposes the exact ordered `identityProfiles` records;
2. both language pages render LinkedIn, Instagram, and GitHub once, with exact
   URLs and external-link attributes;
3. Privacy remains localized, internal, and semantically separate;
4. `Person.sameAs` equals the three confirmed identity URLs and excludes the
   current TaiwanPlus, Mirror Media, and Very Mulan evidence URLs;
5. the retired locale-level `contactLinks` records cannot silently reappear.

After the focused RED/GREEN cycle, run the full suite and fresh build. Verify
generated English and Chinese HTML, structured data parsing, privacy scans,
protected-file state, `git diff --check`, and matched desktop/mobile browser
screenshots. Confirm no changes to homepage copy, media, Contact behavior,
Privacy content, sitemap, robots, `llms.txt`, routes, or deployment manifest.

## Rollback and completion

Rollback is the bounded canonical-data, generator, CSS, test, and package-doc
diff. No migration or external state is required. The implementation is locally
complete only when all deterministic and visual gates pass and the static
Preview is openable. Public completion requires a separately authorized
Production release followed by read-only canonical-page and structured-data
readback.
