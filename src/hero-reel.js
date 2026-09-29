// Hero reel: a silent loop that takes over from the Hero still once it has loaded,
// plus an explicit "Play with sound" dialog for the full portfolio film.

export function heroReelAllowed({ reducedMotion, connection } = {}) {
  if (reducedMotion) return false;
  if (connection?.saveData) return false;
  const type = connection?.effectiveType;
  return type !== "slow-2g" && type !== "2g";
}

export function chooseHeroReelSource(video, matchMedia) {
  const mobileMedia = video.dataset.heroReelMobileMedia;
  const mobile = mobileMedia && matchMedia(mobileMedia).matches;
  return mobile ? video.dataset.heroReelMobile : video.dataset.heroReelDesktop;
}

export function initHeroReel(doc = document, win = window) {
  const media = doc.querySelector(".hero-media");
  const reel = media?.querySelector(".hero-reel");
  const image = media?.querySelector(".hero-media-image");
  const openButton = media?.querySelector("[data-hero-film-open]");
  const dialog = doc.querySelector(".hero-film-dialog");
  const film = dialog?.querySelector(".hero-film-video");
  const reducedMotion = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let reelVisible = true;
  let filmOpen = false;

  function playReel() {
    if (!reel || !reel.src || filmOpen || !reelVisible || doc.hidden) return;
    const attempt = reel.play();
    if (attempt?.catch) attempt.catch(() => {});
  }

  function pauseReel() {
    if (reel && !reel.paused) reel.pause();
  }

  if (reel && heroReelAllowed({ reducedMotion, connection: win.navigator?.connection })) {
    const start = () => {
      if (reel.src) return;
      reel.src = chooseHeroReelSource(reel, (query) => win.matchMedia(query));
      reel.addEventListener("playing", () => media.classList.add("is-reel-playing"), { once: true });
      playReel();
    };
    const afterImage = () => win.setTimeout(start, 400);
    if (!image || image.complete) afterImage();
    else image.addEventListener("load", afterImage, { once: true });

    if ("IntersectionObserver" in win) {
      new win.IntersectionObserver((entries) => {
        reelVisible = entries.some((entry) => entry.isIntersecting);
        if (reelVisible) playReel(); else pauseReel();
      }, { threshold: 0.1 }).observe(media);
    }
    doc.addEventListener("visibilitychange", () => (doc.hidden ? pauseReel() : playReel()));
    win.addEventListener("pagehide", pauseReel);
  }

  if (openButton && dialog && film && typeof dialog.showModal === "function") {
    doc.documentElement.classList.add("has-hero-film");
    const close = () => {
      if (dialog.open) dialog.close();
    };
    openButton.addEventListener("click", () => {
      if (!film.src) film.src = film.dataset.heroFilmSrc;
      filmOpen = true;
      pauseReel();
      dialog.showModal();
      const attempt = film.play();
      if (attempt?.catch) attempt.catch(() => {});
    });
    dialog.querySelector("[data-hero-film-close]")?.addEventListener("click", close);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener("close", () => {
      film.pause();
      filmOpen = false;
      playReel();
      openButton.focus();
    });
  }
}
