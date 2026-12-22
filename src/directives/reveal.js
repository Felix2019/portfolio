// v-reveal: animates an element in once it is scrolled into view.
//
//   <div v-reveal>              slides up and fades in
//   <div v-reveal="200">        ... with a delay of 200 ms (for staggering)
//   <div v-reveal:left>         variants: up (default), left, right, zoom
//
// The animation itself lives in index.css (.reveal / .reveal-visible).

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let observer = null;

const getObserver = () => {
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }),
    // trigger a bit before the element is fully in view
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  return observer;
};

export const reveal = {
  mounted(el, binding) {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    el.classList.add("reveal", `reveal-${binding.arg ?? "up"}`);
    if (binding.value) el.style.setProperty("--reveal-delay", `${binding.value}ms`);
    getObserver().observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
