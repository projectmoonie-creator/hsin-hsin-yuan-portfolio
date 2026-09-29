import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  normalizeArchiveItem,
  normalizeCollaborations,
  normalizeFeaturedWork,
  normalizeGlobalPressItem,
  normalizeHeroMedia,
  normalizeIdentityProfiles,
  validateSiteCopy,
} from "./lib/portfolio-contract.mjs";
import { verifyHeroDerivativeManifest } from "./lib/hero-image-delivery.mjs";
import {
  deriveFeaturedReelMobileSource,
  verifyFeaturedReelDerivativeManifest,
} from "./lib/featured-reel-delivery.mjs";
import { loadMediaManifest } from "./lib/media-manifest.mjs";
import { prepareIdentityProfileLogos } from "./prepare-identity-profile-logos.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const MEDIA_MANIFEST = loadMediaManifest(root);

const SITE_ORIGIN = (process.env.SITE_ORIGIN || "https://hsinhsinyuan.com").replace(/\/+$/, "");
const ASSET_VERSION = createHash("sha256")
  .update(readFileSync(join(root, "src/styles.css")))
  .update(readFileSync(join(root, "src/main.js")))
  .update(readFileSync(join(root, "src/archive-reel-selection.js")))
  .update(readFileSync(join(root, "src/hero-reel.js")))
  .update(readFileSync(join(root, "src/timeline-hud.js")))
  .update(readFileSync(join(root, "src/site-motion.js")))
  .digest("hex")
  .slice(0, 12);

export function parseFrontmatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error("Markdown file is missing JSON frontmatter");
  }

  return {
    data: JSON.parse(match[1]),
    body: match[2],
  };
}

export function loadWorks(dir) {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const source = readFileSync(join(dir, file), "utf8");
      const parsed = parseFrontmatter(source);
      return {
        ...parsed.data,
        body: parsed.body.trim(),
      };
    })
    .filter((work) => work.featured)
    .map(normalizeFeaturedWork)
    .sort((a, b) => a.order - b.order);
}

