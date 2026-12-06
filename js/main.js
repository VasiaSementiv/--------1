(() => {
  "use strict";
  document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#main-nav");
    const year = document.querySelector("#year");

    if (year) year.textContent = new Date().getFullYear();

    if (menuButton && nav) {
      const closeMenu = () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Відкрити меню");
      };
      menuButton.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
      });
      nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
      document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
      });
      document.addEventListener("click", event => {
        if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
      });
    }

    const form = document.querySelector(".contact-form");
    if (form) {
      form.addEventListener("submit", event => {
        const phone = form.querySelector('input[name="Телефон"]');
        const error = form.querySelector(".form-error");
        const digits = phone.value.replace(/\D/g, "");
        if (digits.length < 10) {
          event.preventDefault();
          error.hidden = false;
          phone.setAttribute("aria-invalid", "true");
          phone.focus();
        } else {
          error.hidden = true;
          phone.removeAttribute("aria-invalid");
        }
      });
    }
  });
})();
