document.addEventListener("DOMContentLoaded", () => {
  const grids = document.querySelectorAll(".feature-grid--carousel");

  grids.forEach((grid) => {
    const container = grid.querySelector(".feature-grid__items");
    const prevBtn = grid.querySelector(".feature-grid__arrow--prev");
    const nextBtn = grid.querySelector(".feature-grid__arrow--next");

    if (!container) return;

    /* Wheel scroll */
    container.addEventListener(
      "wheel",
      (e) => {
        if (window.innerWidth < 750) {
          container.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false }
    );

    /* Arrow scroll */
    const scrollAmount = () => container.offsetWidth * 0.9;

    prevBtn?.addEventListener("click", () => {
      container.scrollBy({
        left: -scrollAmount(),
        behavior: "smooth",
      });
    });

    nextBtn?.addEventListener("click", () => {
      container.scrollBy({
        left: scrollAmount(),
        behavior: "smooth",
      });
    });
  });
});