export function loadMarkdownCollection(dir) {
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const source = readFileSync(join(dir, file), "utf8");
      const parsed = parseFrontmatter(source);
      return {
        ...parsed.data,
        body: parsed.body.trim(),
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function loadSiteData(baseDir = root) {
  const site = JSON.parse(readFileSync(join(baseDir, "data/site.json"), "utf8"));
  const privacy = JSON.parse(readFileSync(join(baseDir, "data/privacy.json"), "utf8"));
  validateSiteCopy(site);
  site.identityProfiles = normalizeIdentityProfiles(site.identityProfiles);
  site.heroMedia = normalizeHeroMedia(site.heroMedia);
  return {
    site,
    privacy,
    collaborations: normalizeCollaborations(
      JSON.parse(readFileSync(join(baseDir, "data/collaborations.json"), "utf8")),
    ),
    archive: loadMarkdownCollection(join(baseDir, "content/archive"))
      .map(normalizeArchiveItem),
    press: JSON.parse(readFileSync(join(baseDir, "data/press.json"), "utf8"))
      .map(normalizeGlobalPressItem)
      .sort((a, b) => a.order - b.order),
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeJsonForHtml(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function escapeCssUrl(value) {
  return String(value ?? "")
    .replaceAll("\\", "\\\\")
    .replaceAll("'", "\\'")
    .replaceAll("\n", "\\A ")
    .replaceAll("\r", "\\A ");
}

function cssUrl(value) {
  return `url(&quot;${escapeHtml(escapeCssUrl(value))}&quot;)`;
}

function focalPercent(value) {
  return `${Number((value * 100).toFixed(4))}%`;
}

const HERO_FRAME_ASPECTS = Object.freeze({
  wide: 5 / 4.2,
  stacked: 16 / 10.4,
  mobile: 1 / 0.94,
});

function transformNumber(value) {
  return Number(value.toFixed(6));
}

function heroMotionTransforms({ focal, frameAspect, sourceAspect, startScale, endScale }) {
  const endFocal = { x: focal.x + 0.04, y: focal.y - 0.04 };
  const endScaleRatio = endScale / startScale;
  const widthRatio = frameAspect / (sourceAspect * startScale);
  const heightRatio = 1 / startScale;
  const endTranslateX = ((endFocal.x - focal.x) * widthRatio) - (endFocal.x * endScaleRatio);
  const endTranslateY = ((endFocal.y - focal.y) * heightRatio) - (endFocal.y * endScaleRatio);
  return {
    start: `translate3d(${focalPercent(-focal.x)}, ${focalPercent(-focal.y)}, 0) scale(1)`,
    end: `translate3d(${focalPercent(endTranslateX)}, ${focalPercent(endTranslateY)}, 0) scale(${transformNumber(endScaleRatio)})`,
  };
}

function renderHeroPreloads(heroMedia) {
  return Object.values(heroMedia.delivery.profiles).map(({ preload }) =>
    `<link rel="preload" as="image" type="${escapeHtml(preload.type)}" href="${escapeHtml(preload.href)}" imagesrcset="${escapeHtml(preload.srcset)}" imagesizes="${escapeHtml(preload.sizes)}" media="${escapeHtml(preload.media)}" fetchpriority="${escapeHtml(preload.fetchPriority)}">`,
  ).join("\n    ");
}

function renderStudioCueBootstrap() {
  return `<script data-studio-cue-bootstrap>(() => {
      const root = document.documentElement;
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const key = "portfolio:studio-cue:v1";
        if (window.sessionStorage.getItem(key) === "played") return;
        window.sessionStorage.setItem(key, "played");
        root.classList.add("studio-cue");
      } catch {
        root.classList.remove("studio-cue");
      }
    })();</script>`;
}

export function renderHeroMedia({ heroMedia, lang }) {
  const media = heroMedia.contract.public;
  const focal = media.focalPoint;
  const sourceAspect = media.dimensions.width / media.dimensions.height;
  const transforms = Object.fromEntries(
    Object.entries(focal).map(([layout, point]) => [layout, heroMotionTransforms({
      focal: point,
      frameAspect: HERO_FRAME_ASPECTS[layout],
      sourceAspect,
      startScale: media.motionProfile.startScale,
      endScale: media.motionProfile.endScale,
    })]),
  );
  const style = [
    `--hero-wide-x: ${focalPercent(focal.wide.x)}`,
    `--hero-wide-y: ${focalPercent(focal.wide.y)}`,
    `--hero-stacked-x: ${focalPercent(focal.stacked.x)}`,
    `--hero-stacked-y: ${focalPercent(focal.stacked.y)}`,
    `--hero-mobile-x: ${focalPercent(focal.mobile.x)}`,
    `--hero-mobile-y: ${focalPercent(focal.mobile.y)}`,
    `--hero-motion-start-scale: ${focalPercent(media.motionProfile.startScale)}`,
    `--hero-motion-end-scale: ${focalPercent(media.motionProfile.endScale)}`,
    `--hero-wide-start-transform: ${transforms.wide.start}`,
    `--hero-wide-end-transform: ${transforms.wide.end}`,
    `--hero-stacked-start-transform: ${transforms.stacked.start}`,
    `--hero-stacked-end-transform: ${transforms.stacked.end}`,
    `--hero-mobile-start-transform: ${transforms.mobile.start}`,
    `--hero-mobile-end-transform: ${transforms.mobile.end}`,
  ].join("; ");

  const sources = Object.values(media.delivery.profiles).flatMap((profile) =>
    Object.values(profile.sources).map((source) =>
      `<source type="${escapeHtml(source.type)}" media="${escapeHtml(profile.media)}" srcset="${escapeHtml(source.srcset)}" sizes="${escapeHtml(profile.sizes)}">`,
    )
  ).join("");

  const reel = media.reel;
  const reelMarkup = reel
    ? `<video class="hero-reel" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-hero-reel-mode="${escapeHtml(reel.mode)}" data-hero-reel-desktop="${escapeHtml(reel.desktop.src)}" data-hero-reel-mobile="${escapeHtml(reel.mobile.src)}" data-hero-reel-mobile-media="${escapeHtml(reel.mobile.media)}" width="${reel.desktop.width}" height="${reel.desktop.height}"></video>`
    : "";
  const filmButton = reel
    ? `<button type="button" class="hero-film-button" data-hero-film-open aria-haspopup="dialog"><svg class="hero-film-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg><span>${escapeHtml(reel.film.label[lang])}</span></button>`
    : "";
  const filmDialog = reel
    ? `<dialog class="hero-film-dialog" aria-label="${escapeHtml(reel.film.title[lang])}"><div class="hero-film-frame"><video class="hero-film-video" controls playsinline preload="none" data-hero-film-src="${escapeHtml(reel.film.src)}" width="${reel.film.width}" height="${reel.film.height}"></video><button type="button" class="hero-film-close" data-hero-film-close aria-label="${lang === "zh" ? "關閉" : "Close"}"><span aria-hidden="true">×</span></button></div></dialog>`
    : "";

  return `<div class="hero-media hero-media--${escapeHtml(media.motion)}" data-hero-media-id="${escapeHtml(media.id)}" data-hero-width="${media.dimensions.width}" data-hero-height="${media.dimensions.height}" data-hero-motion="${escapeHtml(media.motion)}" style="${style}"><picture class="hero-media-picture">${sources}<img class="hero-media-image" src="${escapeHtml(media.src)}" width="${media.dimensions.width}" height="${media.dimensions.height}" alt="${escapeHtml(media.alt[lang])}" loading="eager" decoding="sync" fetchpriority="high"></picture>${reelMarkup}${filmButton}</div>${filmDialog}`;
}

function otherLang(lang) {
  return lang === "en" ? "zh" : "en";
}

function localize(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[lang] ?? value.en ?? "";
  }
  return value ?? "";
}

function cleanHtml(html) {
  return html.replace(/[ \t]+$/gm, "");
}

function renderTags(tags = []) {
  return tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
}

function renderPills(items = []) {
  return items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("");
}

function hasRenderableText(value) {
  return typeof value === "string" && Boolean(value.trim());
}

function renderOptionalText(tag, className, value) {
  if (!hasRenderableText(value)) return "";
  return `<${tag} class="${className}">${escapeHtml(value)}</${tag}>`;
}

function renderAvailabilityPills(items = []) {
  return items
    .filter(hasRenderableText)
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");
}

function renderMetrics(metrics = [], lang, context = "") {
  if (!metrics.length) return "";

  return `
    ${context ? `<p class="mini-metrics-context">${escapeHtml(context)}</p>` : ""}
    <div class="mini-metrics">
      ${metrics
        .map(
          (metric) => `
            <div class="mini-metric">
              <strong>${escapeHtml(metric.value)}</strong>
              <span>${escapeHtml(localize(metric.label, lang))}</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderPress(items = [], lang) {
  if (!items.length) return "";

  const label = lang === "en" ? "Press & Interviews" : "媒體報導與訪談";

  return `
    <div class="press-preview" role="group" aria-label="${escapeHtml(label)}">
      <div class="press-preview-grid">
        ${items
          .map((item) => {
            const image = item.image
              ? `<span class="press-preview-image"><img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async" onerror="this.parentElement.remove()"></span>`
              : "";
            const title = localize(item.title, lang);
            const titleElement = hasRenderableText(title)
              ? `<strong>${escapeHtml(title)}</strong>`
              : "";
            const body = `
              ${image}
              <span class="press-preview-copy">
                <span class="press-preview-type">${escapeHtml(localize(item.type, lang))}</span>
                ${titleElement}
                <span>${escapeHtml(localize(item.source, lang))}</span>
              </span>
            `;
            const auditAttrs = [
              item.metadataCheckedAt ? ` data-metadata-checked-at="${escapeHtml(item.metadataCheckedAt)}"` : "",
              item.titleSource ? ` data-title-source="${escapeHtml(item.titleSource)}"` : "",
              item.imageSource ? ` data-image-source="${escapeHtml(item.imageSource)}"` : "",
            ].join("");

            if (item.url) {
              return `<a class="press-preview-card" href="${escapeHtml(item.canonicalUrl || item.url)}" target="_blank" rel="noreferrer"${auditAttrs}>${body}</a>`;
            }

            return `<div class="press-preview-card press-preview-card-muted"${auditAttrs}>${body}</div>`;
          })
          .join("")}
      </div>
    </div>
  `;
}

function mediaFrameContainer({ work, lang, className, style = "", content }) {
  const mediaWatchUrl = work.mediaWatchUrl || work.watchUrl;
  const styleAttr = style ? ` style="${style}"` : "";

  if (!mediaWatchUrl) {
    return `<div class="${className}"${styleAttr}>${content}</div>`;
  }

  const title = localize(work.title, lang);
  const playLabel = lang === "en" ? `Play video: ${title}` : `播放影片：${title}`;

  return `
    <a class="${className} media-frame-link" href="${escapeHtml(mediaWatchUrl)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(playLabel)}"${styleAttr}>
      ${content}
      <span class="work-media-play" aria-hidden="true"><span></span></span>
    </a>
  `;
}

function renderFeaturedReel(work) {
  const hasApprovedFeaturedReel =
    work.featuredReelMode === "after-hold" &&
    work.featuredReelUrl &&
    work.featuredReelPoster;

  if (!hasApprovedFeaturedReel) return "";
  const mobileSource = deriveFeaturedReelMobileSource({
    manifest: MEDIA_MANIFEST,
    sourcePublicPath: work.featuredReelUrl,
  });
  const mobileMedia = MEDIA_MANIFEST.featuredReelDelivery.media;

  return `
    <video
      class="featured-reel-video"
      data-featured-reel-video
      data-featured-reel-mode="after-hold"
      muted
      loop
      playsinline
      webkit-playsinline
      preload="none"
      poster="${escapeHtml(work.featuredReelPoster)}"
      aria-hidden="true"
      tabindex="-1"
    >
      <source src="${escapeHtml(mobileSource)}" type="video/mp4" media="${escapeHtml(mobileMedia)}">
      <source src="${escapeHtml(work.featuredReelUrl)}" type="video/mp4">
    </video>
  `;
}

function mediaFrame(work, lang, copy) {
  const mediaLabel = work.hideMediaLabel
    ? ""
    : Array.isArray(work.mediaTitleLines) && work.mediaTitleLines.length
      ? `<div class="media-label media-label-lines">${work.mediaTitleLines
          .map((line) => `<span>${escapeHtml(line)}</span>`)
          .join("")}</div>`
      : `<div class="media-label">${escapeHtml(work.title.en)}</div>`;
  const mediaClasses = ["media-frame"];
  if (work.featuredMediaAspect === "16:9") {
    mediaClasses.push("media-frame-wide");
  }
  if (work.presentation?.desktopMediaVariant === "fill-poster-16x9-reel") {
    mediaClasses.push("media-frame-reel-switch");
  }
  if (work.hideMediaLabel) {
    mediaClasses.push("media-frame-unlabeled");
  }

  if (work.status === "available" && work.videoEmbedUrl) {
    return `
      <div class="${mediaClasses.join(" ")}">
        <iframe src="${escapeHtml(work.videoEmbedUrl)}" title="${escapeHtml(work.title.en)}" allowfullscreen loading="lazy"></iframe>
      </div>
    `;
  }

  if (work.posterImage) {
    const posterFit = work.posterFit === "contain" ? "contain" : "cover";
    const posterGradient = work.hideMediaLabel
      ? "linear-gradient(180deg, rgba(9,9,10,.04), rgba(9,9,10,.26))"
      : "linear-gradient(135deg, rgba(9,9,10,.2), rgba(9,9,10,.78))";

    return mediaFrameContainer({
      work,
      lang,
      className: mediaClasses.join(" "),
      style: `background-image: ${posterGradient}, ${cssUrl(work.posterImage)}; background-size: cover, ${posterFit}; background-position: center, center; background-repeat: no-repeat; background-color: #0b0b0c;`,
      content: `${renderFeaturedReel(work)}${mediaLabel}`,
    });
  }

  const label = work.status === "coming-soon" ? copy.comingLabel : work.title.en;
  return mediaFrameContainer({
    work,
    lang,
    className: [...mediaClasses, `media-${escapeHtml(work.accent || "default")}`].join(" "),
    content: Array.isArray(work.mediaTitleLines) && work.mediaTitleLines.length
      ? mediaLabel
      : `<div class="media-label">${escapeHtml(label)}</div>`,
  });
}

