// Scroll-spy: marks the nav link of the section currently in view.
// Progressive enhancement only — the page is fully usable without JS.
(() => {
  const NAV_SELECTOR = ".site-nav a[href^='#']";
  const ACTIVE_BAND = "-45% 0px -50% 0px"; // a thin band across the middle of the viewport

  const links = Array.from(document.querySelectorAll(NAV_SELECTOR));
  if (links.length === 0 || !("IntersectionObserver" in window)) return;

  const linkById = new Map(
    links
      .map((link) => [link.hash.slice(1), link])
      .filter(([id]) => document.getElementById(id) !== null)
  );

  const setActive = (activeId) => {
    linkById.forEach((link, id) => {
      if (id === activeId) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: ACTIVE_BAND }
  );

  linkById.forEach((_, id) => observer.observe(document.getElementById(id)));
})();
