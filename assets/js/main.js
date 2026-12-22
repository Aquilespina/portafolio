/* ==========================================================================
   Portafolio · Aquiles Piña Olvera
   Interacciones mínimas en JS vanilla: menú móvil accesible y filtro de proyectos.
   Sin dependencias externas.
   ========================================================================== */

(function () {
  "use strict";

  // 1. Menú de navegación móvil accesible
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var mobileQuery = window.matchMedia("(max-width: 760px)");

  function syncNavForViewport() {
    if (!navToggle || !navMenu) return;
    if (mobileQuery.matches) {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navMenu.hidden = !expanded;
    } else {
      navMenu.hidden = false;
      navToggle.setAttribute("aria-expanded", "false");
    }
  }

  function setMenuOpen(open, restoreFocus) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    navMenu.hidden = !open;
    if (!open && restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && navMenu) {
    syncNavForViewport();

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", syncNavForViewport);
    }

    navToggle.addEventListener("click", function () {
      var currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen, false);
    });

    navMenu.addEventListener("click", function (event) {
      if (mobileQuery.matches && event.target.closest("a")) {
        setMenuOpen(false, false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        mobileQuery.matches &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        mobileQuery.matches &&
        navToggle.getAttribute("aria-expanded") === "true" &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false, false);
      }
    });
  }

  // 2. Filtro progresivo en misproyectos.html
  var filterButtons = document.querySelectorAll("[data-filter]");
  var projectItems = document.querySelectorAll("[data-category]");
  var filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var selected = button.getAttribute("data-filter");
        var visibleCount = 0;

        filterButtons.forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        projectItems.forEach(function (item) {
          var categories = (item.getAttribute("data-category") || "").split(" ");
          var match = selected === "todos" || categories.indexOf(selected) !== -1;
          item.hidden = !match;
          if (match) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent =
            visibleCount === 1
              ? "Mostrando 1 proyecto."
              : "Mostrando " + visibleCount + " proyectos.";
        }
      });
    });
  }
})();
