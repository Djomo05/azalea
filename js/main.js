/**
 * Azaléa – Bains d'Afrique
 * Mobile nav, scroll reveal, gallery filters, lightbox
 */
(function () {
  "use strict";

  var sidebar = document.querySelector(".sidebar");
  var menuToggle = document.querySelector(".menu-toggle");
  var backdrop = document.querySelector(".sidebar-backdrop");

  function closeSidebar() {
    if (!sidebar || !menuToggle) return;
    sidebar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openSidebar() {
    if (!sidebar || !menuToggle) return;
    sidebar.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function toggleSidebar() {
    if (!sidebar || !menuToggle) return;
    if (sidebar.classList.contains("is-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", toggleSidebar);
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeSidebar);
  }

  document.querySelectorAll(".sidebar__link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 900px)").matches) {
        closeSidebar();
      }
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      closeSidebar();
    }
  });

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Gallery filters */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var galleryItems = document.querySelectorAll(".gallery-item[data-category]");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("filter-btn--active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });

      galleryItems.forEach(function (item) {
        var itemCat = item.getAttribute("data-category") || "";
        if (cat === "all" || itemCat === cat) {
          item.removeAttribute("hidden");
        } else {
          item.setAttribute("hidden", "");
        }
      });
    });
  });

  /* Lightbox */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.querySelector(".lightbox__img");
  var lightboxCaption = document.querySelector(".lightbox__caption");
  var lightboxClose = document.querySelector(".lightbox__close");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || alt || "";
    }
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-item[data-fullsrc]").forEach(function (item) {
    item.addEventListener("click", function () {
      var src = item.getAttribute("data-fullsrc") || item.querySelector("img").src;
      var img = item.querySelector("img");
      var alt = img ? img.alt : "";
      var cap = item.getAttribute("data-caption") || alt;
      openLightbox(src, alt, cap);
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  /* Contact / newsletter forms: prevent default demo submit */
  document.querySelectorAll('form[data-demo="true"]').forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Merci ! Ce formulaire est une démo : branchez un backend ou un service (ex. Formspree) pour recevoir les messages.");
    });
  });
})();
