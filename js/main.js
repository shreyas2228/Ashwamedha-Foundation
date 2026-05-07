(() => {
  const body = document.body;
  const navbar = document.querySelector(".navbar");
  const progressBar = document.querySelector(".scroll-progress span");
  const backToTop = document.querySelector(".back-to-top");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#nav-menu");
  const navLinks = document.querySelectorAll(".nav-links a");
  const yearEl = document.querySelector("[data-year]");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const closeMenu = () => {
    if (!menuToggle) {
      return;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    body.classList.remove("nav-open");
    navMenu?.classList.remove("is-open");
  };

  const updateOnScroll = () => {
    const scrolled = window.scrollY > 20;
    navbar?.classList.toggle("is-scrolled", scrolled);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", window.scrollY > 400);
    }
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      body.classList.toggle("nav-open", !expanded);
      navMenu?.classList.toggle("is-open", !expanded);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }
      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const page = body.dataset.page;
  if (page) {
    const active = document.querySelector(`.nav-links a[data-page='${page}']`);
    active?.classList.add("active");
  }

  const counters = [...document.querySelectorAll("[data-counter]")];
  if (counters.length) {
    const animateCount = (element) => {
      const target = Number(element.dataset.counter || 0);
      const suffix = element.dataset.suffix || "";
      const duration = 1600;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(progress * target);
        element.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          element.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach((item) => {
    const button = item.querySelector("button");
    const content = item.querySelector(".accordion-content");
    if (!button || !content) {
      return;
    }

    button.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : "0px";
    });
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
