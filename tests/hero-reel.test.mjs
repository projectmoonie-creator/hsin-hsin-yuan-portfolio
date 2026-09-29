import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { loadSiteData, loadWorks, renderHeroMedia, renderPage } from "../scripts/build-site.mjs";
import { probeMediaAsset } from "../scripts/lib/media-manifest.mjs";
import { normalizeHeroReel } from "../scripts/lib/portfolio-contract.mjs";

const root = process.cwd();
const site = loadSiteData(root);
const works = loadWorks(join(root, "content/works"));
const reel = site.site.heroMedia.reel;

test("Hero reel is an opt-in muted loop that never ships an eager video source", () => {
  const html = renderHeroMedia({ heroMedia: site.site.heroMedia, lang: "en" });
  const video = html.match(/<video class="hero-reel"[^>]*>/)?.[0];
  assert.ok(video, "hero reel video element is rendered");
  for (const attribute of ["muted", "loop", "playsinline", 'preload="none"', 'aria-hidden="true"', 'tabindex="-1"']) {
    assert.ok(video.includes(attribute), `hero reel keeps ${attribute}`);
  }
  assert.doesNotMatch(video, /\ssrc=/, "reel src is assigned only by the runtime after the Hero image loads");
  assert.match(video, /data-hero-reel-desktop="\/assets\/hero-reel\/hero-reel-1280\.mp4"/);
  assert.match(video, /data-hero-reel-mobile="\/assets\/hero-reel\/hero-reel-720\.mp4"/);
  assert.match(video, /data-hero-reel-mobile-media="\(max-width: 820px\)"/);
});

test("Hero film button opens a labelled dialog with a click-to-load sound film", () => {
  const en = renderHeroMedia({ heroMedia: site.site.heroMedia, lang: "en" });
  const zh = renderHeroMedia({ heroMedia: site.site.heroMedia, lang: "zh" });
  assert.match(en, /<button type="button" class="hero-film-button" data-hero-film-open aria-haspopup="dialog"><svg class="hero-film-icon"[^>]*aria-hidden="true"[\s\S]*?<\/svg><span>Play with sound<\/span><\/button>/);
  assert.match(zh, /<span>有聲播放<\/span>/);
  const dialog = en.match(/<dialog class="hero-film-dialog"[\s\S]*?<\/dialog>/)?.[0];
  assert.ok(dialog, "film dialog is rendered");
  assert.match(dialog, /aria-label="Portfolio film, 30 seconds"/);
  assert.match(dialog, /<video class="hero-film-video" controls playsinline preload="none" data-hero-film-src="\/assets\/hero-reel\/hsin-hsin-yuan-promo-30s\.mp4"/);
  assert.match(dialog, /<button type="button" class="hero-film-close" data-hero-film-close aria-label="Close">/);
});

test("Hero without a reel renders no video affordance", () => {
  const { reel: _unused, ...withoutReel } = site.site.heroMedia;
  const html = renderHeroMedia({ heroMedia: { ...withoutReel, contract: { ...site.site.heroMedia.contract, public: { ...site.site.heroMedia.contract.public, reel: undefined } } }, lang: "en" });
  assert.doesNotMatch(html, /hero-reel|hero-film/);
});

test("Hero reel contract rejects remote sources and mismatched mobile aspect", () => {
  const valid = JSON.parse(JSON.stringify(site.raw?.heroMedia?.reel || {
    mode: "after-load",
    desktop: { src: "/assets/hero-reel/a.mp4", width: 1280, height: 960 },
    mobile: { src: "/assets/hero-reel/b.mp4", width: 720, height: 540, media: "(max-width: 820px)" },
    film: { src: "/assets/hero-reel/c.mp4", width: 1280, height: 720, label: { en: "a", zh: "b" }, title: { en: "a", zh: "b" } },
    rightsStatus: "user-owned-work-excerpts",
  }));
  assert.doesNotThrow(() => normalizeHeroReel(valid));
  assert.throws(() => normalizeHeroReel({ ...valid, desktop: { ...valid.desktop, src: "https://example.com/a.mp4" } }), /local \/assets\/hero-reel\//);
  assert.throws(() => normalizeHeroReel({ ...valid, mobile: { ...valid.mobile, height: 720 } }), /matching-aspect/);
  assert.throws(() => normalizeHeroReel({ ...valid, mode: "autoplay" }), /mode must be one of/);
});

test("Hero reel files are silent H.264 loops and the film carries sound", () => {
  for (const [key, expectAudio] of [["desktop", 0], ["mobile", 0], ["film", 1]]) {
    const asset = reel[key];
    const filePath = join(root, "public", asset.src);
    assert.ok(existsSync(filePath), `${asset.src} exists`);
    const probe = probeMediaAsset(filePath);
    assert.equal(probe.video.codecName, "h264");
    assert.equal(probe.video.width, asset.width);
    assert.equal(probe.video.height, asset.height);
    assert.equal(probe.audioStreamCount, expectAudio, `${key} audio streams`);
    assert.equal(probe.faststart, true, `${key} is faststart`);
  }
  assert.ok(probeMediaAsset(join(root, "public", reel.desktop.src)).size < 4.5 * 1024 * 1024);
  assert.ok(probeMediaAsset(join(root, "public", reel.mobile.src)).size < 1.6 * 1024 * 1024);
});

test("Timecode HUD is decorative, bilingual-neutral, and labels every public section", () => {
  for (const lang of ["en", "zh"]) {
    const html = renderPage({ lang, site, works });
    assert.match(html, /<div class="timecode-hud" data-timecode-hud aria-hidden="true">/);
    assert.match(html, /<span class="timecode-hud-tc" data-timecode-value>00:00:00:00<\/span>/);
    assert.match(html, /<span class="timecode-hud-clip" data-timecode-clip><\/span>/);
    for (const label of ["HERO", "PLATFORMS", "WORKS", "ARCHIVE", "PRESS", "CONTACT"]) {
      assert.match(html, new RegExp(`data-tc-label="${label}"`), `${lang} ${label} marker`);
    }
  }
});

test("Timecode formatting maps page progress onto a 2'30\" 24fps sequence", async () => {
  const { formatTimecode, progressToFrames, activeClipLabel } = await import("../src/timeline-hud.js");
  assert.equal(formatTimecode(0), "00:00:00:00");
  assert.equal(formatTimecode(24 * 72 + 8), "00:01:12:08");
  assert.equal(formatTimecode(progressToFrames(1)), "00:02:30:00");
  assert.equal(formatTimecode(progressToFrames(-3)), "00:00:00:00");
  assert.equal(formatTimecode(progressToFrames(Number.NaN)), "00:00:00:00");
  const markers = [{ label: "HERO", top: 0 }, { label: "WORKS", top: 800 }, { label: "CONTACT", top: 2000 }];
  assert.equal(activeClipLabel(markers, 100), "HERO");
  assert.equal(activeClipLabel(markers, 900), "WORKS");
  assert.equal(activeClipLabel(markers, 5000), "CONTACT");
});

test("Hero reel stays off for reduced motion and constrained connections", async () => {
  const { heroReelAllowed } = await import("../src/hero-reel.js");
  assert.equal(heroReelAllowed({ reducedMotion: false, connection: undefined }), true);
  assert.equal(heroReelAllowed({ reducedMotion: true }), false);
  assert.equal(heroReelAllowed({ connection: { saveData: true } }), false);
  assert.equal(heroReelAllowed({ connection: { effectiveType: "2g" } }), false);
  assert.equal(heroReelAllowed({ connection: { effectiveType: "4g" } }), true);
});
