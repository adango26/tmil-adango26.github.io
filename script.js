document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  const navButtons = document.querySelectorAll("[data-scroll-target]");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetSelector = btn.getAttribute("data-scroll-target");
      if (!targetSelector) return;

      const target = document.querySelector(targetSelector);
      const deck = document.querySelector(".deck");

      if (target && deck) {
        const targetRect = target.getBoundingClientRect();
        const deckRect = deck.getBoundingClientRect();
        const offset = targetRect.top - deckRect.top;

        deck.scrollTo({
          top: offset,
          behavior: "smooth",
        });
      }
    });
  });

  const linkButtons = document.querySelectorAll("[data-external-link]");
  linkButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.getAttribute("data-external-link");
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    });
  });
});