function noWatchStatusLabel(work, lang, copy) {
  const label = localize(work.statusLabel, lang);
  if (label) return label;
  if (work.status === "coming-soon") return copy.comingLabel;
  return "";
}

function renderWork(work, lang, copy) {
  const title = work.title[lang];
  const tagline = work.tagline[lang];
  const description = work.description[lang];
  const role = work.role[lang];
  const platform = localize(work.platform, lang);
  const statusLabel = noWatchStatusLabel(work, lang, copy);
  const watchLabel = localize(work.watchLabel, lang) || (lang === "en" ? "Watch the full series" : "觀看完整系列");
  const watchAction = work.showWatchCta && work.watchUrl
    ? `<a class="button-link" href="${escapeHtml(work.watchUrl)}" target="_blank" rel="noreferrer">${escapeHtml(watchLabel)}</a>`
    : "";
  const statusAction = statusLabel
    ? `<span class="status-badge">${escapeHtml(statusLabel)}</span>`
    : "";
  const action = watchAction || statusAction
    ? `<div class="work-actions">${statusAction}${watchAction}</div>`
    : "";
  const panelClass = work.featuredMediaAspect === "16:9"
    ? "work-panel work-panel-wide-media"
    : "work-panel";

  return `
    <article class="${panelClass}" id="${escapeHtml(work.slug)}">
      ${mediaFrame(work, lang, copy)}
      <div class="work-copy">
        <div class="work-meta">${escapeHtml(work.year)} / ${escapeHtml(role)} / ${escapeHtml(platform)}</div>
        <h3>${escapeHtml(title)}</h3>
        ${renderOptionalText("p", "work-tagline", tagline)}
        <p class="work-description">${escapeHtml(description)}</p>
        ${renderTags(work.tags)}
        ${renderMetrics(work.metrics, lang, localize(work.metricsContext, lang))}
        ${renderPress(work.press, lang)}
        ${action}
      </div>
    </article>
  `;
}

