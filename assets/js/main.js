/* =========================================================
   KING OF DESIGN — main.js
   Parallax, scroll-reveal, filtros, lightbox, menú móvil,
   contador de estadísticas, formulario, micro-interacciones.
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Preloader ---------- */
  window.addEventListener("load", () => {
    const pre = document.getElementById("preloader");
    setTimeout(() => pre && pre.classList.add("done"), 350);
  });

  /* ---------- Header scroll state + active link ---------- */
  const header = document.getElementById("siteHeader");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("show", y > 600);

    // active nav link
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (y >= top) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  navToggle.addEventListener("click", () => {
    const open = navToggle.classList.toggle("open");
    mobileNav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  document.querySelectorAll(".mobile-link").forEach((l) =>
    l.addEventListener("click", () => {
      navToggle.classList.remove("open");
      mobileNav.classList.remove("open");
      document.body.style.overflow = "";
    })
  );

  /* ---------- Parallax hero (header effect) ---------- */
  const heroBg = document.getElementById("heroBg");
  const hero = document.querySelector(".hero");
  if (heroBg && !reduceMotion) {
    let ticking = false;
    function parallax() {
      const y = window.scrollY;
      const heroH = hero.offsetHeight;
      if (y < heroH * 1.2) {
        const offset = y * 0.35;
        heroBg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
      }
      ticking = false;
    }
    document.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(parallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    parallax();

    // subtle mouse-move parallax for extra depth on desktop
    hero.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 900) return;
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      heroBg.style.marginLeft = `${px * -20}px`;
      heroBg.style.marginTop = `${py * -14}px`;
    });
  }

  /* ---------- Floating gold particles in hero ---------- */
  const particlesWrap = document.getElementById("heroParticles");
  if (particlesWrap && !reduceMotion) {
    const count = window.innerWidth < 700 ? 14 : 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      const left = Math.random() * 100;
      const delay = Math.random() * 12;
      const duration = 10 + Math.random() * 10;
      const size = 1.5 + Math.random() * 2.5;
      p.style.left = left + "%";
      p.style.width = p.style.height = size + "px";
      p.style.animationDelay = delay + "s";
      p.style.animationDuration = duration + "s";
      particlesWrap.appendChild(p);
    }
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.getAttribute("data-delay") || "0", 10);
            setTimeout(() => el.classList.add("in-view"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- Animated stat counters ---------- */
  const statNumbers = document.querySelectorAll(".stat-number[data-count]");
  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (statNumbers.length) {
    const statIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    statNumbers.forEach((el) => statIO.observe(el));
  }

  /* ---------- Portfolio data (for lightbox + instagram reuse) ---------- */
  const pfItems = Array.from(document.querySelectorAll(".pf-item"));
  const pfData = pfItems.map((item) => ({
    img: item.querySelector("img").getAttribute("src"),
    title: item.querySelector("h3").textContent,
    cat: item.querySelector(".pf-cat").textContent,
  }));

  /* ---------- Portfolio filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      pfItems.forEach((item) => {
        const cats = item.getAttribute("data-cat");
        const match = filter === "all" || cats.includes(filter);
        item.classList.toggle("filtered-out", !match);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbTitle = document.getElementById("lbTitle");
  const lbCat = document.getElementById("lbCat");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const data = pfData[currentIndex];
    lbImage.src = data.img;
    lbImage.alt = data.title;
    lbTitle.textContent = data.title;
    lbCat.textContent = data.cat;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function showNext(dir) {
    currentIndex = (currentIndex + dir + pfData.length) % pfData.length;
    openLightbox(currentIndex);
  }

  pfItems.forEach((item, i) => item.addEventListener("click", () => openLightbox(i)));
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => showNext(-1));
  lbNext.addEventListener("click", () => showNext(1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext(1);
    if (e.key === "ArrowLeft") showNext(-1);
  });

  /* ---------- Instagram grid (reuses portfolio imagery; wired for real API) ---------- */
  const igGrid = document.getElementById("igGrid");
  if (igGrid) {
    pfData.slice(0, 12).forEach((post) => {
      const a = document.createElement("a");
      a.href = "https://instagram.com/kingofdesign";
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "ig-item";
      a.innerHTML = `<img src="${post.img}" alt="${post.title} en Instagram" loading="lazy">`;
      igGrid.appendChild(a);
    });
  }
  /*
    NOTA PARA DESARROLLO: reemplazar el bloque anterior por una llamada real
    a la Instagram Basic Display API / Graph API para cargar dinámicamente
    las últimas publicaciones. Ver README.md → "Integraciones".
  */

  /* ---------- Contact form (front-end demo; wire to backend/Formspree) ---------- */
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.nombre.value.trim();
      const email = form.email.value.trim();
      if (!name || !email) {
        formNote.textContent = "Por favor completa nombre y email.";
        formNote.style.color = "#e2846b";
        return;
      }
      const btn = form.querySelector(".btn-label");
      const originalText = btn.textContent;
      btn.textContent = "Enviando...";
      setTimeout(() => {
        formNote.style.color = "";
        formNote.textContent = "¡Gracias! Tu mensaje fue recibido, te contactaremos en menos de 24 horas.";
        btn.textContent = originalText;
        form.reset();
      }, 900);
    });
  }

  /* ---------- Smooth scroll offset for fixed header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = document.getElementById("siteHeader").offsetHeight;
      const y = target.getBoundingClientRect().top + window.pageYOffset - headerH + 1;
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- Tilt micro-interaction on service cards ---------- */
  if (!reduceMotion && window.innerWidth > 900) {
    document.querySelectorAll(".service-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${py * -4}deg) rotateY(${px * 6}deg)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }
})();
