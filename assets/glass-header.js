document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".glass-header");
  if (!header) return;

  const isSticky = header.dataset.sticky === "true";
  const blurValue = header.dataset.blur || 12;

  const menuToggle = header.querySelector(".glass-header__menu-toggle");
  const nav = header.querySelector(".glass-header__nav");

  header.style.setProperty("--blur", `${blurValue}px`);

  /* Sticky glass effect */
  if (isSticky) {
    const SCROLL_THRESHOLD = 50;

    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle(
          "glass-header--scrolled",
          window.scrollY > SCROLL_THRESHOLD
        );
      },
      { passive: true }
    );
  }

  /* Mobile menu toggle */
  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
});