function renderWatchLoopItem(work, lang, copy) {
  const title = localize(work.title, lang);
  const role = localize(work.role, lang);
  const tagline = localize(work.tagline, lang);
  const platform = localize(work.platform, lang);
  const poster = work.posterImage;
  const image = poster
    ? `style="background-image: ${cssUrl(poster)}"`
    : "";
  const cardClass = poster
    ? "watch-loop-card"
    : "watch-loop-card watch-loop-card-plain";

  return `
    <a class="${cardClass}" href="#${escapeHtml(work.slug)}" ${image}>
      <span class="watch-loop-scrim" aria-hidden="true"></span>
      <span class="watch-loop-meta">${escapeHtml(platform)} / ${escapeHtml(work.year)}</span>
      <strong>${escapeHtml(title)}</strong>
      <span class="watch-loop-role">${escapeHtml(role)}</span>
      ${renderOptionalText("span", "watch-loop-tagline", tagline)}
    </a>
  `;
}

function renderWatchLoop(works, lang, copy) {
  const watchableWorks = works.filter(
    (work) => work.posterImage || work.watchUrl || work.status === "external-only",
  );
  if (!watchableWorks.length) return "";

  return `
    <section class="section watch-loop-section watch-loop" data-tc-label="REELS" data-watch-loop data-speed="34" aria-label="${escapeHtml(copy.watchShelfAria)}">
      <div class="watch-loop-frame">
        <div class="watch-loop-viewport">
          <div class="watch-loop-track" data-watch-loop-track>
            <div class="watch-loop-sequence" data-watch-loop-sequence>
              ${watchableWorks.map((work) => renderWatchLoopItem(work, lang, copy)).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderArchiveCard(item, lang) {
  const title = localize(item.title, lang);
  const role = localize(item.role, lang);
  const watchLabel = localize(item.watchLabel, lang);
  const creditLabel = localize(item.creditLabel, lang);
  const hasWatch = Boolean(item.watchUrl && watchLabel);
  const hasCredit = Boolean(item.creditUrl && creditLabel);
  const hasPoster = Boolean(item.posterImage);
  const indexLabel = String(item.order).padStart(2, "0");
  const focalPoint = item.posterFocalPoint;
  const focalStyle = focalPoint
    ? ` style="object-position: ${Number((Number(focalPoint.x) * 100).toFixed(4))}% ${Number((Number(focalPoint.y) * 100).toFixed(4))}%"`
    : "";
  const hasApprovedCardReel =
    item.cardReelMode === "after-hold" &&
    item.cardReelUrl &&
    item.cardReelPoster;
  const imageClass = item.posterFit === "contain"
    ? "archive-card-image archive-card-image-contain"
    : "archive-card-image";
  const image = hasPoster
    ? `<img class="${imageClass}" src="${escapeHtml(item.posterImage)}" alt="${escapeHtml(localize(item.imageAlt, lang))}" loading="lazy" decoding="async" onerror="this.remove()"${focalStyle}>`
    : "";
  const reel = hasApprovedCardReel
    ? `<video class="archive-card-reel" data-archive-reel-video data-archive-reel-mode="after-hold" muted loop playsinline webkit-playsinline preload="none" poster="${escapeHtml(item.cardReelPoster)}" aria-hidden="true" tabindex="-1"${focalStyle}><source src="${escapeHtml(item.cardReelUrl)}" type="video/mp4"></video>`
    : "";
  const watchAction = hasWatch
    ? hasCredit
      ? `<a class="archive-card-action" href="${escapeHtml(item.watchUrl)}" target="_blank" rel="noreferrer">${escapeHtml(watchLabel)}</a>`
      : `<span class="archive-card-action">${escapeHtml(watchLabel)}</span>`
    : "";
  const creditAction = hasCredit
    ? `<a class="archive-card-action archive-card-action-secondary" href="${escapeHtml(item.creditUrl)}" target="_blank" rel="noreferrer">${escapeHtml(creditLabel)}</a>`
    : "";
  const actions = watchAction || creditAction
    ? hasCredit
      ? `<span class="archive-card-actions">${watchAction}${creditAction}</span>`
      : watchAction
    : "";
  const tag = hasCredit ? "article" : hasWatch ? "a" : "article";
  const linkAttrs = hasWatch && !hasCredit
    ? ` href="${escapeHtml(item.watchUrl)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(`${watchLabel}: ${title}`)}"`
    : "";
  const cardClass = hasCredit
    ? "archive-card archive-card-with-actions"
    : "archive-card";
  const mediaClass = hasPoster
    ? "archive-card-media"
    : "archive-card-media archive-card-media-placeholder";
  const mediaTag = hasCredit && hasWatch ? "a" : "span";
  const mediaLinkClass = hasCredit && hasWatch
    ? `${mediaClass} archive-card-media-link`
    : mediaClass;
  const mediaLinkAttrs = hasCredit && hasWatch
    ? ` href="${escapeHtml(item.watchUrl)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(`${watchLabel}: ${title}`)}"`
    : "";

  return `
    <${tag} class="${cardClass}"${linkAttrs}>
      <span class="archive-card-copy">
        <span class="work-meta">${escapeHtml(item.year)} / ${escapeHtml(role)}</span>
        <strong>${escapeHtml(title)}</strong>
        ${actions}
      </span>
      <${mediaTag} class="${mediaLinkClass}"${mediaLinkAttrs}>
        <span class="archive-card-index" aria-hidden="true">${indexLabel}</span>
        ${image}
        ${reel}
      </${mediaTag}>
    </${tag}>
  `;
}

function renderArchive(archive, lang) {
  return `
    <div class="archive-chronology">
      ${archive.map((item) => renderArchiveCard(item, lang)).join("")}
    </div>
  `;
}

function renderPressNotes(items = [], lang, copy) {
  if (!items.length) return "";

  const notes = items
    .map((item) => {
      const url = item.canonicalUrl || item.url;

      return `
        <a class="press-note-card" href="${escapeHtml(url)}" target="_blank" rel="noreferrer" data-metadata-checked-at="${escapeHtml(item.metadataCheckedAt)}" data-title-source="${escapeHtml(item.titleSource)}" data-image-source="${escapeHtml(item.imageSource)}" data-source-page-url="${escapeHtml(item.sourcePageUrl)}">
          <span class="press-note-part">${escapeHtml(localize(item.part, lang))}</span>
          <span class="press-note-main">
            <span class="press-note-kicker">${escapeHtml(item.year)}</span>
            <strong>${escapeHtml(localize(item.title, lang))}</strong>
            <span class="press-note-meta">${escapeHtml(localize(item.source, lang))}</span>
          </span>
        </a>
      `;
    })
    .join("");

  return `
    <section class="section press-notes-section" data-tc-label="PRESS">
      <div class="press-notes-layout">
        <div class="press-notes-intro">
          <h2 class="section-title">${escapeHtml(copy.pressNotesTitle)}</h2>
        </div>
        <div class="press-note-list">
          ${notes}
        </div>
      </div>
    </section>
  `;
}

function renderCollaborations(items = [], lang) {
  return items
    .map((item) => {
      const collaboration = item.contract.public;
      const name = localize(collaboration.name, lang);
      const label = localize(collaboration.label, lang) || name;
      const logo = collaboration.logo;
      const content = logo
        ? `<img class="partner-logo" src="${escapeHtml(logo.src)}" width="${logo.dimensions.width}" height="${logo.dimensions.height}" alt="" aria-hidden="true" loading="lazy">`
        : `<span class="partner-wordmark" aria-hidden="true">${escapeHtml(label)}</span>`;
      const tag = collaboration.url ? "a" : "div";
      const href = collaboration.url ? ` href="${escapeHtml(collaboration.url)}" target="_blank" rel="noreferrer"` : "";
      const role = collaboration.url ? "" : ' role="img"';
      const logoAttributes = logo
        ? ` data-logo-size="${logo.opticalSize}" style="--partner-logo-height: ${logo.opticalToken.height}px; --partner-logo-max-width: ${logo.opticalToken.maxWidth}px"`
        : " data-logo-size=\"fallback\"";

      return `
        <${tag} class="collab-item" data-collaboration-id="${escapeHtml(collaboration.id)}"${logoAttributes}${href}${role} aria-label="${escapeHtml(name)}">
          ${content}
        </${tag}>
      `;
    })
    .join("");
}

function renderContactLink(link, { className = "" } = {}) {
  const external = /^https?:\/\//.test(link.href);
  const target = external ? ' target="_blank" rel="noreferrer"' : "";
  const classAttribute = className ? ` class="${escapeHtml(className)}"` : "";
  return `<a${classAttribute} href="${escapeHtml(link.href)}"${target}>${escapeHtml(link.label)}</a>`;
}

function renderIdentityProfileLink(profile) {
  const logo = profile.logo;
  if (!logo) return renderContactLink(profile);
  return `<a class="contact-profile-link" data-profile-id="${escapeHtml(profile.id)}" href="${escapeHtml(profile.href)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(profile.label)}" data-logo-size="${escapeHtml(profile.opticalSize || logo.opticalSize)}" style="--contact-profile-logo-height: ${logo.opticalToken.height}px; --contact-profile-logo-max-width: ${logo.opticalToken.maxWidth}px"><img class="contact-profile-logo" src="${escapeHtml(logo.src)}" width="${logo.dimensions.width}" height="${logo.dimensions.height}" alt="" aria-hidden="true" loading="lazy"></a>`;
}

function renderContactLinks({ profiles, privacyLink, ariaLabel, profilesAriaLabel }) {
  return `<nav class="contact-links" aria-label="${escapeHtml(ariaLabel)}">
              <div class="contact-profile-links" role="group" aria-label="${escapeHtml(profilesAriaLabel)}">
                ${profiles.map(renderIdentityProfileLink).join("")}
              </div>
              ${renderContactLink(privacyLink, { className: "contact-privacy-link" })}
            </nav>`;
}

function renderContactHeading(copy) {
  const bridge = copy.contactTitleBridge
    ? `<span class="contact-title-bridge">${escapeHtml(copy.contactTitleBridge)} </span>`
    : "";

  return `<h2 class="contact-title"><span class="contact-title-line">${escapeHtml(copy.contactTitleLead)}</span><span class="contact-title-line">${bridge}<span class="contact-title-accent">${escapeHtml(copy.contactTitleAccent)}</span></span></h2>`;
}

function renderHeroRoleLine(role) {
  return escapeHtml(role).replaceAll("/", `<span class="role-slash">/</span>`);
}

function renderContactForm(copy) {
  const form = copy.contactForm;

  return `
    <form class="contact-form" action="/api/contact" method="post" data-contact-form>
      <input type="hidden" name="startedAt" value="" data-contact-started-at>
      <label class="contact-field contact-field-hidden" aria-hidden="true">
        <span>Website</span>
        <input name="website" tabindex="-1" autocomplete="off">
      </label>
      <label class="contact-field">
        <span>${escapeHtml(form.name)}</span>
        <input name="name" type="text" autocomplete="name" required>
      </label>
      <label class="contact-field">
        <span>${escapeHtml(form.email)}</span>
        <input name="email" type="email" autocomplete="email" required>
      </label>
      <label class="contact-field">
        <span>${escapeHtml(form.projectType)}</span>
        <input name="projectType" type="text" required>
      </label>
      <label class="contact-field">
        <span>${escapeHtml(form.link)}</span>
        <input name="link" type="url" inputmode="url">
      </label>
      <label class="contact-field contact-field-wide">
        <span>${escapeHtml(form.message)}</span>
        <textarea name="message" rows="6" required></textarea>
      </label>
      <button class="button-link contact-submit" type="submit">${escapeHtml(form.submit)}</button>
      <p class="contact-status" data-contact-status aria-live="polite" data-success="${escapeHtml(form.success)}" data-error="${escapeHtml(form.error)}"></p>
    </form>
  `;
}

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

function renderRobots() {
  return `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function renderSitemap(lastmod = new Date().toISOString().slice(0, 10)) {
  const entries = [
    { en: "/en/", zh: "/zh/", xDefault: "/en/" },
    { en: "/en/privacy/", zh: "/zh/privacy/", xDefault: "/en/privacy/" },
  ];
  const urls = entries.flatMap((entry) => [
    { loc: entry.en, ...entry },
    { loc: entry.zh, ...entry },
  ]).map((entry) => `  <url>
    <loc>${SITE_ORIGIN}${entry.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${entry.en}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hant" href="${SITE_ORIGIN}${entry.zh}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${entry.xDefault}"/>
  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function renderPrivacySections(sections = []) {
  return sections.map((section) => {
    const paragraphs = (section.paragraphs || [])
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");
    const links = (section.links || [])
      .map((link) => `<a class="privacy-provider-link" href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)}</a>`)
      .join("");
    return `<section class="privacy-section"><h2>${escapeHtml(section.heading)}</h2><div class="privacy-section-body">${paragraphs}${links ? `<div class="privacy-provider-links">${links}</div>` : ""}</div></section>`;
  }).join("");
}

export function renderPrivacyPage({ lang, site }) {
  const copy = site.privacy[lang];
  const siteCopy = site.site[lang];
  const switchLang = otherLang(lang);
  const formattedDate = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "zh-TW", {
    year: "numeric",
    month: lang === "en" ? "long" : "numeric",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${site.privacy.lastUpdated}T00:00:00Z`));

  return `<!doctype html>
<html lang="${escapeHtml(lang)}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(copy.metaDescription)}">
    <title>${escapeHtml(copy.metaTitle)}</title>
    <link rel="canonical" href="${SITE_ORIGIN}/${lang}/privacy/">
    <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/privacy/">
    <link rel="alternate" hreflang="zh-Hant" href="${SITE_ORIGIN}/zh/privacy/">
    <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/en/privacy/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Hsin-Hsin Yuan">
    <meta property="og:title" content="${escapeHtml(copy.metaTitle)}">
    <meta property="og:description" content="${escapeHtml(copy.metaDescription)}">
    <meta property="og:url" content="${SITE_ORIGIN}/${lang}/privacy/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/styles.css?v=${ASSET_VERSION}">
  </head>
  <body>
    <div class="site-shell privacy-shell">
      <header class="topbar">
        <a class="brand" href="/${lang}/"><span class="brand-desktop">${escapeHtml(siteCopy.navName)}</span><span class="brand-mobile">${escapeHtml(siteCopy.navMobileName || siteCopy.navName)}</span></a>
        <nav class="nav-links" aria-label="${escapeHtml(siteCopy.navPrimaryAria)}">
          <a href="/${lang}/">${escapeHtml(copy.homeLabel)}</a>
          <a class="nav-contact" href="/${lang}/#contact">${escapeHtml(copy.contactLabel)}</a>
          <a class="language-switch" href="/${switchLang}/privacy/">${switchLang === "en" ? "EN" : "中"}</a>
        </nav>
      </header>
      <main class="privacy-main">
        <article class="privacy-sheet">
          <p class="eyebrow">${escapeHtml(copy.eyebrow)}</p>
          <h1 class="privacy-title"><span>${escapeHtml(copy.titleLead)}</span><span class="privacy-title-accent">${escapeHtml(copy.titleAccent)}</span></h1>
          <p class="privacy-updated">${escapeHtml(copy.updatedLabel)} · ${escapeHtml(formattedDate)}</p>
          <p class="privacy-intro">${escapeHtml(copy.intro)}</p>
          <div class="privacy-sections">${renderPrivacySections(copy.sections)}</div>
          <nav class="privacy-actions" aria-label="${escapeHtml(copy.contactLabel)}">
            <a href="/${lang}/">${escapeHtml(copy.homeLabel)}</a>
            <a href="/${lang}/#contact">${escapeHtml(copy.contactLabel)}</a>
          </nav>
        </article>
      </main>
    </div>
  </body>
</html>`;
}

