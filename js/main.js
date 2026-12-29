"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const mobileViewport = window.matchMedia("(max-width: 54.99rem)");

if (menuToggle && navigation) {
  document.documentElement.classList.add("js-enabled");

  function setMenuOpen(isOpen) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    navigation.classList.toggle("is-open", isOpen);
  }

  function syncNavigation() {
    if (mobileViewport.matches) {
      menuToggle.hidden = false;
      if (navigation.contains(document.activeElement)) menuToggle.focus();
    } else {
      if (document.activeElement === menuToggle) navigation.querySelector("a")?.focus();
      menuToggle.hidden = true;
    }
    setMenuOpen(false);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !mobileViewport.matches) return;
    setMenuOpen(false);
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  mobileViewport.addEventListener("change", syncNavigation);
  syncNavigation();
}
