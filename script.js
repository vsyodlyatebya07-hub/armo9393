const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const revealItems = document.querySelectorAll(".reveal");

if (reduceMotion || typeof IntersectionObserver !== "function") {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.03, rootMargin: "0px 0px 120px 0px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const revealPassedItems = () => {
    const revealLine = window.innerHeight - 36;
    revealItems.forEach((item) => {
      if (!item.classList.contains("is-visible") && item.getBoundingClientRect().top <= revealLine) {
        item.classList.add("is-visible");
        revealObserver.unobserve(item);
      }
    });
  };

  window.addEventListener("scroll", revealPassedItems, { passive: true });
  window.addEventListener("resize", revealPassedItems);
  revealPassedItems();
}

// Add the CSS class only after reveal handling is ready, so a script error cannot hide the page.
document.documentElement.classList.add("js");

document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.scrollTo);
    target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
});

const year = document.getElementById("current-year");
if (year) year.textContent = new Date().getFullYear();
