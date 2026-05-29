(function () {
  "use strict";

  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav a");
  const sections = document.querySelectorAll(".section[id]");
  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileBar = document.querySelector(".mobile-bar");

  // Mobile menu toggle
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("open");
      menuBtn.classList.toggle("open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        menuBtn.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Mobile header shadow on scroll
  if (mobileBar) {
    window.addEventListener(
      "scroll",
      function () {
        mobileBar.classList.toggle("scrolled", window.scrollY > 50);
      },
      { passive: true }
    );
  }

  // Active section highlight in sidebar nav
  function updateActiveNav() {
    const scrollPos = window.scrollY + window.innerHeight * 0.3;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Fade-in on scroll (Brittany-style subtle reveal)
  const fadeTargets = document.querySelectorAll(
    ".section, .experience-item, .project-item, .vision-item"
  );

  fadeTargets.forEach(function (el) {
    el.classList.add("fade-in");
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
  );

  fadeTargets.forEach(function (el) {
    observer.observe(el);
  });

  // Project card: keyboard-accessible hover state
  document.querySelectorAll(".project-inner").forEach(function (card) {
    card.addEventListener("focusin", function () {
      card.classList.add("focused");
    });
    card.addEventListener("focusout", function () {
      card.classList.remove("focused");
    });
  });
})();
