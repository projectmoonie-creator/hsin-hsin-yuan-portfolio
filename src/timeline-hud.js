// Editing-timeline HUD: scroll position becomes a sequence timecode.
// Decorative only (aria-hidden); the page stays fully usable without it.

export const TIMELINE_FPS = 24;
export const TIMELINE_DURATION_SECONDS = 150; // the homepage reads as a 2'30" sequence

export function formatTimecode(totalFrames, fps = TIMELINE_FPS) {
  const frames = Math.max(0, Math.round(totalFrames));
  const ff = frames % fps;
  const totalSeconds = Math.floor(frames / fps);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  return [hh, mm, ss, ff].map((value) => String(value).padStart(2, "0")).join(":");
}

export function progressToFrames(progress, duration = TIMELINE_DURATION_SECONDS, fps = TIMELINE_FPS) {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return Math.round(clamped * duration * fps);
}

export function activeClipLabel(markers, probeY) {
  let label = "";
  for (const marker of markers) {
    if (marker.top <= probeY) label = marker.label;
  }
  return label || (markers[0]?.label ?? "");
}

export function initTimelineHud(doc = document, win = window) {
  const hud = doc.querySelector("[data-timecode-hud]");
  if (!hud) return null;
  const value = hud.querySelector("[data-timecode-value]");
  const clip = hud.querySelector("[data-timecode-clip]");
  const playhead = hud.querySelector("[data-timecode-playhead]");
  const track = hud.querySelector(".timecode-hud-track");
  const sections = Array.from(doc.querySelectorAll("[data-tc-label]"));
  let markers = [];
  let frame = 0;

  function measure() {
    const scrollY = win.scrollY;
    markers = sections.map((section) => ({
      label: section.dataset.tcLabel,
      top: section.getBoundingClientRect().top + scrollY,
    }));
    if (track) {
      track.querySelectorAll(".timecode-hud-marker").forEach((node) => node.remove());
      const max = Math.max(1, doc.documentElement.scrollHeight - win.innerHeight);
      for (const marker of markers.slice(1)) {
        const tick = doc.createElement("span");
        tick.className = "timecode-hud-marker";
        tick.style.left = `${Math.min(100, (marker.top / max) * 100)}%`;
        track.append(tick);
      }
    }
  }

  function render() {
    frame = 0;
    const max = Math.max(1, doc.documentElement.scrollHeight - win.innerHeight);
    const progress = win.scrollY / max;
    if (value) value.textContent = formatTimecode(progressToFrames(progress));
    if (clip) clip.textContent = activeClipLabel(markers, win.scrollY + win.innerHeight * 0.4);
    if (playhead) playhead.style.transform = `scaleX(${Math.min(1, Math.max(0, progress)).toFixed(4)})`;
  }

  function schedule() {
    if (!frame) frame = win.requestAnimationFrame(render);
  }

  measure();
  render();
  hud.dataset.ready = "true";
  win.addEventListener("scroll", schedule, { passive: true });
  win.addEventListener("resize", () => { measure(); schedule(); }, { passive: true });
  win.addEventListener("load", () => { measure(); schedule(); }, { once: true });
  return { measure, render };
}
