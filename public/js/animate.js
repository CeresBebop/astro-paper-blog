function animate() {
  const elements = document.querySelectorAll(".animate");
  if (elements.length === 0) return;

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    elements.forEach((element) => element.classList.add("show"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const index = Number(element.dataset.animateIndex || 0);
        window.setTimeout(
          () => element.classList.add("show"),
          Math.min(index, 6) * 80,
        );
        observer.unobserve(element);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );

  elements.forEach((element, index) => {
    element.dataset.animateIndex = String(index);
    observer.observe(element);
  });

  // Fail-safe: if the visitor jumps past a section (anchor link, scrollbar
  // drag, restored scroll position), reveal everything above the viewport.
  let frame = 0;
  const revealPassed = () => {
    frame = 0;
    const threshold = window.innerHeight * 0.92;
    elements.forEach((element) => {
      if (element.classList.contains("show")) return;
      if (element.getBoundingClientRect().top < threshold) {
        element.classList.add("show");
        observer.unobserve(element);
      }
    });
  };
  const scheduleReveal = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(revealPassed);
  };
  if (!window.__animateScrollBound) {
    window.__animateScrollBound = true;
    window.addEventListener("scroll", scheduleReveal, { passive: true });
    window.addEventListener("resize", scheduleReveal, { passive: true });
  }
  scheduleReveal();
}

document.addEventListener("DOMContentLoaded", animate);
document.addEventListener("astro:after-swap", animate);
