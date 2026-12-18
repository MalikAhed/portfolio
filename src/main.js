import { initMobileNavigation } from "./components/site-header/mobile-navigation.js";

const app = document.querySelector("#app");
const skipLink = document.querySelector(".skip-link");
const mainContent = document.querySelector("#main-content");
const disposers = [];
let pageDisposed = false;

document.documentElement.classList.add("has-js");

function forceHeroOrigin() {
  if (window.location.hash) {
    history.replaceState(
      history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }
  window.scrollTo(0, 0);
}

function releaseIntro() {
  if (window.__portfolioSplashFailsafe) {
    window.clearTimeout(window.__portfolioSplashFailsafe);
    window.__portfolioSplashFailsafe = 0;
  }
  document.body.classList.remove(
    "is-intro-pending",
    "is-intro-exiting",
    "is-hero-entering",
    "is-splash-animating",
  );
  document.body.classList.add("is-intro-complete");
  if (app) app.inert = false;
}

if (!document.documentElement.classList.contains("has-world")) {
  releaseIntro();
} else if (app) {
  app.inert = true;
  forceHeroOrigin();
  window.requestAnimationFrame(forceHeroOrigin);
}

function handleSkipLinkClick() {
  window.requestAnimationFrame(() => {
    mainContent?.focus({ preventScroll: true });
  });
}

skipLink?.addEventListener("click", handleSkipLinkClick);

function initializeFeature(name, initialize) {
  try {
    const dispose = initialize();
    if (typeof dispose === "function") {
      if (pageDisposed) dispose();
      else disposers.push(dispose);
    }
  } catch (error) {
    console.error(`${name} could not be initialized.`, error);
  }
}

initializeFeature("Mobile navigation", initMobileNavigation);

function showWorkIndex() {
  document.documentElement.classList.add("world-unavailable");
  document.documentElement.classList.remove("has-world");
  releaseIntro();
}

if (document.documentElement.classList.contains("has-world")) {
  void import("./world/world.js")
    .then(({ initWorld }) => {
      if (
        pageDisposed ||
        !document.documentElement.classList.contains("has-world")
      )
        return;
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (motion.matches) return showWorkIndex();
      const disposeWorld = initWorld();
      if (!disposeWorld) return showWorkIndex();
      const stop = () => {
        motion.removeEventListener("change", stop);
        disposeWorld();
        if (!pageDisposed) disposers.splice(disposers.indexOf(stop), 1);
        showWorkIndex();
      };
      motion.addEventListener("change", stop);
      disposers.push(stop);
    })
    .catch((error) => {
      console.warn(
        "Using the work index because the scene could not load.",
        error,
      );
      showWorkIndex();
    });
}

function handlePageHide(event) {
  if (event.persisted) return;
  pageDisposed = true;
  while (disposers.length) disposers.pop()?.();
  if (window.__portfolioSplashFailsafe) {
    window.clearTimeout(window.__portfolioSplashFailsafe);
    window.__portfolioSplashFailsafe = 0;
  }
  skipLink?.removeEventListener("click", handleSkipLinkClick);
  window.removeEventListener("pagehide", handlePageHide);
}

window.addEventListener("pagehide", handlePageHide);
