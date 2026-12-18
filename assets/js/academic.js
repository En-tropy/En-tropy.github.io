const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const useTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute("aria-pressed", theme === "dark");
    themeButton.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  };
  const systemTheme = () => (preference.matches ? "dark" : "light");
  let followSystem = document.documentElement.dataset.theme === systemTheme();
  useTheme(document.documentElement.dataset.theme);
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    useTheme(theme);
    followSystem = theme === systemTheme();
    try {
      if (followSystem) localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {
      // Storage may be unavailable in private browsing.
    }
  });
  preference.addEventListener("change", () => {
    if (followSystem) useTheme(systemTheme());
  });
}

const motionButton = document.querySelector(".motion-toggle");
if (motionButton && "IntersectionObserver" in window) {
  const portrait = motionButton.closest(".portrait");
  const setPaused = (paused) => {
    portrait.classList.toggle("paused", paused);
    motionButton.title = (paused ? "Resume" : "Pause") + " background animation";
    motionButton.setAttribute("aria-label", motionButton.title);
  };
  let paused = false;
  try {
    paused = localStorage.getItem("pause-waves") === "true";
  } catch {}
  setPaused(paused);
  motionButton.hidden = false;
  motionButton.addEventListener("click", () => {
    paused = !paused;
    setPaused(paused);
    try {
      localStorage.setItem("pause-waves", paused);
    } catch {}
  });
  const observer = new IntersectionObserver(([entry]) => portrait.classList.toggle("in-view", entry.isIntersecting));
  observer.observe(portrait);
}

// Local builds may not have ImageMagick installed to generate WebP sources.
document.querySelectorAll("picture img").forEach((image) => {
  const useOriginal = () => image.parentElement.querySelector("source")?.remove();
  if (image.complete && !image.naturalWidth) useOriginal();
  else image.addEventListener("error", useOriginal, { once: true });
});

document.querySelectorAll(".citation .copy").forEach((button) => {
  if (!navigator.clipboard) return;
  const label = button.textContent;
  button.hidden = false;
  button.addEventListener("click", async () => {
    const code = button.parentElement.querySelector("code");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(code);
      button.textContent = "Copy the selected text manually.";
    }
    setTimeout(() => (button.textContent = label), 2000);
  });
});

const viewer = document.querySelector(".figure-viewer");
if (viewer?.showModal) {
  const image = viewer.querySelector("img");
  const title = viewer.querySelector("h2");
  document.querySelectorAll(".paper-preview, .figure-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.closest(".paper").querySelector("h3").textContent.trim();
      image.alt = link.querySelector("img")?.alt || link.dataset.figureAlt || "Figure from " + title.textContent;
      image.src = link.href;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