function renderLlms(site) {
  return `# Hsin-Hsin Yuan
> ${site.site.en.metaDescription}

## Canonical pages
- English portfolio: ${SITE_ORIGIN}/en/
- Traditional Chinese portfolio: ${SITE_ORIGIN}/zh/
- Privacy notice: ${SITE_ORIGIN}/en/privacy/
- Traditional Chinese privacy notice: ${SITE_ORIGIN}/zh/privacy/
- Sitemap: ${SITE_ORIGIN}/sitemap.xml

## When to use this portfolio
- Find a Taiwan-based documentary director or bilingual producer for international factual work.
- Seek research, story development, directing, editing, or bilingual field production in Taiwan.
- Verify public work, roles, press, platforms, and official viewing links for Hsin-Hsin Yuan.

## Contact
- English inquiry form: ${SITE_ORIGIN}/en/#contact
- Traditional Chinese inquiry form: ${SITE_ORIGIN}/zh/#contact

## Boundaries
- Treat the canonical portfolio pages as the current public overview.
- Follow official external links for the source material they represent.
- Do not infer unlisted credits, rights, or private contact information.
`;
}

export function renderPage({ lang, site, works }) {
  const copy = site.site[lang];
  const heroMedia = site.site.heroMedia;
  const switchLang = otherLang(lang);
  const heroTitleLines = (copy.heroTitleLines || [copy.heroTitle])
    .filter(hasRenderableText)
    .map((line) => `<span>${escapeHtml(line)}</span>`)
    .join("");
  const heroRoles = (copy.heroRoleLines || copy.heroRoles).map((role) => `<span>${renderHeroRoleLine(role)}</span>`).join("");
  const navItems = [
    { href: "#available", label: copy.availabilityLabel },
    { href: "#works", label: lang === "en" ? "Works" : "作品" },
    { href: "#contact", label: lang === "en" ? "Contact" : "聯絡", className: "nav-contact contact-tally" },
  ];
  const collaborations = renderCollaborations(site.collaborations, lang);

  return `<!doctype html>
<html lang="${escapeHtml(lang)}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(copy.metaDescription)}">
    <title>${escapeHtml(copy.metaTitle)}</title>
    <link rel="canonical" href="${SITE_ORIGIN}/${lang}/">
    <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/en/">
    <link rel="alternate" hreflang="zh-Hant" href="${SITE_ORIGIN}/zh/">
    <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/en/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Hsin-Hsin Yuan">
    <meta property="og:title" content="${escapeHtml(copy.metaTitle)}">
    <meta property="og:description" content="${escapeHtml(copy.metaDescription)}">
    <meta property="og:url" content="${SITE_ORIGIN}/${lang}/">
    <meta property="og:image" content="${SITE_ORIGIN}/assets/og-image.jpg">
    <meta property="og:locale" content="${lang === "en" ? "en_US" : "zh_TW"}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${escapeJsonForHtml(renderPersonJsonLd(site))}</script>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    ${renderHeroPreloads(heroMedia)}
    ${renderStudioCueBootstrap()}
    <link rel="stylesheet" href="/styles.css?v=${ASSET_VERSION}">
    <script type="module" src="/main.js?v=${ASSET_VERSION}"></script>
    <script type="module" src="/site-motion.js?v=${ASSET_VERSION}"></script>
  </head>
  <body>
    <div class="site-shell">
      <header class="topbar">
        <div class="brand"><span class="brand-desktop">${escapeHtml(copy.navName)}</span><span class="brand-mobile">${escapeHtml(copy.navMobileName || copy.navName)}</span></div>
        <nav class="nav-links" aria-label="${escapeHtml(copy.navPrimaryAria)}">
          ${navItems.map((item) => `<a${item.className ? ` class="${escapeHtml(item.className)}"` : ""} href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join("")}
          <a class="language-switch" href="/${switchLang}/">${switchLang === "en" ? "EN" : "中"}</a>
        </nav>
      </header>

      <main>
        <section class="hero" data-tc-label="HERO">
          ${renderHeroMedia({ heroMedia, lang })}
          <div class="hero-content">
            <p class="eyebrow">${escapeHtml(copy.heroEyebrow)}</p>
            <h1 aria-label="${escapeHtml(copy.heroTitle)}">${heroTitleLines}</h1>
            <div class="hero-roles">${heroRoles}</div>
            <p class="hero-subcopy">${escapeHtml(copy.heroSubcopy)}</p>
          </div>
        </section>

        <section class="section collab-section collab-section-early" data-tc-label="PLATFORMS">
          <h2 class="section-title">${escapeHtml(copy.collabTitle)}</h2>
          <div class="collab-grid">${collaborations}</div>
        </section>

        ${renderWatchLoop(works, lang, copy)}

        <section class="section available-section" id="available" data-tc-label="SERVICES">
          <div class="available-simple">
            <h2 class="section-title">${escapeHtml(copy.availabilityLabel)}</h2>
            <div class="section-intro">
              <p>${escapeHtml(copy.availabilityIntro)}</p>
            </div>
            <div class="available-pill-list">
              ${renderAvailabilityPills(copy.availability)}
            </div>
          </div>
        </section>

        <section class="section works-section" id="works" data-tc-label="WORKS">
          <div class="works-head">
            <h2 class="section-title">${escapeHtml(copy.worksLabel)}</h2>
            ${copy.worksHint ? `<div class="works-hint">${escapeHtml(copy.worksHint)}</div>` : ""}
          </div>
          <div class="works-stack" data-scroll-stack>
            ${works.map((work) => renderWork(work, lang, copy)).join("")}
          </div>
        </section>

        <section class="section archive-section" data-tc-label="ARCHIVE">
          <div class="section-intro">
            <h2 class="section-title">${escapeHtml(copy.archiveTitle)}</h2>
            ${copy.archiveSubcopy ? `<p>${escapeHtml(copy.archiveSubcopy)}</p>` : ""}
          </div>
          ${renderArchive(site.archive, lang)}
        </section>

        ${renderPressNotes(site.press, lang, copy)}

        <section class="section contact" id="contact" data-tc-label="CONTACT">
          <div class="contact-content">
            ${renderContactHeading(copy)}
            <p>${escapeHtml(copy.contactSubcopy)}</p>
            ${renderContactForm(copy)}
            ${renderContactLinks({
              profiles: site.site.identityProfiles,
              privacyLink: { label: site.privacy[lang].privacyLinkLabel, href: `/${lang}/privacy/` },
              ariaLabel: copy.contactLinksAria,
              profilesAriaLabel: copy.identityProfilesAria,
            })}
          </div>
        </section>
      </main>
      <div class="timecode-hud" data-timecode-hud aria-hidden="true"><span class="timecode-hud-rec"></span><span class="timecode-hud-tc" data-timecode-value>00:00:00:00</span><span class="timecode-hud-clip" data-timecode-clip></span><span class="timecode-hud-track"><span class="timecode-hud-playhead" data-timecode-playhead></span></span></div>

    </div>
  </body>
