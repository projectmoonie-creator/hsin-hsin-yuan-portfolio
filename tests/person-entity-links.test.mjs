import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { loadSiteData, loadWorks, renderPage } from "../scripts/build-site.mjs";

const root = process.cwd();
const expectedProfiles = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hsinhsinyuan",
    logo: {
      src: "/assets/logos/identity-linkedin-mono.svg",
      dimensions: { width: 48, height: 48 },
      opticalSize: "identity",
      opticalToken: { height: 52, maxWidth: 64 },
    },
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/yuan4608/",
    logo: {
      src: "/assets/logos/identity-instagram-mono.svg",
      dimensions: { width: 24, height: 24 },
      opticalSize: "identity",
      opticalToken: { height: 52, maxWidth: 64 },
    },
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/projectmoonie-creator",
    logo: {
      src: "/assets/logos/identity-github-mono.svg",
      dimensions: { width: 98, height: 96 },
      opticalSize: "identity",
      opticalToken: { height: 52, maxWidth: 64 },
    },
  },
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
    ["zh", "公開平台與隱私權", "公開平台", "隱私權"],
  ]) {
    const { html } = render(lang);
    const nav = contactNav(html);
    assert.match(nav, new RegExp(`aria-label="${navLabel}"`));
    assert.match(nav, new RegExp(`<div class="contact-profile-links" role="group" aria-label="${profilesLabel}">`));

    for (const profile of expectedProfiles) {
      const escaped = profile.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(
        nav,
        new RegExp(
          `<a class="contact-profile-link" data-profile-id="${profile.id}"[^>]*href="${escaped}"[^>]*aria-label="${profile.label}"[^>]*>\\s*<img class="contact-profile-logo"[^>]*src="${profile.logo.src}"[^>]*alt="" aria-hidden="true"`,
        ),
      );
      assert.doesNotMatch(nav, new RegExp(`>${profile.label}<\\/a>`));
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

test("Contact profile utility CSS keeps the cluster together and Privacy at the far edge", () => {
  const css = readFileSync(join(root, "src/styles.css"), "utf8");
  assert.match(css, /\.contact-links\s*{[\s\S]*?align-items:\s*center;[\s\S]*?flex-wrap:\s*wrap;/);
  assert.match(css, /\.contact-profile-links\s*{[\s\S]*?display:\s*flex;[\s\S]*?flex-wrap:\s*wrap;/);
  assert.match(css, /\.contact-privacy-link\s*{[\s\S]*?margin-inline-start:\s*auto;/);
  assert.match(css, /\.contact-profile-link\s*{[\s\S]*?min-height:\s*var\(--contact-profile-logo-size\);/);
  assert.match(css, /\.contact-profile-logo\s*{[\s\S]*?height:\s*var\(--contact-profile-logo-height\);/);
});
