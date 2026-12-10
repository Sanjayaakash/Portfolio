(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const progress = document.querySelector(".scroll-progress");
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = amount + "%";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const words = ["intelligent", "beautiful", "useful", "human"];
  const wordElement = document.querySelector("#rotating-word");
  if (wordElement && !reduceMotion) {
    let index = 0;
    window.setInterval(() => {
      wordElement.animate(
        [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-10px)" }],
        { duration: 220, easing: "ease-in", fill: "forwards" }
      ).onfinish = () => {
        index = (index + 1) % words.length;
        wordElement.textContent = words[index];
        wordElement.animate(
          [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 300, easing: "ease-out", fill: "forwards" }
        );
      };
    }, 2400);
  }

  const heroArt = document.querySelector(".hero-art");
  if (heroArt && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    heroArt.addEventListener("pointermove", (event) => {
      const rect = heroArt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroArt.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    heroArt.addEventListener("pointerleave", () => {
      heroArt.style.transform = "";
    });
  }


  // Signature cursor: a precise dot with a softly trailing halo.
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer && !reduceMotion && cursorDot && cursorRing) {
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    document.body.classList.add("cursor-ready");
    window.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursorDot.style.left = pointerX + "px";
      cursorDot.style.top = pointerY + "px";
    }, { passive: true });
    const followCursor = () => {
      ringX += (pointerX - ringX) * 0.16;
      ringY += (pointerY - ringY) * 0.16;
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";
      requestAnimationFrame(followCursor);
    };
    followCursor();
    document.querySelectorAll("a,button,.skill-card,.project-card,.recognition-card").forEach((item) => {
      item.addEventListener("pointerenter", () => document.body.classList.add("cursor-hover"));
      item.addEventListener("pointerleave", () => document.body.classList.remove("cursor-hover"));
    });
  }

  // Keep the floating icon rail synchronized with the section in view.
  const railLinks = [...document.querySelectorAll(".rail-link")];
  const observedSections = railLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (observedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          railLinks.forEach((link) => {
            const selected = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("active", selected);
            if (selected) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-38% 0px -48% 0px", threshold: 0 });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  // Small magnetic pull on primary calls to action, disabled for touch/reduced motion.
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".button").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${dx * 0.07}px,${dy * 0.12}px)`;
      });
      button.addEventListener("pointerleave", () => { button.style.transform = ""; });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();