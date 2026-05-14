(function () {
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  var mobileMenu = document.getElementById("mobile-menu");
  var yearEl = document.getElementById("year");
  var form = document.getElementById("lead-form");
  var themeToggle = document.getElementById("theme-toggle");

  function applyTheme(dark) {
    var root = document.documentElement;
    if (dark) {
      root.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch (e) {}
    } else {
      root.removeAttribute("data-theme");
      try {
        localStorage.setItem("theme", "light");
      } catch (e) {}
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-checked", dark ? "true" : "false");
      themeToggle.setAttribute(
        "aria-label",
        dark ? "Включена тёмная тема. Нажмите для светлой" : "Включена светлая тема. Нажмите для тёмной"
      );
    }
  }

  if (themeToggle) {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark");
    themeToggle.addEventListener("click", function () {
      applyTheme(document.documentElement.getAttribute("data-theme") !== "dark");
    });
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setHeaderShadow() {
    if (!header) return;
    if (window.scrollY > 8) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  setHeaderShadow();
  window.addEventListener("scroll", setHeaderShadow, { passive: true });

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var open = mobileMenu.hasAttribute("hidden") === false;
      if (open) {
        mobileMenu.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.removeAttribute("hidden");
        burger.setAttribute("aria-expanded", "true");
      }
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.setAttribute("hidden", "");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Tabs */
  var tabBtns = document.querySelectorAll(".tabs__btn");
  var panels = document.querySelectorAll(".flat-panel");

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-tab");
      tabBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      panels.forEach(function (panel) {
        var match = panel.id === "panel-" + id;
        if (match) {
          panel.removeAttribute("hidden");
          panel.classList.add("is-active");
        } else {
          panel.setAttribute("hidden", "");
          panel.classList.remove("is-active");
        }
      });
    });
  });

  /* IntersectionObserver — fade-up */
  var fades = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window && fades.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    fades.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 0.05, 0.35) + "s";
      io.observe(el);
    });
  } else {
    fades.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name");
      var phone = form.querySelector("#phone");
      var policy = form.querySelector("#policy");
      var ads = form.querySelector("#ads");

      if (!name.value.trim() || !phone.value.trim()) {
        alert("Пожалуйста, заполните имя и телефон.");
        return;
      }
      if (!policy.checked || !ads.checked) {
        alert("Нужно согласие на обработку данных и рекламные рассылки.");
        return;
      }

      alert(
        "Спасибо, " +
          name.value.trim() +
          "! Заявка принята (демо-режим). Для реальной связи позвоните: 8 (800) 222-08-08."
      );
      form.reset();
    });
  }
})();