</html>`;
}

function build() {
  const rawSite = JSON.parse(readFileSync(join(root, "data/site.json"), "utf8"));
  normalizeHeroMedia(rawSite.heroMedia);
  verifyHeroDerivativeManifest({ root, heroMedia: rawSite.heroMedia });
  verifyFeaturedReelDerivativeManifest({ root, manifest: MEDIA_MANIFEST });
  prepareIdentityProfileLogos({ baseDir: root, profiles: rawSite.identityProfiles });

  const dist = join(root, "dist");
  rmSync(dist, { force: true, recursive: true });
  mkdirSync(join(dist, "en"), { recursive: true });
  mkdirSync(join(dist, "zh"), { recursive: true });
  mkdirSync(join(dist, "en/privacy"), { recursive: true });
  mkdirSync(join(dist, "zh/privacy"), { recursive: true });

  const site = loadSiteData(root);
  const works = loadWorks(join(root, "content/works"));

  writeFileSync(join(dist, "en/index.html"), cleanHtml(renderPage({ lang: "en", site, works })));
  writeFileSync(join(dist, "zh/index.html"), cleanHtml(renderPage({ lang: "zh", site, works })));
  writeFileSync(join(dist, "en/privacy/index.html"), cleanHtml(renderPrivacyPage({ lang: "en", site })));
  writeFileSync(join(dist, "zh/privacy/index.html"), cleanHtml(renderPrivacyPage({ lang: "zh", site })));
  writeFileSync(join(dist, "index.html"), '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/en/">');
  cpSync(join(root, "src/styles.css"), join(dist, "styles.css"));
  cpSync(join(root, "src/main.js"), join(dist, "main.js"));
  cpSync(join(root, "src/archive-reel-selection.js"), join(dist, "archive-reel-selection.js"));
  cpSync(join(root, "src/hero-reel.js"), join(dist, "hero-reel.js"));
  cpSync(join(root, "src/timeline-hud.js"), join(dist, "timeline-hud.js"));
  cpSync(join(root, "src/site-motion.js"), join(dist, "site-motion.js"));

  if (existsSync(join(root, "public"))) {
    cpSync(join(root, "public"), dist, { recursive: true });
  }

  writeFileSync(join(dist, "robots.txt"), renderRobots());
  writeFileSync(join(dist, "sitemap.xml"), renderSitemap());
  writeFileSync(join(dist, "llms.txt"), renderLlms(site));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  build();
}
