(() => {
  const body = document.body;
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("load", () => {
    body.classList.add("page-loaded");
  });

  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else if (revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const parallaxItems = document.querySelectorAll("[data-parallax]");
  if (parallaxItems.length && !reduceMotion) {
    const updateParallax = () => {
      const offset = window.scrollY;
      parallaxItems.forEach((item) => {
        const speed = Number(item.dataset.parallax || 0.15);
        item.style.transform = `translateY(${offset * speed}px)`;
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();
  }

  const slider = document.querySelector("[data-slider]");
  if (slider) {
    const track = slider.querySelector(".testimonial-track");
    const cards = [...slider.querySelectorAll(".testimonial-card")];
    const prev = slider.querySelector("[data-prev]");
    const next = slider.querySelector("[data-next]");
    let index = 0;
    let autoId = null;

    const getStep = () => {
      if (!cards.length || !track) {
        return 0;
      }
      const gap = Number.parseFloat(getComputedStyle(track).gap || "0");
      return cards[0].getBoundingClientRect().width + gap;
    };

    const update = () => {
      if (!track) {
        return;
      }
      const step = getStep();
      track.style.transform = `translateX(-${index * step}px)`;
    };

    const goTo = (value) => {
      index = (value + cards.length) % cards.length;
      update();
    };

    const startAuto = () => {
      autoId = window.setInterval(() => {
        goTo(index + 1);
      }, 6000);
    };

    const resetAuto = () => {
      if (autoId) {
        window.clearInterval(autoId);
      }
      startAuto();
    };

    prev?.addEventListener("click", () => {
      goTo(index - 1);
      resetAuto();
    });

    next?.addEventListener("click", () => {
      goTo(index + 1);
      resetAuto();
    });

    window.addEventListener("resize", update);
    update();
    startAuto();
  }
})();
