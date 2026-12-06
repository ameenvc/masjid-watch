(() => {
  const gallery = document.querySelector("[data-hero-slideshow]");
  if (!gallery) return;

  const slides = [...gallery.querySelectorAll("[data-hero-slide]")];
  const controls = gallery.querySelector("[data-hero-controls]");
  const toggle = gallery.querySelector("[data-hero-toggle]");
  const position = gallery.querySelector("[data-hero-position]");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let playing = !reducedMotion.matches;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (playing && !document.hidden && !gallery.matches(":hover, :focus-within")) {
      timer = setTimeout(() => show(index + 1), 6500);
    }
  }

  function show(next) {
    slides[index].hidden = true;
    index = (next + slides.length) % slides.length;
    slides[index].hidden = false;
    position.textContent = `${index + 1} / ${slides.length}`;
    schedule();
  }

  function setPlaying(value) {
    playing = value;
    toggle.textContent = playing ? "Pause" : "Play";
    toggle.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
    schedule();
  }

  controls.hidden = false;
  gallery.querySelector("[data-hero-previous]").addEventListener("click", () => show(index - 1));
  gallery.querySelector("[data-hero-next]").addEventListener("click", () => show(index + 1));
  toggle.addEventListener("click", () => setPlaying(!playing));
  for (const event of ["pointerenter", "pointerleave", "focusin", "focusout"]) {
    gallery.addEventListener(event, () => requestAnimationFrame(schedule));
  }
  reducedMotion.addEventListener("change", () => setPlaying(!reducedMotion.matches));
  document.addEventListener("visibilitychange", schedule);
  setPlaying(playing);
})();
