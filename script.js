/* Initialization */
initLoader();

emailjs.init({
  publicKey: "mMZFONIDdi84BklTT",
});

document.addEventListener("DOMContentLoaded", () => {
  initGreeting();
  initTheme();
  initNavbar();
  initMobileMenu();
  initHeroParticles();
  initParallax();
  initButtonRipples();
  initCertificates();
  initExperienceSection();
  initProjectsSection();
  initProjectModal();
  initHeroParallaxOnScroll();
  initHeroClickFeedback();
  initContactSection();
  initScrollReveal();
  initMagneticButtons();
  initImageProtection();
  initScrollProgressBar();
});

/* Helper Utilities */
function getClosestElement(target, selector) {
  if (!target) return null;
  const elem =
    target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement;
  if (elem && typeof elem.closest === "function") {
    return elem.closest(selector);
  }
  return null;
}

/* Loading Screen */
function initLoader() {
  if (window.__loaderInitialized) return;
  window.__loaderInitialized = true;

  const loaderOverlay = document.getElementById("loaderOverlay");
  const loaderBarFill = document.getElementById("loaderBarFill");
  const loaderProgressBar = document.getElementById("loaderProgressBar");
  const loaderPercentage = document.getElementById("loaderPercentage");
  const loaderStatus = document.getElementById("loaderStatus");
  const loaderParticles = document.getElementById("loaderParticles");

  if (!loaderOverlay) return;

  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  if (loaderParticles && loaderParticles.children.length === 0) {
    const particleCount = 18;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("span");
      particle.className = "loader-particle";
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${Math.random() * 5 + 3.5}s`;
      particle.style.animationDelay = `${Math.random() * 3}s`;
      particle.style.opacity = `${Math.random() * 0.5 + 0.2}`;
      loaderParticles.appendChild(particle);
    }
  }

  const statusMessages = [
    { max: 15, text: "Initializing..." },
    { max: 35, text: "Loading Assets..." },
    { max: 55, text: "Preparing Interface..." },
    { max: 70, text: "Applying Styles..." },
    { max: 85, text: "Optimizing Experience..." },
    { max: 99, text: "Finalizing..." },
    { max: 100, text: "Ready!" },
  ];

  let currentProgress = 0;
  let targetProgress = 0;
  let isWindowLoaded = false;
  let isCompleted = false;
  let simTimeout = null;

  function stepSimulatedLoading() {
    if (isWindowLoaded || isCompleted) return;

    if (targetProgress < 90) {
      const rand = Math.random();
      let increment = 0;

      if (targetProgress < 20) {
        increment = rand * 4.2 + 1.6;
      } else if (targetProgress < 50) {
        increment = rand * 2.8 + 0.8;
      } else if (targetProgress < 78) {
        increment = rand > 0.25 ? rand * 3.5 + 0.6 : 0.15;
      } else {
        increment = (90 - targetProgress) * (rand * 0.08 + 0.02);
      }

      targetProgress = Math.min(90, targetProgress + increment);
    }

    const nextTickDelay = Math.floor(Math.random() * 90) + 35;
    simTimeout = setTimeout(stepSimulatedLoading, nextTickDelay);
  }

  stepSimulatedLoading();

  function getStatusText(progress) {
    for (let i = 0; i < statusMessages.length; i++) {
      if (progress <= statusMessages[i].max) {
        return statusMessages[i].text;
      }
    }
    return "Ready!";
  }

  function updateAnimation() {
    if (isCompleted) return;

    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) > 0.05) {
      currentProgress += diff * 0.14;
    } else {
      currentProgress = targetProgress;
    }

    const displayProgress = Math.min(100, Math.floor(currentProgress));

    if (loaderBarFill) {
      loaderBarFill.style.transform = `scaleX(${currentProgress / 100})`;
    }

    if (loaderPercentage) {
      loaderPercentage.textContent = `${displayProgress}%`;
    }

    if (loaderProgressBar) {
      loaderProgressBar.setAttribute("aria-valuenow", displayProgress);
    }

    if (loaderStatus) {
      const newStatus = getStatusText(displayProgress);
      if (loaderStatus.textContent !== newStatus) {
        loaderStatus.textContent = newStatus;
      }
    }

    if (currentProgress >= 99.8 && isWindowLoaded) {
      currentProgress = 100;
      if (loaderBarFill) loaderBarFill.style.width = "100%";
      if (loaderPercentage) loaderPercentage.textContent = "100%";
      if (loaderProgressBar)
        loaderProgressBar.setAttribute("aria-valuenow", 100);
      if (loaderStatus) loaderStatus.textContent = "Ready!";

      isCompleted = true;
      if (simTimeout) clearTimeout(simTimeout);

      setTimeout(() => {
        loaderOverlay.classList.add("exiting");

        setTimeout(() => {
          loaderOverlay.classList.add("hidden");
          loaderOverlay.style.display = "none";

          document.body.style.overflow = "";
          document.documentElement.style.overflow = "";

          if (typeof window.triggerHeroReveal === "function") {
            window.triggerHeroReveal();
          }
        }, 600);
      }, 300);

      return;
    }

    requestAnimationFrame(updateAnimation);
  }

  requestAnimationFrame(updateAnimation);

  function onAssetsLoaded() {
    isWindowLoaded = true;
    targetProgress = 100;
    if (simTimeout) clearTimeout(simTimeout);
  }

  if (document.readyState === "complete") {
    onAssetsLoaded();
  } else {
    window.addEventListener("load", onAssetsLoaded);
  }
}

/* Greeting */
function initGreeting() {
  const greetingEl =
    document.getElementById("statusGreeting") ||
    document.querySelector(".status-text");
  if (!greetingEl) return;

  const currentHour = new Date().getHours();
  let timeGreeting = "GOOD DAY";

  if (currentHour >= 5 && currentHour < 12) {
    timeGreeting = "GOOD MORNING";
  } else if (currentHour >= 12 && currentHour < 17) {
    timeGreeting = "GOOD AFTERNOON";
  } else if (currentHour >= 17 && currentHour < 22) {
    timeGreeting = "GOOD EVENING";
  } else {
    timeGreeting = "GOOD EVENING";
  }

  greetingEl.textContent = `${timeGreeting} • OPEN FOR OPPORTUNITIES`;
}

/* Theme Toggle */
function initTheme() {
  const themeBtns = document.querySelectorAll(".theme-toggle-btn");

  const savedTheme = localStorage.getItem("theme");
  let theme = savedTheme;

  if (!theme) {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  setTheme(theme);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark =
        document.documentElement.classList.contains("dark") ||
        document.documentElement.getAttribute("data-theme") === "dark";
      const newTheme = isDark ? "light" : "dark";
      setTheme(newTheme);
    });
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });

  function setTheme(newTheme) {
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
    }
    localStorage.setItem("theme", newTheme);

    themeBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", newTheme === "dark" ? "true" : "false");
      btn.setAttribute(
        "title",
        newTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
      );
    });
  }
}

/* Resume Download Handler */
function handleResumeDownload(e) {
  if (e && e.preventDefault) e.preventDefault();
  const resumeDoc = {
    id: "resume-cv",
    title: "Ravi Tejesh Nagasarapu - Resume",
    company: "Curriculum Vitae",
    date: "",
    pdf: "src/RaviTejeshNagasarapu_Java_Backend_Resume.pdf",
    fileName: "RaviTejeshNagasarapu_Java_Backend_Resume",
    isResume: true,
  };
  if (typeof openCertModal === "function") {
    openCertModal(resumeDoc);
  }
}

/* Navbar */
function initNavbar() {
  const navbar = document.getElementById("floatingNavbar");
  const navItems = document.querySelectorAll(".nav-links .nav-item");
  const mobileNavItems = document.querySelectorAll(
    ".mobile-nav-link, .mobile-nav-item",
  );
  const logoCircle = document.querySelector(".floating-navbar .logo-circle");

  if (!navbar) return;

  let lastScrollTop = 0;
  const scrollThreshold = 6;
  let ticking = false;
  let isProgrammaticScroll = false;
  let programmaticScrollTimer = null;
  let scrollArrivalCheckTimer = null;
  let currentActiveSectionId = null;

  // Clear programmatic scroll lock on user manual scroll gestures (wheel / touchmove)
  const SCROLL_INTERRUPT_KEYS = new Set([
    "ArrowUp",
    "ArrowDown",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    " ",
  ]);

  // Stop an in-progress programmatic scroll exactly where the user
  // interrupts it, then immediately hand control back to normal detection.
  const stopProgrammaticScroll = (e) => {
    if (!isProgrammaticScroll) return;

    if (e && e.target) {
      const canvasWrapper = document.getElementById("certCanvasWrapper");
      if (canvasWrapper && canvasWrapper.contains(e.target)) return;
    }

    isProgrammaticScroll = false;
    if (scrollArrivalCheckTimer) {
      cancelAnimationFrame(scrollArrivalCheckTimer);
      scrollArrivalCheckTimer = null;
    }
    if (programmaticScrollTimer) {
      clearTimeout(programmaticScrollTimer);
      programmaticScrollTimer = null;
    }

    // Re-asserting the current position hard-cancels any residual native
    // smooth-scroll animation without jumping anywhere.
    window.scrollTo({ top: getScrollPos(), behavior: "auto" });
    detectActiveSection();
  };

  window.addEventListener("wheel", stopProgrammaticScroll, { passive: true });
  window.addEventListener("touchstart", stopProgrammaticScroll, {
    passive: true,
  });
  window.addEventListener("touchmove", stopProgrammaticScroll, {
    passive: true,
  });
  window.addEventListener("keydown", (e) => {
    if (!SCROLL_INTERRUPT_KEYS.has(e.key)) return;
    const tag = e.target && e.target.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      (e.target && e.target.isContentEditable)
    ) {
      return;
    }
    stopProgrammaticScroll();
  });

  function getScrollPos() {
    return window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  function setActiveSection(sectionId, updateHash = false) {
    if (!sectionId) return;
    if (currentActiveSectionId === sectionId && !updateHash) return;

    currentActiveSectionId = sectionId;

    navItems.forEach((item) => {
      const sec = item.getAttribute("data-section");
      if (
        sec === sectionId ||
        (sec === "skills" && sectionId === "skills") ||
        (sec === "awards" &&
          (sectionId === "certificates" || sectionId === "experience"))
      ) {
        item.classList.add("active");
        item.setAttribute("aria-current", "page");
      } else {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      }
    });

    mobileNavItems.forEach((item) => {
      const sec = item.getAttribute("data-section");
      if (
        sec === sectionId ||
        (sec === "skills" && sectionId === "skills") ||
        (sec === "awards" &&
          (sectionId === "certificates" || sectionId === "experience"))
      ) {
        item.classList.add("active");
        item.setAttribute("aria-current", "page");
      } else {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      }
    });

    if (updateHash && window.location.hash !== `#${sectionId}`) {
      try {
        history.replaceState(null, "", `#${sectionId}`);
      } catch (e) { }
    }
  }

  const navSections = Array.from(
    document.querySelectorAll(
      "#home, #about, #skills, #experience, #projects, #contact",
    ),
  );

  let sectionPositions = [];

  function cacheSectionPositions() {
    sectionPositions = navSections.map(sec => ({
      id: sec.id,
      top: sec.offsetTop,
      bottom: sec.offsetTop + sec.offsetHeight
    }));
  }

  // Call once and on resize
  cacheSectionPositions();
  window.addEventListener("resize", cacheSectionPositions, { passive: true });

  function getBestActiveSectionId() {
    if (sectionPositions.length === 0) return "home";

    const currentScroll = getScrollPos();
    const navHeight = navbar ? navbar.offsetHeight : 70;
    const focalPoint = currentScroll + navHeight + 30;

    if (currentScroll <= 60) return "home";

    const docHeight = Math.max(document.documentElement.scrollHeight || 0, document.body.scrollHeight || 0);
    const winHeight = window.innerHeight || document.documentElement.clientHeight || 1;

    if (currentScroll + winHeight >= docHeight - 60) return "contact";

    for (let i = 0; i < sectionPositions.length; i++) {
      const sec = sectionPositions[i];
      if (focalPoint >= sec.top && focalPoint < sec.bottom) {
        return sec.id;
      }
    }
    return "home";
  }

  function detectActiveSection() {
    if (isProgrammaticScroll) return;
    const bestId = getBestActiveSectionId();
    if (bestId) {
      setActiveSection(bestId, false);
    }
  }

  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentScrollTop = getScrollPos();
        const diff = currentScrollTop - lastScrollTop;

        if (currentScrollTop <= 30) {
          navbar.classList.remove("shrunk");
        } else if (Math.abs(diff) >= scrollThreshold) {
          if (diff > 0) {
            navbar.classList.add("shrunk");
          } else {
            navbar.classList.remove("shrunk");
          }
          lastScrollTop = currentScrollTop;
        }

        detectActiveSection();

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  function monitorScrollArrival(targetY) {
    if (programmaticScrollTimer) clearTimeout(programmaticScrollTimer);
    if (scrollArrivalCheckTimer) cancelAnimationFrame(scrollArrivalCheckTimer);

    let samePosCount = 0;
    let lastObservedY = -1;

    function checkArrival() {
      const currentPos = getScrollPos();
      const distance = Math.abs(currentPos - targetY);

      if (distance <= 3 || currentPos === lastObservedY) {
        samePosCount++;
      } else {
        samePosCount = 0;
      }

      lastObservedY = currentPos;

      if (samePosCount >= 6 || distance <= 2) {
        isProgrammaticScroll = false;
        scrollArrivalCheckTimer = null;
        detectActiveSection();
      } else if (isProgrammaticScroll) {
        scrollArrivalCheckTimer = requestAnimationFrame(checkArrival);
      }
    }

    programmaticScrollTimer = setTimeout(() => {
      isProgrammaticScroll = false;
      if (scrollArrivalCheckTimer) {
        cancelAnimationFrame(scrollArrivalCheckTimer);
        scrollArrivalCheckTimer = null;
      }
      detectActiveSection();
    }, 1200);

    scrollArrivalCheckTimer = requestAnimationFrame(checkArrival);
  }

  function scrollToSection(sectionId) {
    if (!sectionId) return;
    const cleanId = sectionId.replace("#", "").trim();
    const targetEl =
      document.getElementById(cleanId) ||
      document.getElementById(`${cleanId}-section`);

    // Close mobile menu if open
    if (typeof window.closeMobileMenu === "function") {
      window.closeMobileMenu();
    } else {
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      const mobileOverlay = document.getElementById("mobileMenu");
      if (mobileOverlay) {
        mobileOverlay.classList.remove("open");
        mobileOverlay.setAttribute("aria-hidden", "true");
      }
      const hamburgerBtn = document.getElementById("hamburgerBtn");
      if (hamburgerBtn) {
        hamburgerBtn.classList.remove("active");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      }
    }

    // Set active state immediately on click across desktop & mobile
    setActiveSection(cleanId, true);

    isProgrammaticScroll = true;

    if (cleanId === "home" || !targetEl) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      monitorScrollArrival(0);
      return;
    }

    const navbarHeight = navbar ? navbar.offsetHeight : 70;
    const totalOffset = navbarHeight + 20;

    const currentY = getScrollPos();
    const targetRect = targetEl.getBoundingClientRect();
    const targetTop = Math.max(0, currentY + targetRect.top - totalOffset);

    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });

    monitorScrollArrival(targetTop);
  }

  window.scrollToSection = scrollToSection;

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const section = item.getAttribute("data-section");
      if (section) {
        scrollToSection(section);
      }
    });
  });

  if (logoCircle) {
    logoCircle.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection("home");
    });
  }

  // Navbar Resume Download buttons
  const desktopResumeBtn = document.getElementById("desktopResumeBtn");
  if (desktopResumeBtn) {
    desktopResumeBtn.addEventListener("click", handleResumeDownload);
  }

  const mobileResumeBtn = document.getElementById("mobileResumeBtn");
  if (mobileResumeBtn) {
    mobileResumeBtn.addEventListener("click", handleResumeDownload);
  }

  const contactBtn = document.getElementById("contactBtn");
  if (contactBtn) {
    contactBtn.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection("contact");
    });
  }

  const viewProjectsBtn = document.getElementById("viewProjectsBtn");
  if (viewProjectsBtn) {
    viewProjectsBtn.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection("projects");
    });
  }

  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", handleResumeDownload);
  }

  function handleInitialHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) {
      detectActiveSection();
      return;
    }

    const loaderOverlay = document.getElementById("loaderOverlay");
    const loaderGone =
      !loaderOverlay ||
      loaderOverlay.classList.contains("hidden") ||
      loaderOverlay.style.display === "none";

    if (loaderGone) {
      scrollToSection(hash);
      return;
    }

    loaderOverlay.addEventListener(
      "transitionend",
      () => scrollToSection(hash),
      { once: true },
    );
  }

  handleInitialHash();
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) scrollToSection(hash);
  });
  window.addEventListener("resize", detectActiveSection, { passive: true });
}

/* Mobile Menu */
function initMobileMenu() {
  if (window.__mobileMenuInitialized) return;
  window.__mobileMenuInitialized = true;

  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenuOverlay = document.getElementById("mobileMenu");
  const mobileMenuGlass = document.getElementById("mobileMenuGlass");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const mobileNavItems = document.querySelectorAll(
    ".mobile-nav-link, .mobile-nav-item",
  );

  if (!hamburgerBtn || !mobileMenuOverlay) return;

  let previousActiveElement = null;

  function getFocusableElements() {
    if (!mobileMenuOverlay) return [];
    return Array.from(
      mobileMenuOverlay.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
  }

  function openMenu() {
    previousActiveElement = document.activeElement;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    document.body.classList.add("menu-open");
    document.body.style.overflow = "hidden";

    mobileMenuOverlay.classList.add("open");
    mobileMenuOverlay.setAttribute("aria-hidden", "false");

    hamburgerBtn.classList.add("active");
    hamburgerBtn.setAttribute("aria-expanded", "true");

    setTimeout(() => {
      if (mobileMenuClose) {
        mobileMenuClose.focus();
      }
    }, 50);
  }

  function closeMenu() {
    document.body.classList.remove("menu-open");
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";

    mobileMenuOverlay.classList.remove("open");
    mobileMenuOverlay.setAttribute("aria-hidden", "true");

    hamburgerBtn.classList.remove("active");
    hamburgerBtn.setAttribute("aria-expanded", "false");

    if (
      previousActiveElement &&
      typeof previousActiveElement.focus === "function"
    ) {
      previousActiveElement.focus();
    } else if (hamburgerBtn) {
      hamburgerBtn.focus();
    }
  }

  window.closeMobileMenu = closeMenu;

  function toggleMenu() {
    if (mobileMenuOverlay.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburgerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMenu();
    });
  }

  mobileMenuOverlay.addEventListener("click", (e) => {
    if (mobileMenuGlass && !mobileMenuGlass.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!mobileMenuOverlay.classList.contains("open")) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (e.key === "Tab") {
      const focusables = getFocusableElements();
      if (focusables.length === 0) return;

      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
  });

  mobileNavItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const section = item.getAttribute("data-section");
      closeMenu();
      if (section && typeof window.scrollToSection === "function") {
        window.scrollToSection(section);
      }
    });
  });

  const mobileMenuContactBtn = document.getElementById("mobileMenuContactBtn");
  if (mobileMenuContactBtn) {
    mobileMenuContactBtn.addEventListener("click", (e) => {
      e.preventDefault();
      closeMenu();
      if (typeof window.scrollToSection === "function") {
        window.scrollToSection("contact");
      }
    });
  }

  const mobileMenuResumeBtn = document.getElementById("mobileMenuResumeBtn");
  if (mobileMenuResumeBtn) {
    mobileMenuResumeBtn.addEventListener("click", (e) => {
      closeMenu();
      handleResumeDownload(e);
    });
  }

  window.addEventListener("resize", () => {
    if (
      window.innerWidth >= 768 &&
      mobileMenuOverlay.classList.contains("open")
    ) {
      closeMenu();
    }
  });
}

/* Hero Particles */
function initHeroParticles() {
  const canvas = document.getElementById("heroParticlesCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = window.devicePixelRatio || 1;
  let animationFrameId = null;
  let particles = [];

  const portraitWrapper = document.getElementById("portraitWrapper");

  const mouse = {
    x: -1000,
    y: -1000,
    radius: 140,
    isActive: false,
  };

  function updateDimensions() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(dpr, dpr);
    createParticles();
  }

  function createParticles() {
    const count = width < 768 ? 28 : Math.min(65, Math.floor(width / 22));
    particles = [];

    const colors = [
      { r: 255, g: 99, b: 33 },
      { r: 255, g: 140, b: 50 },
      { r: 255, g: 180, b: 100 },
      { r: 255, g: 220, b: 180 },
    ];

    for (let i = 0; i < count; i++) {
      const colorObj = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 2.2 + 1.2,
        baseAlpha: Math.random() * 0.45 + 0.25,
        alpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseAngle: Math.random() * Math.PI * 2,
        color: colorObj,
      });
    }
  }

  function handlePointerMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.isActive = true;
  }

  function handlePointerLeave() {
    mouse.x = -1000;
    mouse.y = -1000;
    mouse.isActive = false;
  }

  window.addEventListener("mousemove", handlePointerMove, { passive: true });
  window.addEventListener("mouseleave", handlePointerLeave, { passive: true });
  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.isActive = true;
      }
    },
    { passive: true },
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.isActive = true;
      }
    },
    { passive: true },
  );
  window.addEventListener("touchend", handlePointerLeave, { passive: true });

  window.addEventListener("resize", updateDimensions, { passive: true });

  function render() {
    ctx.clearRect(0, 0, width, height);

    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";
    const baseLineColor = isLight ? "255, 85, 0" : "255, 99, 33";
    const pCount = particles.length;

    let portraitRect = null;
    let isNearPortrait = false;
    let pCenterX = 0;
    let pCenterY = 0;
    let portraitRadius = 200;

    if (portraitWrapper) {
      portraitRect = portraitWrapper.getBoundingClientRect();
      pCenterX = portraitRect.left + portraitRect.width / 2;
      pCenterY = portraitRect.top + portraitRect.height / 2;
      portraitRadius = Math.max(portraitRect.width, portraitRect.height) * 0.75;

      if (mouse.isActive) {
        const margin = 120;
        if (
          mouse.x >= portraitRect.left - margin &&
          mouse.x <= portraitRect.right + margin &&
          mouse.y >= portraitRect.top - margin &&
          mouse.y <= portraitRect.bottom + margin
        ) {
          isNearPortrait = true;
        }
      }
    }

    for (let i = 0; i < pCount; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      p.pulseAngle += p.pulseSpeed;
      p.alpha = p.baseAlpha + Math.sin(p.pulseAngle) * 0.15;

      if (isNearPortrait) {
        const pdx = p.x - pCenterX;
        const pdy = p.y - pCenterY;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

        if (pdist < portraitRadius && pdist > 0) {
          const pforce = (portraitRadius - pdist) / portraitRadius;
          const pangle = Math.atan2(pdy, pdx);
          p.x += Math.cos(pangle) * pforce * 3.8;
          p.y += Math.sin(pangle) * pforce * 3.8;
          p.alpha = Math.min(1, p.alpha + pforce * 0.5);
        }
      }

      if (mouse.isActive) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const effectiveRadius = isNearPortrait ? 260 : mouse.radius;
        const forceMultiplier = isNearPortrait ? 4.2 : 1.6;

        if (dist < effectiveRadius) {
          const force = (effectiveRadius - dist) / effectiveRadius;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * forceMultiplier;
          p.y -= Math.sin(angle) * force * forceMultiplier;

          const lineAlpha =
            (1 - dist / effectiveRadius) * (isNearPortrait ? 0.75 : 0.45);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${baseLineColor}, ${lineAlpha.toFixed(2)})`;
          ctx.lineWidth = isNearPortrait ? 1.5 : 1;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${Math.max(0.1, p.alpha).toFixed(2)})`;
      ctx.shadowColor = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0.6)`;
      ctx.shadowBlur = p.radius * 3;
      ctx.fill();
      ctx.shadowBlur = 0;

      for (let j = i + 1; j < pCount; j++) {
        const p2 = particles[j];
        const dx = p2.x - p.x;
        const dy = p2.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxConnectDist = isNearPortrait ? 140 : 110;

        if (dist < maxConnectDist) {
          const lineAlpha =
            (1 - dist / maxConnectDist) * (isNearPortrait ? 0.32 : 0.18);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${baseLineColor}, ${lineAlpha.toFixed(2)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    if (!document.hidden) {
      animationFrameId = requestAnimationFrame(render);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }
  });

  updateDimensions();
  animationFrameId = requestAnimationFrame(render);
}

/* Parallax */
function initParallax() {
  const mainContainer = document.getElementById("mainContainer");
  const portraitWrapper = document.getElementById("portraitWrapper");
  const portraitGraphic = document.getElementById("portraitGraphic");
  const portraitGlow = document.getElementById("portraitGlow");
  const watermark = document.querySelector(".bg-watermark");

  if (!mainContainer) return;

  let isHoveringPortrait = false;

  const heroAssembly =
    document.getElementById("heroRightAssembly") ||
    document.querySelector(".right-content");

  if (heroAssembly) {
    heroAssembly.addEventListener("mouseenter", () => {
      isHoveringPortrait = true;
      heroAssembly.classList.add("hover-active");
      if (portraitGraphic) portraitGraphic.classList.add("hover-active");
      if (portraitGlow) portraitGlow.classList.add("hover-active");
    });

    heroAssembly.addEventListener("mouseleave", () => {
      isHoveringPortrait = false;
      heroAssembly.classList.remove("hover-active");
      if (portraitGraphic) portraitGraphic.classList.remove("hover-active");
      if (portraitGlow) portraitGlow.classList.remove("hover-active");
    });
  }

  let heroRect = null;
  let heroTargetRotateY = 0;
  let heroTargetRotateX = 0;
  let heroTargetShiftX = 0;
  let heroTargetShiftY = 0;
  let heroCurrentRotateY = 0;
  let heroCurrentRotateX = 0;
  let heroCurrentShiftX = 0;
  let heroCurrentShiftY = 0;
  let heroIsHovered = false;
  let heroRafId = null;

  function updateHeroParallax() {
    const lerp = 0.15;
    heroCurrentRotateY += (heroTargetRotateY - heroCurrentRotateY) * lerp;
    heroCurrentRotateX += (heroTargetRotateX - heroCurrentRotateX) * lerp;
    heroCurrentShiftX += (heroTargetShiftX - heroCurrentShiftX) * lerp;
    heroCurrentShiftY += (heroTargetShiftY - heroCurrentShiftY) * lerp;

    if (portraitWrapper) {
      portraitWrapper.style.setProperty(
        "--tilt-y",
        `${heroCurrentRotateY.toFixed(2)}deg`,
      );
      portraitWrapper.style.setProperty(
        "--tilt-x",
        `${heroCurrentRotateX.toFixed(2)}deg`,
      );
    }
    if (watermark) {
      watermark.style.transform = `translate(calc(-50% + ${heroCurrentShiftX.toFixed(2)}px), calc(-50% + ${heroCurrentShiftY.toFixed(2)}px))`;
    }

    const isAtRest =
      !heroIsHovered &&
      Math.abs(heroTargetRotateY - heroCurrentRotateY) < 0.02 &&
      Math.abs(heroTargetRotateX - heroCurrentRotateX) < 0.02 &&
      Math.abs(heroTargetShiftX - heroCurrentShiftX) < 0.05 &&
      Math.abs(heroTargetShiftY - heroCurrentShiftY) < 0.05;

    if (isAtRest) {
      if (portraitWrapper) {
        portraitWrapper.style.setProperty("--tilt-y", "0deg");
        portraitWrapper.style.setProperty("--tilt-x", "0deg");
      }
      if (watermark) {
        watermark.style.transform = "";
      }
      heroRafId = null;
      heroRect = null;
      heroCurrentRotateY = 0;
      heroCurrentRotateX = 0;
      heroCurrentShiftX = 0;
      heroCurrentShiftY = 0;
    } else {
      heroRafId = requestAnimationFrame(updateHeroParallax);
    }
  }

  mainContainer.addEventListener("mouseenter", () => {
    if (window.matchMedia("(hover: none)").matches) return;
    heroIsHovered = true;
    heroRect = mainContainer.getBoundingClientRect();
    if (!heroRafId) {
      heroRafId = requestAnimationFrame(updateHeroParallax);
    }
  });

  mainContainer.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(hover: none)").matches) return;
    if (!heroRect) {
      heroRect = mainContainer.getBoundingClientRect();
    }
    const x = e.clientX - heroRect.left - heroRect.width / 2;
    const y = e.clientY - heroRect.top - heroRect.height / 2;

    if (heroRect.width > 0 && heroRect.height > 0) {
      heroTargetRotateY = (x / heroRect.width) * 5;
      heroTargetRotateX = -(y / heroRect.height) * 4;
      heroTargetShiftX = (x / heroRect.width) * 12;
      heroTargetShiftY = (y / heroRect.height) * 12;
    }
  });

  mainContainer.addEventListener("mouseleave", () => {
    heroIsHovered = false;
    heroTargetRotateY = 0;
    heroTargetRotateX = 0;
    heroTargetShiftX = 0;
    heroTargetShiftY = 0;
    isHoveringPortrait = false;
    if (heroAssembly) heroAssembly.classList.remove("hover-active");
    if (portraitGraphic) portraitGraphic.classList.remove("hover-active");
    if (portraitGlow) portraitGlow.classList.remove("hover-active");
  });
}

/* Button Ripples */
function initButtonRipples() {
  if (window.__buttonRipplesInitialized) return;
  window.__buttonRipplesInitialized = true;

  const buttons = document.querySelectorAll(
    ".btn, .btn-primary, .btn-secondary, .mobile-resume-btn, .social-icon, .contact-send-btn, .exp-cert-btn",
  );

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");

      const diameter = Math.max(rect.width, rect.height);
      const radius = diameter / 2;

      ripple.style.width = ripple.style.height = `${diameter}px`;
      ripple.style.left = `${e.clientX - rect.left - radius}px`;
      ripple.style.top = `${e.clientY - rect.top - radius}px`;
      ripple.style.position = "absolute";
      ripple.style.borderRadius = "50%";
      ripple.style.background = "rgba(255, 255, 255, 0.4)";
      ripple.style.transform = "scale(0)";
      ripple.style.animation = "ripple 0.6s linear";
      ripple.style.pointerEvents = "none";

      const existingRipple = button.querySelector(".ripple");
      if (existingRipple) {
        existingRipple.remove();
      }

      ripple.classList.add("ripple");
      if (window.getComputedStyle(button).position === "static") {
        button.style.position = "relative";
      }
      button.style.overflow = "hidden";
      button.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* Ripple Keyframe */
const style = document.createElement("style");
style.textContent = `
@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);

/* Scroll Reveal */
function initScrollReveal() {
  const mainContainer = document.querySelector(".main-container");
  const scrollRoot =
    mainContainer &&
      window.getComputedStyle(mainContainer).overflowY !== "visible"
      ? mainContainer
      : null;

  const revealTargets = document.querySelectorAll(`
        .top-section > *, 
        .stats-grid, 
        .stat-col, 
        .portrait-wrapper, 
        .left-content,
        .right-content
    `);

  revealTargets.forEach((el, index) => {
    if (!el.classList.contains("reveal-on-scroll")) {
      el.classList.add("reveal-on-scroll");

      if (!el.hasAttribute("data-delay")) {
        const delay = (index % 5) + 1;
        el.setAttribute("data-delay", delay.toString());
      }
    }
  });

  const observerOptions = {
    root: scrollRoot,
    rootMargin: "0px 0px -20px 0px",
    threshold: 0.05,
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealTargets.forEach((el) => revealObserver.observe(el));

  const majorSections = document.querySelectorAll(
    "#about, #skills, #experience, #projects, #contact, .about-section, .skills-section, .experience-section, .projects-section, .contact-section",
  );

  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: scrollRoot,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.08,
    },
  );

  majorSections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      sec.classList.add("is-visible");
    } else {
      sectionObserver.observe(sec);
    }
  });

  const scaleTargets = document.querySelectorAll(
    ".about-reveal-scale, .about-reveal",
  );
  const scaleObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scaleTargets.forEach((el) => scaleObserver.observe(el));

  document
    .querySelectorAll("#projects .about-reveal, #projects .about-reveal-scale")
    .forEach((el) => {
      el.classList.add("is-visible");
    });

  const slideTargets = document.querySelectorAll(".about-reveal-slide");
  const slideObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.1,
    },
  );

  slideTargets.forEach((el) => slideObserver.observe(el));

  const timelineItems = document.querySelectorAll(".timeline-item");
  const timelineObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
        updateTimelineNodeStates();
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.15,
    },
  );

  timelineItems.forEach((item) => timelineObserver.observe(item));

  function updateTimelineNodeStates() {
    const containers = document.querySelectorAll(".timeline-items");

    containers.forEach((container) => {
      const items = container.querySelectorAll(".timeline-item");
      const trackLine = container.querySelector(".timeline-track-line");
      const progressLine = container.querySelector(".timeline-progress-line");

      if (!items.length) return;

      const viewportTrigger = window.innerHeight * 0.65;
      let activeIdx = 0;

      items.forEach((item, idx) => {
        const node = item.querySelector(".timeline-node-container");
        if (node) {
          const rect = node.getBoundingClientRect();
          if (rect.top <= viewportTrigger) {
            activeIdx = idx;
          }
        }
      });

      items.forEach((item, idx) => {
        item.classList.remove("is-active", "is-passed", "is-future");
        if (idx === activeIdx) {
          item.classList.add("is-active", "is-visible");
        } else if (idx < activeIdx) {
          item.classList.add("is-passed", "is-visible");
        } else {
          item.classList.add("is-future");
        }
      });

      if (trackLine) {
        const firstNode = items[0].querySelector(".timeline-node-container");
        const lastNode = items[items.length - 1].querySelector(
          ".timeline-node-container",
        );

        if (firstNode && lastNode) {
          const containerRect = container.getBoundingClientRect();
          const firstRect = firstNode.getBoundingClientRect();
          const lastRect = lastNode.getBoundingClientRect();

          const startY =
            firstRect.top + firstRect.height / 2 - containerRect.top;
          const totalHeight =
            lastRect.top +
            lastRect.height / 2 -
            (firstRect.top + firstRect.height / 2);

          trackLine.style.top = `${startY}px`;
          trackLine.style.height = `${totalHeight}px`;

          if (progressLine) {
            progressLine.style.top = `${startY}px`;

            const activeNode = items[activeIdx].querySelector(
              ".timeline-node-container",
            );
            if (activeNode) {
              const activeRect = activeNode.getBoundingClientRect();
              const currentHeight =
                activeRect.top +
                activeRect.height / 2 -
                (firstRect.top + firstRect.height / 2);
              progressLine.style.height = `${Math.max(0, currentHeight)}px`;
            }
          }
        }
      }
    });
  }

  let timelineTicking = false;
  function requestTimelineUpdate() {
    if (!timelineTicking) {
      timelineTicking = true;
      requestAnimationFrame(() => {
        updateTimelineNodeStates();
        timelineTicking = false;
      });
    }
  }

  window.addEventListener("scroll", requestTimelineUpdate, {
    passive: true,
  });
  const scrollContainer = document.querySelector(".main-container");
  if (scrollContainer) {
    scrollContainer.addEventListener("scroll", requestTimelineUpdate, {
      passive: true,
    });
  }
  window.addEventListener("resize", requestTimelineUpdate);

  window.triggerHeroReveal = () => {
    const topElements = document.querySelectorAll(
      ".top-section > *, .portrait-wrapper, .status-badge",
    );
    topElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("is-visible");
      }, i * 70);
    });
  };
}

/* Magnetic Buttons - STABLE HITBOX ARCHITECTURE */
function initMagneticButtons() {
  if (window.matchMedia("(hover: none)").matches) return;

  const allBtns = document.querySelectorAll(
    ".btn, .btn-primary, .btn-secondary, .mobile-resume-btn, #downloadBtn, #contactBtn, #mobileResumeBtn",
  );

  const magneticBtns = Array.from(allBtns).filter((btn) => {
    if (
      btn.id === "loadMoreProjectsBtn" ||
      btn.classList.contains("load-more-btn")
    )
      return false;
    if (
      btn.classList.contains("form-submit-btn") ||
      getClosestElement(btn, "#contactForm")
    )
      return false;
    return true;
  });

  magneticBtns.forEach((btn) => {
    let btnRect = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovered = false;
    let rafId = null;

    const children = btn.children;
    if (!children || children.length === 0) return;

    function updateMagnetic() {
      const lerp = 0.22;
      currentX += (targetX - currentX) * lerp;
      currentY += (targetY - currentY) * lerp;

      const transformStr = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.02)`;
      for (let i = 0; i < children.length; i++) {
        children[i].style.transform = transformStr;
      }

      const isAtRest =
        !isHovered &&
        Math.abs(targetX - currentX) < 0.05 &&
        Math.abs(targetY - currentY) < 0.05;

      if (isAtRest) {
        for (let i = 0; i < children.length; i++) {
          children[i].style.transform = "";
          children[i].style.transition = "";
        }
        rafId = null;
        btnRect = null;
        currentX = 0;
        currentY = 0;
      } else {
        rafId = requestAnimationFrame(updateMagnetic);
      }
    }

    btn.addEventListener("mouseenter", () => {
      isHovered = true;
      btnRect = btn.getBoundingClientRect();

      for (let i = 0; i < children.length; i++) {
        children[i].style.setProperty(
          "transition",
          "opacity 0.2s ease",
          "important",
        );
      }

      if (!rafId) {
        rafId = requestAnimationFrame(updateMagnetic);
      }
    });

    btn.addEventListener("mousemove", (e) => {
      if (!btnRect) {
        btnRect = btn.getBoundingClientRect();
      }
      const centerX = btnRect.left + btnRect.width / 2;
      const centerY = btnRect.top + btnRect.height / 2;

      targetX = (e.clientX - centerX) * 0.22;
      targetY = (e.clientY - centerY) * 0.22;
    });

    btn.addEventListener("mouseleave", () => {
      isHovered = false;
      targetX = 0;
      targetY = 0;
    });
  });
}

/* Certificates */
const certificates = [
  {
    id: "nptel-java",
    company: "NPTEL",
    title: "Java Programming",
    date: "Apr 2026",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/NPTEL Java - Certificate.pdf",
  },
  {
    id: "CodeTutor",
    company: "IIITDM Kancheepuram",
    title: "CodeTutor",
    date: "April 2026",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/CodeTutor_Intern - Ravi_Tejesh_Nagasarapu.pdf",
  },
  {
    id: "ea-software-engineering",
    company: "Electronic Arts",
    title: "Software Engineering",
    date: "February 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/EArts-Certification - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "aws-solutions-architecture",
    company: "AWS",
    title: "AWS Solutions Architecture",
    date: "July 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/AWS Solutions Architecture - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "tcs-ion-young-professional",
    company: "TCS iON",
    title: "Young Professional",
    date: "April 2025",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/TCS ION - Young Professional - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "skyscanner-software-engineering",
    company: "Skyscanner",
    title: "Software Engineering",
    date: "March 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/SkyScanner Certificate - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "verizon-cloud-computing",
    company: "Verizon",
    title: "Cloud Computing",
    date: "February 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/Verizon Cloud Computing Certification - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "mastercard-cybersecurity",
    company: "Mastercard",
    title: "Cybersecurity",
    date: "July 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/Master card Cybersecurity - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "tata-genai-data-analyst",
    company: "Tata",
    title: "GenAI Powered Data Analytics",
    date: "July 2025",
    badge: "Virtual Experience",
    badgeType: "work",
    pdf: "src/Certificates/Tata GenAI Powered Data Analytics - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "codetutor-internship",
    company: "IIITDM Kancheepuram",
    title: "CodeTutor — Software Engineer Internship",
    date: "July 2026",
    badge: "Internship",
    badgeType: "work",
    pdf: "src/Certificates/CodeTutor_Intern - Ravi_Tej esh_Nagarasaparu.pdf",
    hideFromGrid: true,
  },
  {
    id: "hp-life-leadership",
    company: "HP LIFE",
    title: "Leadership",
    date: "March 2025",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/HP LIFE - Leadership Certification - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "hp-life-business-email",
    company: "HP LIFE",
    title: "Business Email",
    date: "March 2025",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/HP LIFE - Business Email Certificate - Ravi Tejesh Nagasarapu.pdf",
  },
  {
    id: "hp-life-ai",
    company: "HP LIFE",
    title: "AI for Beginners",
    date: "March 2025",
    badge: "Certification",
    badgeType: "cert",
    pdf: "src/Certificates/HP LIFE - AI for Beginners - Ravi Tejesh Nagasarapu.pdf",
  },
];

let activeCertId = null;
let lastFocusedElement = null;

function initCertificates() {
  const grid = document.getElementById("certificatesGrid");
  if (!grid) return;

  grid.textContent = "";

  const validCertificates = certificates.filter(
    (cert) => cert && cert.id && cert.title && cert.pdf && !cert.hideFromGrid,
  );

  validCertificates.forEach((cert, index) => {
    const card = document.createElement("div");
    card.className = "certificate-card about-reveal-scale";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("data-cert-id", cert.id);
    card.setAttribute("data-delay", String((index % 4) + 1));
    card.setAttribute("aria-label", `View ${cert.title} Certificate`);

    const indicator = document.createElement("div");
    indicator.className = "cert-opened-indicator";
    indicator.id = `opened-${cert.id}`;
    indicator.textContent = "Viewing";

    const cardTop = document.createElement("div");
    cardTop.className = "cert-card-top";

    const badgeWrap = document.createElement("div");
    badgeWrap.className = "cert-company-badge";
    const companySpan = document.createElement("span");
    companySpan.className = "cert-company-name";
    companySpan.textContent = cert.company;
    badgeWrap.appendChild(companySpan);

    const typeBadge = document.createElement("span");
    typeBadge.className = `cert-badge ${cert.badgeType === "work" ? "cert-badge-work" : "cert-badge-cert"}`;
    typeBadge.textContent = cert.badge;

    cardTop.appendChild(badgeWrap);
    cardTop.appendChild(typeBadge);

    const cardMiddle = document.createElement("div");
    cardMiddle.className = "cert-card-middle";

    const titleH3 = document.createElement("h3");
    titleH3.className = "cert-title";
    titleH3.textContent = cert.title;

    const dateSpan = document.createElement("span");
    dateSpan.className = "cert-date";
    dateSpan.textContent = `Issued ${cert.date}`;

    const dateStatusRow = document.createElement("div");
    dateStatusRow.className = "cert-date-status-row";

    dateStatusRow.appendChild(dateSpan);
    dateStatusRow.appendChild(indicator);

    cardMiddle.appendChild(titleH3);
    cardMiddle.appendChild(dateStatusRow);

    const cardBottom = document.createElement("div");
    cardBottom.className = "cert-card-bottom";

    const linkText = document.createElement("div");
    linkText.className = "cert-card-link-text";
    linkText.setAttribute("data-cert-id", cert.id);

    const linkSpan = document.createElement("span");
    linkSpan.textContent = "View Certificate";

    const arrowIcon = document.createElement("i");
    arrowIcon.className = "fa-solid fa-arrow-right cert-arrow-icon";

    linkText.appendChild(linkSpan);
    linkText.appendChild(arrowIcon);
    cardBottom.appendChild(linkText);

    const cardInner = document.createElement("div");
    cardInner.className = "certificate-card-inner";

    cardInner.appendChild(cardTop);
    cardInner.appendChild(cardMiddle);
    cardInner.appendChild(cardBottom);

    card.appendChild(cardInner);

    grid.appendChild(card);
  });

  grid.setAttribute("aria-busy", "false");

  const certCards = grid.querySelectorAll(".certificate-card");

  const certObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -20px 0px",
      threshold: 0.05,
    },
  );

  certCards.forEach((card) => {
    certObserver.observe(card);
    const certId = card.getAttribute("data-cert-id");

    const triggerOpen = (e) => {
      const found = validCertificates.find((c) => c.id === certId);
      if (found) {
        createRippleEffect(e, card);
        openCertModal(found, card);
      }
    };

    card.addEventListener("click", (e) => {
      triggerOpen(e);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen(e);
      }
    });
  });

  const certModal = document.getElementById("certModal");
  const closeBtn = document.getElementById("certModalCloseBtn");

  const zoomOutBtn = document.getElementById("certZoomOutBtn");
  const zoomInBtn = document.getElementById("certZoomInBtn");
  const zoomResetBtn = document.getElementById("certZoomResetBtn");
  const minimizeBtn = document.getElementById("certModalMinimizeBtn");
  const restoreBtn = document.getElementById("certRestoreBtn");
  const restoreTrigger = document.getElementById("certMinimizedRestoreTrigger");
  const closeMinimizedBtn = document.getElementById("certCloseMinimizedBtn");

  if (closeBtn) closeBtn.addEventListener("click", closeCertModal);

  if (zoomOutBtn) zoomOutBtn.addEventListener("click", zoomPdfOut);
  if (zoomInBtn) zoomInBtn.addEventListener("click", zoomPdfIn);
  if (zoomResetBtn) zoomResetBtn.addEventListener("click", resetPdfZoom);
  if (minimizeBtn) minimizeBtn.addEventListener("click", minimizeCertModal);
  if (restoreBtn) restoreBtn.addEventListener("click", restoreCertModal);
  if (restoreTrigger)
    restoreTrigger.addEventListener("click", restoreCertModal);
  if (closeMinimizedBtn)
    closeMinimizedBtn.addEventListener("click", closeCertModal);

  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) {
        closeCertModal();
      }
    });
  }

  document.addEventListener(
    "keydown",
    (e) => {
      if (!certModal || !certModal.classList.contains("is-open")) return;

      if (e.key === "Escape") {
        closeCertModal();
      } else if (
        (e.key === "a" || e.key === "A" || e.code === "KeyA") &&
        (e.ctrlKey || e.metaKey)
      ) {
        const target = e.target;
        if (
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable)
        ) {
          return;
        }

        const canvasWrapper = document.getElementById("certCanvasWrapper");
        if (!canvasWrapper) return;

        const isSelectionInPdf = () => {
          const activeEl = document.activeElement;
          if (activeEl && canvasWrapper.contains(activeEl)) return true;

          const sel = window.getSelection();
          if (!sel || sel.rangeCount === 0) return false;

          const anchor = sel.anchorNode;
          const focus = sel.focusNode;

          if (anchor) {
            const anchorElem =
              anchor.nodeType === Node.TEXT_NODE
                ? anchor.parentElement
                : anchor;
            if (anchorElem && canvasWrapper.contains(anchorElem)) return true;
          }

          if (focus) {
            const focusElem =
              focus.nodeType === Node.TEXT_NODE ? focus.parentElement : focus;
            if (focusElem && canvasWrapper.contains(focusElem)) return true;
          }

          return false;
        };

        if (!isSelectionInPdf()) {
          return;
        }

        const textLayers = Array.from(
          canvasWrapper.querySelectorAll(".textLayer"),
        );

        e.preventDefault();

        if (textLayers.length === 0) return;

        const getFirstTextNode = (node) => {
          if (!node) return null;
          if (
            node.nodeType === Node.TEXT_NODE &&
            node.nodeValue &&
            node.nodeValue.trim().length > 0
          ) {
            return node;
          }
          for (let i = 0; i < node.childNodes.length; i++) {
            const found = getFirstTextNode(node.childNodes[i]);
            if (found) return found;
          }
          return null;
        };

        const getLastTextNode = (node) => {
          if (!node) return null;
          if (
            node.nodeType === Node.TEXT_NODE &&
            node.nodeValue &&
            node.nodeValue.trim().length > 0
          ) {
            return node;
          }
          for (let i = node.childNodes.length - 1; i >= 0; i--) {
            const found = getLastTextNode(node.childNodes[i]);
            if (found) return found;
          }
          return null;
        };

        const firstLayer = textLayers[0];
        const lastLayer = textLayers[textLayers.length - 1];

        const firstText = getFirstTextNode(firstLayer);
        const lastText = getLastTextNode(lastLayer);

        const range = document.createRange();
        if (firstText && lastText) {
          range.setStart(firstText, 0);
          range.setEnd(lastText, lastText.nodeValue.length);
        } else {
          range.setStartBefore(firstLayer);
          range.setEndAfter(lastLayer);
        }

        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } else if (e.key === "Tab") {
        const focusableElements = certModal.querySelectorAll(
          'a[href], button, iframe, [tabindex="0"]',
        );
        if (!focusableElements.length) return;

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    },
    { passive: false },
  );

  let isSelectAllClampActive = false;
  document.addEventListener("selectionchange", () => {
    const certModal = document.getElementById("certModal");
    if (!certModal || !certModal.classList.contains("is-open")) return;
    if (isSelectAllClampActive) return;

    const canvasWrapper = document.getElementById("certCanvasWrapper");
    if (!canvasWrapper) return;

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;

    const anchorNode = sel.anchorNode;
    const focusNode = sel.focusNode;
    if (!anchorNode || !focusNode) return;

    const getElem = (node) =>
      node.nodeType === Node.TEXT_NODE ? node.parentElement : node;

    const anchorElem = getElem(anchorNode);
    const focusElem = getElem(focusNode);

    const isAnchorInPdf = anchorElem && canvasWrapper.contains(anchorElem);

    // If anchor is inside PDF, this is a normal user touch/mouse drag selection.
    // NEVER interfere with normal selection!
    if (isAnchorInPdf) return;

    // If anchor is outside PDF while modal is open, native "Select All" was triggered.
    // Clamp selection to PDF text layers only.
    const textLayers = Array.from(canvasWrapper.querySelectorAll(".textLayer"));
    if (textLayers.length === 0) return;

    const getFirstTextNode = (node) => {
      if (!node) return null;
      if (
        node.nodeType === Node.TEXT_NODE &&
        node.nodeValue &&
        node.nodeValue.trim().length > 0
      ) {
        return node;
      }
      for (let i = 0; i < node.childNodes.length; i++) {
        const found = getFirstTextNode(node.childNodes[i]);
        if (found) return found;
      }
      return null;
    };

    const getLastTextNode = (node) => {
      if (!node) return null;
      if (
        node.nodeType === Node.TEXT_NODE &&
        node.nodeValue &&
        node.nodeValue.trim().length > 0
      ) {
        return node;
      }
      for (let i = node.childNodes.length - 1; i >= 0; i--) {
        const found = getLastTextNode(node.childNodes[i]);
        if (found) return found;
      }
      return null;
    };

    const firstLayer = textLayers[0];
    const lastLayer = textLayers[textLayers.length - 1];

    const firstText = getFirstTextNode(firstLayer);
    const lastText = getLastTextNode(lastLayer);

    const range = document.createRange();
    if (firstText && lastText) {
      range.setStart(firstText, 0);
      range.setEnd(lastText, lastText.nodeValue.length);
    } else {
      range.setStartBefore(firstLayer);
      range.setEndAfter(lastLayer);
    }

    isSelectAllClampActive = true;
    sel.removeAllRanges();
    sel.addRange(range);
    setTimeout(() => {
      isSelectAllClampActive = false;
    }, 50);
  });
}

function createRippleEffect(e, card) {
  const rect = card.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "cert-ripple-effect";

  const size = Math.max(rect.width, rect.height);
  const x = e.clientX
    ? e.clientX - rect.left - size / 2
    : rect.width / 2 - size / 2;
  const y = e.clientY
    ? e.clientY - rect.top - size / 2
    : rect.height / 2 - size / 2;

  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  card.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

let pdfJsLoadPromise = null;

function loadPdfJs() {
  if (typeof pdfjsLib !== "undefined") {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    return Promise.resolve(pdfjsLib);
  }

  if (pdfJsLoadPromise) {
    return pdfJsLoadPromise;
  }

  pdfJsLoadPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[data-pdfjs-loader="true"]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => {
        if (typeof pdfjsLib === "undefined") {
          reject(new Error("PDF.js loaded but pdfjsLib is unavailable."));
          return;
        }

        pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

        resolve(pdfjsLib);
      });

      existingScript.addEventListener("error", () => {
        reject(new Error("Failed to load PDF.js."));
      });

      return;
    }

    const script = document.createElement("script");

    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";

    script.async = true;
    script.dataset.pdfjsLoader = "true";

    script.onload = () => {
      if (typeof pdfjsLib === "undefined") {
        reject(new Error("PDF.js loaded but pdfjsLib is unavailable."));
        return;
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      resolve(pdfjsLib);
    };

    script.onerror = () => {
      reject(new Error("Failed to load PDF.js."));
    };

    document.head.appendChild(script);
  });

  return pdfJsLoadPromise;
}

let currentPdfRenderSeq = 0;
let currentPdfZoom = 1.0;

async function renderPageTextLayer(page, viewport, textLayerDiv, seq) {
  if (!textLayerDiv) return;
  textLayerDiv.innerHTML = "";
  textLayerDiv.style.width = `${viewport.width}px`;
  textLayerDiv.style.height = `${viewport.height}px`;
  textLayerDiv.style.setProperty("--scale-factor", viewport.scale);

  try {
    const textContent = await page.getTextContent();
    if (seq !== currentPdfRenderSeq) return;

    if (typeof pdfjsLib.renderTextLayer === "function") {
      textLayerDiv.innerHTML = "";
      const renderTask = pdfjsLib.renderTextLayer({
        textContent: textContent,
        container: textLayerDiv,
        viewport: viewport,
      });
      if (renderTask && renderTask.promise) {
        await renderTask.promise;
      }
    } else if (typeof pdfjsLib.TextLayer === "function") {
      textLayerDiv.innerHTML = "";
      const textLayer = new pdfjsLib.TextLayer({
        textContentSource: textContent,
        container: textLayerDiv,
        viewport: viewport,
      });
      if (textLayer.render) {
        await textLayer.render();
      }
    }

    if (seq === currentPdfRenderSeq) {
      sortTextLayerSpans(textLayerDiv);
    }
  } catch (textErr) {
    console.warn("Text layer rendering failed:", textErr);
  }
}

function sortTextLayerSpans(textLayerDiv) {
  if (!textLayerDiv) return;
  const children = Array.from(textLayerDiv.children);
  if (children.length <= 1) return;

  const endOfContent = children.find(
    (c) => c.classList && c.classList.contains("endOfContent"),
  );
  const spans = children.filter(
    (c) => c !== endOfContent && c.tagName === "SPAN",
  );
  if (spans.length <= 1) return;

  const containerRect = textLayerDiv.getBoundingClientRect();
  if (!containerRect.width || !containerRect.height) return;

  // 1. Gather all span geometries using exact post-transform bounding rects
  const items = spans.map((span, originalIdx) => {
    const rect = span.getBoundingClientRect();
    const top = rect.top - containerRect.top;
    const left = rect.left - containerRect.left;
    const height = Math.max(1, rect.height || span.offsetHeight || 12);
    const width = Math.max(1, rect.width || span.offsetWidth || 10);
    const bottom = top + height;
    const right = left + width;
    const centerY = top + height / 2;
    const centerX = left + width / 2;
    return {
      span,
      top,
      left,
      bottom,
      right,
      height,
      width,
      centerY,
      centerX,
      originalIdx,
    };
  });

  // 2. Sort items initially by top position (primary) then left position (secondary)
  items.sort((a, b) => {
    if (Math.abs(a.top - b.top) > 2) {
      return a.top - b.top;
    }
    return a.left - b.left;
  });

  // 3. Group items into distinct visual lines based on vertical bounding box overlap
  const visualLines = [];

  for (const item of items) {
    let bestLine = null;
    let bestOverlap = 0;

    for (const line of visualLines) {
      const overlapTop = Math.max(item.top, line.top);
      const overlapBottom = Math.min(item.bottom, line.bottom);
      const overlapY = overlapBottom - overlapTop;

      if (overlapY > 0) {
        const minH = Math.min(item.height, line.avgHeight);
        if (overlapY >= 0.35 * minH) {
          if (overlapY > bestOverlap) {
            bestOverlap = overlapY;
            bestLine = line;
          }
        }
      }
    }

    if (bestLine) {
      bestLine.items.push(item);
      bestLine.top = Math.min(bestLine.top, item.top);
      bestLine.bottom = Math.max(bestLine.bottom, item.bottom);
      bestLine.left = Math.min(bestLine.left, item.left);
      bestLine.right = Math.max(bestLine.right, item.right);
      bestLine.sumHeight += item.height;
      bestLine.avgHeight = bestLine.sumHeight / bestLine.items.length;
      bestLine.centerY = (bestLine.top + bestLine.bottom) / 2;
    } else {
      visualLines.push({
        items: [item],
        top: item.top,
        bottom: item.bottom,
        left: item.left,
        right: item.right,
        sumHeight: item.height,
        avgHeight: item.height,
        centerY: item.centerY,
      });
    }
  }

  // 4. For each visual line, sort its items strictly left-to-right
  for (const line of visualLines) {
    line.items.sort((a, b) => {
      if (Math.abs(a.left - b.left) > 2) {
        return a.left - b.left;
      }
      return a.originalIdx - b.originalIdx;
    });
  }

  // 5. Detect if the page has multi-column streams (e.g. 2-column layout)
  let isMultiColumn = false;
  let columnSplitX = 0;

  if (visualLines.length >= 6) {
    const minLeft = Math.min(...items.map((i) => i.left));
    const maxRight = Math.max(...items.map((i) => i.right));
    const contentWidth = maxRight - minLeft;

    if (contentWidth > 200) {
      const candidateX = minLeft + contentWidth * 0.5;
      const leftSpans = items.filter((i) => i.right < candidateX - 10);
      const rightSpans = items.filter((i) => i.left > candidateX + 10);

      if (leftSpans.length >= 4 && rightSpans.length >= 4) {
        let verticalOverlapCount = 0;
        for (const l of leftSpans) {
          if (rightSpans.some((r) => Math.abs(l.centerY - r.centerY) < 15)) {
            verticalOverlapCount++;
          }
        }
        if (verticalOverlapCount >= 3) {
          isMultiColumn = true;
          columnSplitX = candidateX;
        }
      }
    }
  }

  // 6. Flatten sorted items into final reading order
  const finalSortedSpans = [];

  if (isMultiColumn) {
    const leftColumnLines = [];
    const rightColumnLines = [];
    const fullWidthLines = [];

    for (const line of visualLines) {
      const lineIsLeft = line.right <= columnSplitX + 15;
      const lineIsRight = line.left >= columnSplitX - 15;

      if (lineIsLeft) {
        leftColumnLines.push(line);
      } else if (lineIsRight) {
        rightColumnLines.push(line);
      } else {
        fullWidthLines.push(line);
      }
    }

    const sortByTop = (lines) => lines.sort((a, b) => a.top - b.top);
    sortByTop(leftColumnLines);
    sortByTop(rightColumnLines);
    sortByTop(fullWidthLines);

    const topFullWidth = fullWidthLines.filter(
      (l) =>
        l.bottom <=
        Math.min(
          leftColumnLines[0]?.top ?? Infinity,
          rightColumnLines[0]?.top ?? Infinity,
        ),
    );
    const bottomFullWidth = fullWidthLines.filter(
      (l) => !topFullWidth.includes(l),
    );

    const orderedLines = [
      ...topFullWidth,
      ...leftColumnLines,
      ...rightColumnLines,
      ...bottomFullWidth,
    ];

    for (const line of orderedLines) {
      for (const item of line.items) {
        finalSortedSpans.push(item.span);
      }
    }
  } else {
    visualLines.sort((a, b) => a.top - b.top);

    for (const line of visualLines) {
      for (const item of line.items) {
        finalSortedSpans.push(item.span);
      }
    }
  }

  // 7. Check if DOM order actually needs reordering
  let needsReorder = false;
  for (let i = 0; i < spans.length; i++) {
    if (spans[i] !== finalSortedSpans[i]) {
      needsReorder = true;
      break;
    }
  }

  if (!needsReorder) return;

  // 8. Apply sorted order to DOM tree
  const fragment = document.createDocumentFragment();
  finalSortedSpans.forEach((span) => fragment.appendChild(span));
  if (endOfContent) {
    fragment.appendChild(endOfContent);
  }
  textLayerDiv.appendChild(fragment);
}

function scrollToPdfPage(pageNum) {
  const canvasWrapper = document.getElementById("certCanvasWrapper");
  if (!canvasWrapper) return;
  const targetContainer = canvasWrapper.querySelector(
    `.pdf-page-container[data-page-num="${pageNum}"]`,
  );
  if (targetContainer) {
    targetContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

async function renderPageAnnotationLayer(
  page,
  viewport,
  annotationLayerDiv,
  pdfDoc,
  seq,
) {
  if (!annotationLayerDiv) return;
  annotationLayerDiv.innerHTML = "";
  annotationLayerDiv.style.width = `${viewport.width}px`;
  annotationLayerDiv.style.height = `${viewport.height}px`;

  try {
    const annotations = await page.getAnnotations();
    if (seq !== currentPdfRenderSeq) return;

    if (!annotations || annotations.length === 0) return;

    for (const annotation of annotations) {
      if (seq !== currentPdfRenderSeq) return;

      const isLink =
        annotation.subtype === "Link" ||
        (typeof pdfjsLib !== "undefined" &&
          pdfjsLib.AnnotationType &&
          annotation.annotationType === pdfjsLib.AnnotationType.LINK);

      if (!isLink || !annotation.rect) continue;

      const rect = viewport.convertToViewportRectangle(annotation.rect);
      const left = Math.min(rect[0], rect[2]);
      const top = Math.min(rect[1], rect[3]);
      const width = Math.abs(rect[2] - rect[0]);
      const height = Math.abs(rect[3] - rect[1]);

      if (width <= 0 || height <= 0) continue;

      let rawUrl = annotation.url || annotation.uri || annotation.unsafeUrl;
      let dest = annotation.dest;

      if (rawUrl && typeof rawUrl === "string") {
        rawUrl = rawUrl.trim();
        if (/^(https?:\/\/|mailto:)/i.test(rawUrl)) {
          const linkEl = document.createElement("a");
          linkEl.className = "pdf-annotation-link";
          linkEl.href = rawUrl;
          linkEl.target = "_blank";
          linkEl.rel = "noopener noreferrer";
          linkEl.style.left = `${left}px`;
          linkEl.style.top = `${top}px`;
          linkEl.style.width = `${width}px`;
          linkEl.style.height = `${height}px`;

          const titleText =
            annotation.title || annotation.contents || `Open ${rawUrl}`;
          linkEl.title = titleText;
          linkEl.setAttribute("aria-label", titleText);

          linkEl.addEventListener("click", (e) => {
            e.stopPropagation();
          });

          annotationLayerDiv.appendChild(linkEl);
        }
      } else if (dest) {
        let targetPageNum = null;
        if (typeof dest === "number") {
          targetPageNum = dest;
        } else if (typeof dest === "string" && pdfDoc) {
          try {
            const explicitDest = await pdfDoc.getDestination(dest);
            if (explicitDest && explicitDest[0]) {
              const pageIndex = await pdfDoc.getPageIndex(explicitDest[0]);
              targetPageNum = pageIndex + 1;
            }
          } catch (destErr) {
            console.warn("Failed to resolve named destination:", destErr);
          }
        } else if (Array.isArray(dest) && dest[0] && pdfDoc) {
          try {
            const pageIndex = await pdfDoc.getPageIndex(dest[0]);
            targetPageNum = pageIndex + 1;
          } catch (destErr) {
            console.warn("Failed to resolve array destination:", destErr);
          }
        }

        if (targetPageNum) {
          const linkEl = document.createElement("a");
          linkEl.className = "pdf-annotation-link";
          linkEl.href = "#";
          linkEl.style.left = `${left}px`;
          linkEl.style.top = `${top}px`;
          linkEl.style.width = `${width}px`;
          linkEl.style.height = `${height}px`;

          const titleText = `Go to page ${targetPageNum}`;
          linkEl.title = titleText;
          linkEl.setAttribute("aria-label", titleText);

          linkEl.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            scrollToPdfPage(targetPageNum);
          });

          annotationLayerDiv.appendChild(linkEl);
        }
      }
    }
  } catch (annotErr) {
    console.warn("Annotation layer rendering failed:", annotErr);
  }
}

async function renderPageAtCurrentZoom(container, seq) {
  const page = container.pdfPage;
  const pdfDoc = container.pdfDoc;
  const baseScale = container.baseScale;
  if (!page || !baseScale) return;

  const renderScale = baseScale * currentPdfZoom;
  const viewport = page.getViewport({ scale: renderScale });

  const canvas = container.querySelector(".pdf-page-canvas");
  const textLayerDiv = container.querySelector(".textLayer");
  const annotationLayerDiv = container.querySelector(".pdf-annotation-layer");

  if (canvas) {
    const dpr = window.devicePixelRatio || 1;
    let outputScale = Math.min(dpr, 2.0);

    if (viewport.width * outputScale > 8192) {
      outputScale = 8192 / viewport.width;
    }
    if (viewport.height * outputScale > 8192) {
      outputScale = Math.min(outputScale, 8192 / viewport.height);
    }
    outputScale = Math.max(outputScale, 1.0);

    const offscreenCanvas = document.createElement("canvas");
    offscreenCanvas.width = Math.floor(viewport.width * outputScale);
    offscreenCanvas.height = Math.floor(viewport.height * outputScale);
    const offContext = offscreenCanvas.getContext("2d");

    const renderContext = {
      canvasContext: offContext,
      transform:
        outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null,
      viewport: viewport,
    };

    try {
      await page.render(renderContext).promise;
      if (seq !== currentPdfRenderSeq) return;

      canvas.width = offscreenCanvas.width;
      canvas.height = offscreenCanvas.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(offscreenCanvas, 0, 0);
    } catch (renderErr) {
      console.warn("High-res render error:", renderErr);
    }
  }

  if (textLayerDiv) {
    await renderPageTextLayer(page, viewport, textLayerDiv, seq);
  }

  if (annotationLayerDiv) {
    await renderPageAnnotationLayer(
      page,
      viewport,
      annotationLayerDiv,
      pdfDoc,
      seq,
    );
  }
}

function applyPdfZoom() {
  const canvasWrapper = document.getElementById("certCanvasWrapper");
  const zoomLevelEl = document.getElementById("certZoomLevel");
  const zoomOutBtn = document.getElementById("certZoomOutBtn");
  const zoomInBtn = document.getElementById("certZoomInBtn");

  if (zoomLevelEl) {
    zoomLevelEl.textContent = `${Math.round(currentPdfZoom * 100)}%`;
  }

  if (zoomOutBtn) zoomOutBtn.disabled = currentPdfZoom <= 0.25;
  if (zoomInBtn) zoomInBtn.disabled = currentPdfZoom >= 5.0;

  if (canvasWrapper) {
    const seq = ++currentPdfRenderSeq;
    const containers = canvasWrapper.querySelectorAll(".pdf-page-container");
    containers.forEach((container) => {
      const baseW = parseFloat(container.dataset.baseWidth);
      const baseH = parseFloat(container.dataset.baseHeight);
      if (baseW && baseH) {
        const targetW = Math.floor(baseW * currentPdfZoom);
        const targetH = Math.floor(baseH * currentPdfZoom);
        container.style.setProperty("width", `${targetW}px`, "important");
        container.style.setProperty("height", `${targetH}px`, "important");

        const canvas = container.querySelector(".pdf-page-canvas");
        if (canvas) {
          canvas.style.setProperty("width", `${targetW}px`, "important");
          canvas.style.setProperty("height", `${targetH}px`, "important");
          canvas.style.setProperty("max-width", "none", "important");
        }

        const textLayer = container.querySelector(".textLayer");
        if (textLayer) {
          textLayer.style.setProperty("width", `${targetW}px`, "important");
          textLayer.style.setProperty("height", `${targetH}px`, "important");
        }

        const annotationLayer = container.querySelector(
          ".pdf-annotation-layer",
        );
        if (annotationLayer) {
          annotationLayer.style.setProperty(
            "width",
            `${targetW}px`,
            "important",
          );
          annotationLayer.style.setProperty(
            "height",
            `${targetH}px`,
            "important",
          );
        }
      }
      renderPageAtCurrentZoom(container, seq);
    });
  }
}

function zoomPdfIn() {
  if (currentPdfZoom < 5.0) {
    currentPdfZoom = Math.min(5.0, +(currentPdfZoom + 0.25).toFixed(2));
    applyPdfZoom();
  }
}

function zoomPdfOut() {
  if (currentPdfZoom > 0.25) {
    currentPdfZoom = Math.max(0.25, +(currentPdfZoom - 0.25).toFixed(2));
    applyPdfZoom();
  }
}

function resetPdfZoom() {
  currentPdfZoom = 1.0;
  applyPdfZoom();
}

function minimizeCertModal() {
  const certModal = document.getElementById("certModal");
  const minBadge = document.getElementById("certMinimizedBadge");
  const minTitle = document.getElementById("certMinimizedTitle");
  const companyEl = document.getElementById("certModalCompany");
  const titleEl = document.getElementById("certModalTitle");

  if (!certModal) return;

  certModal.classList.remove("is-open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.body.classList.remove("cert-modal-open");

  if (minTitle) {
    const comp = companyEl ? companyEl.textContent : "";
    const title = titleEl ? titleEl.textContent : "Certificate";
    minTitle.textContent = comp ? `${comp} - ${title}` : title;
  }

  if (minBadge) {
    minBadge.style.display = "flex";
    void minBadge.offsetWidth;
    minBadge.classList.add("is-visible");
  }
}

function restoreCertModal() {
  const certModal = document.getElementById("certModal");
  const minBadge = document.getElementById("certMinimizedBadge");

  if (minBadge) {
    minBadge.classList.remove("is-visible");
    setTimeout(() => {
      if (!minBadge.classList.contains("is-visible")) {
        minBadge.style.display = "none";
      }
    }, 300);
  }

  if (certModal) {
    certModal.classList.add("is-open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.body.classList.add("cert-modal-open");
  }
}

async function renderPdfInModal(pdfPath) {
  const loadingEl = document.getElementById("certPdfLoading");
  const errorEl = document.getElementById("certPdfError");
  const canvasWrapper = document.getElementById("certCanvasWrapper");
  const errorLink = document.getElementById("certDownloadFallback");
  const modalBody = document.querySelector(".cert-modal-body");

  if (!loadingEl || !canvasWrapper) return;

  const thisSeq = ++currentPdfRenderSeq;

  const cleanUrl = encodeURI(decodeURI(pdfPath));

  canvasWrapper.textContent = "";
  loadingEl.style.display = "flex";
  if (errorEl) errorEl.style.display = "none";
  canvasWrapper.style.display = "none";
  if (modalBody) {
    modalBody.classList.remove("has-iframe-fallback");
    modalBody.scrollTop = 0;
    modalBody.scrollLeft = 0;
  }
  if (errorLink) {
    errorLink.href = cleanUrl;
    errorLink.target = "_blank";
  }

  function renderIframeViewer(url) {
    if (thisSeq !== currentPdfRenderSeq) return;
    loadingEl.style.display = "none";
    if (errorEl) errorEl.style.display = "none";
    canvasWrapper.style.display = "block";
    canvasWrapper.textContent = "";

    if (modalBody) {
      modalBody.classList.add("has-iframe-fallback");
    }

    const iframe = document.createElement("iframe");
    iframe.src = `${url}#toolbar=0&navpanes=0&view=FitH`;
    iframe.className = "pdf-iframe-embed";
    iframe.style.cssText =
      "width: 100%; height: 100%; min-height: 100%; border: none; background: #ffffff; display: block;";
    iframe.title = "Certificate PDF Viewer";

    canvasWrapper.appendChild(iframe);
  }

  try {
    let pdfJs;
    try {
      pdfJs = await loadPdfJs();
    } catch (pdfJsError) {
      console.warn("PDF.js failed to load. Using iframe fallback:", pdfJsError);
      renderIframeViewer(cleanUrl);
      return;
    }

    let pdfData = null;
    try {
      const response = await fetch(cleanUrl);
      if (response.ok) {
        pdfData = await response.arrayBuffer();
      }
    } catch (fetchErr) {
      console.warn("ArrayBuffer fetch fallback:", fetchErr);
    }

    const loadingTask = pdfData
      ? pdfJs.getDocument({
        data: pdfData,
        cMapUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/",
        cMapPacked: true,
      })
      : pdfJs.getDocument({
        url: cleanUrl,
        cMapUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/",
        cMapPacked: true,
      });

    const pdf = await loadingTask.promise;

    if (thisSeq !== currentPdfRenderSeq) return;

    loadingEl.style.display = "none";
    canvasWrapper.style.display = "flex";

    const container = document.querySelector(".cert-modal-body");
    const availableWidth = container
      ? Math.max(container.clientWidth - 48, 280)
      : 800;

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      if (thisSeq !== currentPdfRenderSeq) return;

      const page = await pdf.getPage(pageNum);
      const unscaledViewport = page.getViewport({ scale: 1 });

      let scale = availableWidth / unscaledViewport.width;
      if (scale > 2.0) scale = 2.0;
      if (scale < 0.3) scale = 0.3;

      const viewport = page.getViewport({ scale: scale });

      const pageContainer = document.createElement("div");
      pageContainer.className = "pdf-page-container";
      pageContainer.setAttribute("data-page-num", pageNum);

      const baseWidth = Math.floor(viewport.width);
      const baseHeight = Math.floor(viewport.height);

      pageContainer.dataset.baseWidth = baseWidth;
      pageContainer.dataset.baseHeight = baseHeight;
      pageContainer.pdfPage = page;
      pageContainer.pdfDoc = pdf;
      pageContainer.baseScale = scale;

      const canvas = document.createElement("canvas");
      canvas.className = "pdf-page-canvas";

      const textLayerDiv = document.createElement("div");
      textLayerDiv.className = "textLayer";

      const annotationLayerDiv = document.createElement("div");
      annotationLayerDiv.className = "pdf-annotation-layer";

      pageContainer.appendChild(canvas);
      pageContainer.appendChild(textLayerDiv);
      pageContainer.appendChild(annotationLayerDiv);

      canvasWrapper.appendChild(pageContainer);
    }

    if (thisSeq === currentPdfRenderSeq) {
      applyPdfZoom();
    }
  } catch (err) {
    console.warn(
      "Canvas rendering failed, switching to native iframe viewer:",
      err,
    );
    if (thisSeq === currentPdfRenderSeq) {
      renderIframeViewer(cleanUrl);
    }
  }
}

function openCertModal(cert, cardElement) {
  const certModal = document.getElementById("certModal");
  const companyEl = document.getElementById("certModalCompany");
  const titleEl = document.getElementById("certModalTitle");
  const dateEl = document.getElementById("certModalDate");
  const openNewTabBtn = document.getElementById("certModalOpenNewTab");
  const minBadge = document.getElementById("certMinimizedBadge");

  if (!certModal) return;

  if (minBadge) {
    minBadge.classList.remove("is-visible");
    minBadge.style.display = "none";
  }

  currentPdfZoom = 1.0;
  applyPdfZoom();

  lastFocusedElement = document.activeElement;

  document
    .querySelectorAll(".certificate-card")
    .forEach((c) => c.classList.remove("is-active-cert"));
  if (cardElement) {
    cardElement.classList.add("is-active-cert");
  }
  activeCertId = cert.id;

  if (companyEl)
    companyEl.textContent =
      cert.company || (cert.isResume ? "Curriculum Vitae" : "Document");
  if (titleEl)
    titleEl.textContent =
      cert.title ||
      (cert.isResume ? "Ravi Tejesh Nagasarapu - Resume / CV" : "Certificate");
  if (dateEl) {
    if (cert.date) {
      dateEl.textContent = `Issued ${cert.date}`;
      dateEl.style.display = "inline";
    } else {
      dateEl.style.display = "none";
    }
  }

  const rawPdfPath = cert.pdf || "#";
  const cleanPdfUrl = encodeURI(decodeURI(rawPdfPath));
  const fileName =
    cert.fileName || rawPdfPath.split("/").pop() || `${cert.title}.pdf`;

  if (openNewTabBtn) {
    openNewTabBtn.href = cleanPdfUrl;
    openNewTabBtn.target = "_blank";
    openNewTabBtn.rel = "noopener noreferrer";
  }

  const triggerBlobDownload = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    try {
      const resp = await fetch(cleanPdfUrl);
      if (!resp.ok) throw new Error("Fetch failed");
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      const fallbackLink = document.createElement("a");
      fallbackLink.href = cleanPdfUrl;
      fallbackLink.download = fileName;
      fallbackLink.target = "_blank";
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }
  };

  const toolbarDownloadBtn = document.getElementById("certToolbarDownloadBtn");
  if (toolbarDownloadBtn) {
    toolbarDownloadBtn.title = cert.isResume ? "Download CV" : "Download PDF";
    toolbarDownloadBtn.setAttribute(
      "aria-label",
      cert.isResume ? "Download CV" : "Download PDF",
    );
    toolbarDownloadBtn.onclick = triggerBlobDownload;
  }

  certModal.classList.add("is-open");
  certModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
  document.body.classList.add("cert-modal-open");

  renderPdfInModal(cleanPdfUrl);

  const closeBtn = document.getElementById("certModalCloseBtn");
  if (closeBtn) {
    setTimeout(() => closeBtn.focus(), 100);
  }
}

function closeCertModal() {
  const certModal = document.getElementById("certModal");
  const canvasWrapper = document.getElementById("certCanvasWrapper");
  const minBadge = document.getElementById("certMinimizedBadge");

  if (minBadge) {
    minBadge.classList.remove("is-visible");
    minBadge.style.display = "none";
  }

  if (!certModal) return;

  currentPdfRenderSeq++;
  if (canvasWrapper) {
    canvasWrapper.textContent = "";
    canvasWrapper.style.display = "none";
  }

  certModal.classList.remove("is-open");
  certModal.setAttribute("aria-hidden", "true");

  document
    .querySelectorAll(".certificate-card")
    .forEach((c) => c.classList.remove("is-active-cert"));
  activeCertId = null;

  document.body.style.overflow = "";
  document.body.classList.remove("cert-modal-open");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* Hero Scroll Parallax */
function initHeroParallaxOnScroll() {
  const heroLeft = document.querySelector(".left-content");
  const heroRight =
    document.getElementById("heroRightAssembly") ||
    document.querySelector(".right-content");
  const heroWatermark = document.querySelector(".bg-watermark");
  const heroSection =
    document.querySelector(".hero-section") ||
    document.querySelector(".hero-assembly") ||
    document.querySelector(".main-container");

  if (!heroSection) return;

  let ticking = false;

  const updateParallax = () => {
    if (window.innerWidth <= 1024) {
      if (heroLeft) {
        heroLeft.style.transform = "";
        heroLeft.style.opacity = "";
      }
      if (heroRight) {
        heroRight.style.transform = "";
        heroRight.style.opacity = "";
      }
      if (heroWatermark) {
        heroWatermark.style.transform = "";
      }
      return;
    }

    const scrollY = window.scrollY;
    const heroHeight = heroSection.offsetHeight || 800;

    if (scrollY <= heroHeight + 100) {
      if (heroLeft) {
        heroLeft.style.transform = `translateY(${scrollY * 0.14}px)`;
        heroLeft.style.opacity = Math.max(0, (1 - scrollY / 650).toFixed(2));
      }
      if (heroRight) {
        heroRight.style.transform = `translateY(${scrollY * 0.26}px)`;
        heroRight.style.opacity = Math.max(0, (1 - scrollY / 700).toFixed(2));
      }
      if (heroWatermark) {
        heroWatermark.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.08}px))`;
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener("resize", updateParallax, { passive: true });
}

function initHeroClickFeedback() {
  const heroContainer =
    document.querySelector(".hero-section") ||
    document.querySelector(".hero-assembly") ||
    document.querySelector(".main-container");
  if (!heroContainer) return;

  heroContainer.addEventListener("click", (e) => {
    if (
      getClosestElement(
        e.target,
        "a, button, input, textarea, select, .project-card, .cert-card",
      )
    )
      return;

    const rect = heroContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.className = "hero-click-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    heroContainer.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 650);
  });
}

/* Projects */
const projectsData = [
  {
    id: "vidforge",
    title: "VidForge - Java Powered YouTube Media Downloader",
    category: "Backend",
    description:
      "Java-based YouTube media downloader with yt-dlp and FFmpeg integration, download session management, live progress updates through Server-Sent Events, retry handling, cancellation, and a browser-based interface.",
    extendedDescription:
      "Built a Java-based media downloading application that orchestrates yt-dlp and FFmpeg through a structured backend pipeline. The system handles download requests, URL validation, metadata extraction, media configuration, external process execution, real-time progress parsing, cancellation, retry handling with exponential backoff, thumbnail caching, partial-file cleanup, and completion reporting. A browser-based frontend communicates with the Java HTTP server and receives live download events through Server-Sent Events.",
    image: "src/images/vidForge.webp",
    techIcons: ["fa-brands fa-java", "fa-solid fa-server", "fa-solid fa-bolt"],
    techTags: [
      "Java",
      "Java HTTP Server",
      "yt-dlp",
      "FFmpeg",
      "Server-Sent Events",
      "Concurrency",
      "Java NIO",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    githubUrl: "https://github.com/Ravitejeshnagasarapu/VidForge",
    challenges: [
      "Backend Process Orchestration: Designed a Java backend that launches and monitors yt-dlp as an external process while configuring FFmpeg-based media merging and conversion.",
      "Concurrent Download Sessions: Implemented independent download sessions using DownloadSession, CancellationToken, and a thread-safe ConcurrentHashMap-based session manager to control active downloads and cancellation.",
      "Reliable Download Pipeline: Added retry handling with exponential backoff for recoverable network and I/O failures, together with cleanup of partial yt-dlp artifacts after interrupted or cancelled downloads.",
      "Real-Time Progress Delivery: Implemented progress parsing for yt-dlp process output and Server-Sent Events to stream download status, speed, ETA, metadata, and completion events to connected browser clients.",
      "Modular Backend Architecture: Separated HTTP request handling, download orchestration, session management, retry policy, thumbnail processing, caching, and cleanup into dedicated Java components.",
    ],
  },

  {
    id: "nl-to-sql-compiler",
    title: "Natural Language to SQL Compiler",
    category: "Backend",
    description:
      "Full-stack compiler application that translates Controlled English queries into executable SQL through lexical, syntax, semantic, and code-generation stages using FastAPI and SQLite.",
    extendedDescription:
      "Built a full-stack compiler that converts Controlled English queries into executable SQL through a multi-stage compilation pipeline. The FastAPI backend performs regex-based lexical analysis, recursive-descent parsing into an Abstract Syntax Tree, schema-aware semantic validation, and AST-to-SQL code generation before safely executing the generated SQL against SQLite. The frontend visualizes tokens, the parse tree, generated SQL, and database results for each compilation request.",
    image: "src/images/nl_sql_compiler.webp",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-bolt",
      "fa-solid fa-database",
    ],
    techTags: [
      "Python",
      "FastAPI",
      "Uvicorn",
      "Compiler Design",
      "Lexical Analysis",
      "Recursive Descent Parsing",
      "AST",
      "Semantic Analysis",
      "SQL",
      "SQLite",
      "JavaScript",
    ],
    githubUrl:
      "https://github.com/Ravitejeshnagasarapu/Controlled-Natural-Language-to-SQL-Compiler",
    challenges: [
      "Multi-Stage Compiler Pipeline: Implemented lexical analysis, recursive-descent syntax parsing, AST construction, semantic validation, and SQL code generation as separate compilation stages.",
      "Schema-Aware Semantic Validation: Added database schema loading and caching so the semantic analyzer can detect unknown tables, unknown columns, type mismatches, aggregate misuse, and GROUP BY violations before SQL execution.",
      "SQL Generation and Execution: Implemented AST-to-SQL translation supporting SELECT, CREATE TABLE, UPDATE, DELETE, JOIN, WHERE, GROUP BY, ORDER BY, aggregates, and LIKE-based conditions.",
      "DML Safety: Enforced a WHERE-clause requirement for UPDATE and DELETE operations to prevent unintended full-table modifications.",
      "Full-Stack Compiler Visualization: Connected the FastAPI compilation endpoint with a vanilla JavaScript frontend that visualizes tokens, AST output, generated SQL, and final database results.",
    ],
  },

  {
    id: "siotda-auth",
    title: "SIOTDA - Secure IoT Device Authentication",
    category: "Backend",
    description:
      "Full-stack IoT security system implementing HMAC-SHA256 challenge-response authentication, AES-256-GCM encrypted messaging, nonce-based replay protection, REST APIs, WebSocket communication, and attack simulation.",
    extendedDescription:
      "Developed a full-stack IoT device security system using Flask, Flask-SocketIO, SQLite, and browser-side Web Crypto APIs. The system implements nonce-based HMAC-SHA256 challenge-response authentication without transmitting the pre-shared key, AES-256-GCM encrypted messaging with fresh per-message IVs, session management, replay protection, real-time WebSocket communication, security logging, and simulations for replay, device spoofing, and man-in-the-middle attacks. A live security dashboard and authentication-flow visualizer expose the authentication and attack-detection processes.",
    image: "src/images/IS_Project.webp",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-shield-halved",
      "fa-solid fa-key",
    ],
    techTags: [
      "Python",
      "Flask",
      "Flask-SocketIO",
      "REST API",
      "WebSockets",
      "SQLite",
      "HMAC-SHA256",
      "AES-256-GCM",
      "Web Crypto API",
      "Authentication",
    ],
    githubUrl:
      "https://github.com/Ravitejeshnagasarapu/Secure-IoT-Device-Authentication-Using-Lightweight-Cryptography",
    challenges: [
      "Challenge-Response Authentication: Implemented nonce-based HMAC-SHA256 authentication using pre-shared keys without transmitting the PSK over the communication channel.",
      "Replay Protection: Implemented single-use 128-bit nonces with expiration and consumption tracking to detect and reject replayed authentication requests.",
      "Authenticated Encryption: Implemented AES-256-GCM message encryption with fresh random IVs and authentication tags to provide confidentiality and integrity for exchanged messages.",
      "Real-Time Backend Communication: Integrated Flask-SocketIO for persistent WebSocket communication, device-specific rooms, secure message delivery, and live security-event updates.",
      "Security Monitoring and Attack Simulation: Built REST endpoints, SQLite persistence, logging, and interactive simulations for replay, device impersonation, and MITM attack scenarios.",
    ],
  },

  {
    id: "connectsphere-video-conf",
    title: "ConnectSphere - Multi-User LAN Video Conferencing System",
    category: "Backend",
    description:
      "Real-time multi-user LAN video conferencing system built from scratch using Python socket programming, TCP/UDP communication, multithreading, real-time media streaming, screen sharing, chat, and file transfer.",
    extendedDescription:
      "Built a client-server LAN video conferencing system to explore low-level networking and real-time communication without relying on high-level frameworks such as WebRTC. The system separates reliable control-plane traffic from low-latency media-plane traffic, using TCP for chat, commands, screen sharing, and file transfer and UDP for video and audio streaming. The server manages user state, media routing, centralized audio mixing, and screen-sharing control, while threaded clients handle media capture, rendering, and playback.",
    image: "src/images/connectsphere_image.webp",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-network-wired",
      "fa-solid fa-video",
    ],
    techTags: [
      "Python",
      "TCP/IP",
      "UDP",
      "Socket Programming",
      "Multithreading",
      "Synchronization",
      "OpenCV",
      "PyAudio",
      "CustomTkinter",
      "Real-Time Streaming",
    ],
    githubUrl:
      "https://github.com/Ravitejeshnagasarapu/ConnectSphere-CN-Project",
    challenges: [
      "TCP/UDP Protocol Separation: Designed separate control and media communication paths, using TCP for reliable chat, commands, screen sharing, and file transfer and UDP for low-latency video and audio streaming.",
      "Real-Time Video Streaming: Implemented JPEG frame encoding, fragmentation, UDP transmission, and frame reassembly to support simultaneous video participants over a LAN.",
      "Centralized Audio Mixing: Implemented server-side audio mixing that generates customized audio streams for clients while excluding each client's own audio.",
      "Concurrent System Design: Used dedicated threads, synchronization mechanisms, and queue-based communication to isolate networking, media processing, and UI operations without blocking the interface.",
      "Multi-User Communication: Implemented public chat, private messaging, real-time reactions, file transfer, and single-presenter screen sharing within the client-server architecture.",
    ],
  },

  {
    id: "farmers-market",
    title: "Farmers Market - Full-Stack E-Commerce Platform",
    category: "Full-Stack",
    description:
      "Full-stack e-commerce platform connecting farmers and customers with authentication, product management, MySQL persistence, shopping cart, checkout, transaction history, and REST APIs.",
    extendedDescription:
      "Built a full-stack marketplace platform that enables farmers to manage agricultural products and customers to browse, search, purchase, and track products and transactions. The application uses a Node.js and Express.js backend with MySQL persistence and provides REST APIs for authentication, product management, purchases, transactions, contact requests, and newsletter subscriptions. The frontend provides responsive product browsing, shopping-cart workflows, farmer product management, and customer transaction history.",
    image: "src/images/Farmer_market_image.webp",
    techIcons: [
      "fa-brands fa-node-js",
      "fa-brands fa-js",
      "fa-solid fa-database",
    ],
    techTags: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST API",
      "Authentication",
      "Sessions",
      "Multer",
      "Bcrypt",
      "HTML5",
      "CSS3",
    ],
    githubUrl: "https://github.com/Ravitejeshnagasarapu/Farmers_market",
    challenges: [
      "REST API Development: Implemented backend endpoints for authentication, user sessions, product management, purchases, transaction history, contact requests, and newsletter subscriptions.",
      "Role-Based Workflows: Built separate customer and farmer workflows, allowing customers to browse and purchase products while farmers manage their product inventory.",
      "Database Integration: Connected the Express.js backend with MySQL for persistent storage of users, products, purchases, and transaction data.",
      "E-Commerce Workflow: Implemented product browsing, category filtering, search, shopping-cart management, checkout, and transaction-history functionality.",
      "Authentication and Security: Integrated session-based authentication with Bcrypt password hashing for user registration and login.",
    ],
  },

  {
    id: "adaptive-traffic-control",
    title: "Adaptive Traffic Signal Control Using Reinforcement Learning",
    category: "AI & Automation",
    description:
      "Reinforcement Learning-based traffic signal control system using Q-Learning and SARSA with a 128-state MDP, dynamic signal scheduling, WebSocket communication, and performance analytics.",
    extendedDescription:
      "Developed a model-free Reinforcement Learning traffic-control system for a four-way intersection, formulated as a Markov Decision Process. The system implements Q-Learning, SARSA, and a Fixed-Time baseline, with a 128-state discrete Q-table, dynamic green durations, emergency vehicle priority, starvation prevention, fairness constraints, model persistence, and configurable training, testing, and comparison modes. An asynchronous WebSocket server streams live simulation state to a browser frontend, while a metrics pipeline records reward, waiting time, queue length, throughput, fairness, exploration, and action-selection data for algorithm comparison.",
    image: "src/images/traffic_signal.webp",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-network-wired",
      "fa-solid fa-chart-line",
    ],
    techTags: [
      "Python",
      "Q-Learning",
      "SARSA",
      "MDP",
      "NumPy",
      "WebSockets",
      "AsyncIO",
      "Matplotlib",
      "Simulation",
      "Data Analytics",
    ],
    githubUrl:
      "https://github.com/Ravitejeshnagasarapu/Adaptive-Traffic-Signal-Control-Using-Reinforcement-Learning",
    challenges: [
      "MDP and RL Design: Designed a 17-feature traffic state representation and compressed it into a 128-state discrete representation for tabular Q-Learning and SARSA.",
      "Adaptive Signal Scheduling: Implemented dynamic green-phase durations based on queue depth with minimum and maximum phase constraints, along with yellow and all-red transition states.",
      "Fairness and Safety Constraints: Implemented starvation counters, phase-history constraints, fairness tracking, and emergency-vehicle priority handling within the traffic-control environment.",
      "RL Exploration and Learning: Implemented ε-greedy exploration with queue/starvation weighting, count-based UCB exploration bonuses, optimistic initialization, and distinct off-policy Q-Learning and on-policy SARSA updates.",
      "Algorithm Evaluation: Built training, testing, and comparison workflows with persistent Q-table checkpoints and metrics/plotting pipelines for comparing RL agents against a Fixed-Time baseline.",
      "Real-Time Visualization: Implemented asynchronous WebSocket state broadcasting to stream live simulation state, rewards, traffic conditions, and control decisions to a browser frontend.",
    ],
  },

  {
    id: "bone-age-assessment",
    title: "Automated Bone Age Prediction from Hand Radiographs",
    category: "AI & Automation",
    description:
      "Deep learning pipeline using a pretrained ResNet-18 model and the RSNA Pediatric Bone Age Dataset to predict pediatric bone age from hand radiographs.",
    extendedDescription:
      "Developed an automated deep learning pipeline for pediatric bone age prediction using over 12,000 hand radiographs from the RSNA Pediatric Bone Age Dataset. The system uses a pretrained ResNet-18 backbone with a regression head to predict bone age in months, supported by image preprocessing, augmentation, regression evaluation, developmental-stage classification analysis, and Grad-CAM explainability. On an independent 1,892-sample test set, the model achieved an MAE of 11.33 months, RMSE of 14.48 months, and R² of 0.87, with 86.31% accuracy for developmental-stage classification.",
    image: "src/images/bone_age.webp",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-fire",
      "fa-solid fa-microchip",
    ],
    techTags: [
      "Python",
      "PyTorch",
      "Torchvision",
      "ResNet-18",
      "Computer Vision",
      "OpenCV",
      "Deep Learning",
      "Grad-CAM",
      "NumPy",
      "Pandas",
    ],
    githubUrl: "https://github.com/Ravitejeshnagasarapu/Bone-Age-Assessment",
    challenges: [
      "Medical Image Preprocessing: Standardized hand radiographs through resizing, center cropping, ImageNet normalization, and training-time rotation augmentation.",
      "Regression Model Development: Fine-tuned an ImageNet-pretrained ResNet-18 by replacing its classification head with a regression output for predicting bone age in months.",
      "Model Evaluation: Evaluated the model on an independent 1,892-sample test set, achieving 11.33 months MAE, 14.48 months RMSE, and an R² score of 0.87.",
      "Developmental Stage Analysis: Extended evaluation to developmental-stage classification, achieving 86.31% classification accuracy across Child, Adolescent, and Adult stages.",
      "Model Explainability: Applied Grad-CAM visualization to inspect model attention around anatomical regions including carpal bones, metaphyseal regions, and epiphyseal plates.",
    ],
  },

  {
    id: "multimodal-brain-tumor-segmentation",
    title: "Multimodal Brain Tumor Segmentation Using Vision Language Models",
    category: "AI & Automation",
    description:
      "Multimodal medical image segmentation framework combining FLAIR MRI scans and radiology-style text using CLIP-based embeddings, cross-attention fusion, and a UNet-style segmentation decoder.",
    extendedDescription:
      "Developed a multimodal deep learning framework for brain tumor segmentation using the BraTS 2020 FLAIR MRI dataset and radiology-style textual descriptions. The architecture combines a ResNet-34 image encoder, CLIP ViT-B/32 text encoder, cross-attention-based image-text fusion, and a UNet-style decoder for pixel-wise tumor segmentation. The project also includes a Dice, BCE, and Focal hybrid loss, Grad-CAM explainability, t-SNE embedding analysis, cross-modal attention analysis, error-map visualization, ablation studies, and tumor-size-wise performance analysis. The model achieved a Dice score of 0.7768, IoU of 0.6937, precision of 0.8085, recall of 0.7870, and a best validation Dice score of 0.7949.",
    image: "src/images/Project_Placeholder.svg",
    techIcons: [
      "fa-brands fa-python",
      "fa-solid fa-brain",
      "fa-solid fa-image",
    ],
    techTags: [
      "Python",
      "PyTorch",
      "CLIP",
      "Vision Language Models",
      "ResNet-34",
      "UNet",
      "Cross-Attention",
      "Computer Vision",
      "Medical Imaging",
      "Grad-CAM",
    ],
    githubUrl:
      "https://github.com/Ravitejeshnagasarapu/Multimodal-Brain-Tumor-Segmentation-using-BraTS-2020-with-VLM",
    challenges: [
      "Multimodal Feature Fusion: Combined MRI image representations from a ResNet-34 encoder with CLIP-based textual representations using cross-attention to incorporate semantic context into segmentation.",
      "Medical Image Segmentation: Designed a UNet-style decoder to transform fused multimodal features into pixel-wise brain tumor segmentation masks.",
      "Hybrid Loss Optimization: Combined Dice, Binary Cross-Entropy, and Focal Loss to address segmentation overlap, pixel-level classification, and challenging tumor regions.",
      "Model Explainability: Implemented Grad-CAM, cross-modal attention visualization, t-SNE analysis, and error-map visualization to analyze model behavior and multimodal representations.",
      "Performance Evaluation: Evaluated segmentation using Dice, IoU, precision, and recall, achieving a 0.7768 Dice score, 0.6937 IoU, 0.8085 precision, and 0.7870 recall.",
    ],
  },

  {
    id: "portfolio-website",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "High-performance responsive portfolio website built with vanilla HTML, CSS, and JavaScript, featuring responsive design, theme switching, project filtering, animations, and performance-focused frontend engineering.",
    extendedDescription:
      "Designed and developed a responsive personal portfolio website using vanilla HTML, CSS, and JavaScript with a performance-first architecture. The site includes a glassmorphism-based interface, responsive layouts for desktop, tablet, and mobile devices, system-aware dark/light theme switching with localStorage persistence, dynamic project filtering, smooth scroll interactions, and EmailJS-powered contact functionality. Frontend performance was optimized through critical-rendering-path improvements, WebP assets, responsive image sizing, deferred JavaScript, CSS optimizations, content-visibility, and layout-shift prevention, achieving a reported Lighthouse Performance score of 97/100 on desktop and 92+ on mobile.",
    image: "src/images/Portfolio_v1.webp",
    techIcons: [
      "fa-brands fa-html5",
      "fa-brands fa-css3-alt",
      "fa-brands fa-js",
    ],
    techTags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Performance Optimization",
      "Accessibility",
      "EmailJS",
      "GitHub Pages",
    ],
    githubUrl: "https://github.com/Ravitejeshnagasarapu/Portfolio",
    challenges: [
      "Performance Optimization: Improved the critical rendering path using resource preloading, deferred JavaScript, optimized asset delivery, and off-screen rendering controls.",
      "Core Web Vitals: Optimized WebP assets, responsive image sizing, aspect-ratio reservation, and font loading to reduce layout shifts and improve page loading performance.",
      "Responsive UI Engineering: Designed a single frontend experience that adapts across desktop, tablet, and mobile layouts without relying on a frontend framework.",
      "Theme and Interaction System: Implemented system-aware dark/light theme switching with localStorage persistence, project filtering, smooth scrolling, and interactive UI behavior using vanilla JavaScript.",
      "Accessibility: Used semantic HTML5 structure, logical heading hierarchy, and accessible color contrast to improve usability and screen-reader compatibility.",
    ],
  },
  {
    id: "portfolio-v2",
    title: "Personal Portfolio_v2",
    category: "Web Development",
    description:
      "Premium high-performance personal portfolio website built with vanilla HTML, CSS, and JavaScript, featuring a modern glassmorphism interface, responsive design, advanced animations, theme switching, dynamic project filtering, interactive sections, and performance-focused frontend engineering.",
    extendedDescription:
      "Designed and developed Portfolio_v2 as a modern, premium personal portfolio website using vanilla HTML, CSS, and JavaScript with a performance-first and interaction-focused architecture. The website features a sophisticated glassmorphism-inspired interface, responsive layouts across desktop, tablet, and mobile devices, system-aware dark/light theme switching with localStorage persistence, an animated floating navigation system, dynamic project filtering, interactive project and certificate modals, smooth scrolling, animated backgrounds and particles, magnetic buttons, ripple interactions, responsive mobile navigation, and EmailJS-powered contact functionality. The frontend was engineered without relying on a heavy UI framework, keeping the experience lightweight while providing rich visual interactions, accessibility considerations, optimized asset loading, responsive image handling, and smooth UI transitions.",
    image: "src/images/Portfolio_v2.webp",
    techIcons: [
      "fa-brands fa-html5",
      "fa-brands fa-css3-alt",
      "fa-brands fa-js",
    ],
    techTags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Glassmorphism UI",
      "Animations",
      "Performance Optimization",
      "Accessibility",
      "EmailJS",
      "GitHub Pages",
    ],
    githubUrl: "https://github.com/Ravitejeshnagasarapu/Portfolio_v2",
    challenges: [
      "Advanced UI Engineering: Designed a premium glassmorphism-based interface with layered backgrounds, animated gradients, floating elements, responsive cards, interactive navigation, and consistent visual behavior across different screen sizes.",
      "Responsive Design: Built a single frontend experience that adapts seamlessly across desktop, tablet, and mobile devices using responsive CSS layouts, flexible sizing, mobile-specific navigation, and breakpoint-based UI behavior.",
      "Interactive Navigation System: Implemented a floating navigation bar with active-section detection, smooth scrolling, programmatic scroll handling, mobile navigation controls, scroll-based navbar transformations, and responsive interaction behavior.",
      "Theme and Visual System: Implemented system-aware dark/light theme switching with localStorage persistence while maintaining consistent colors, contrast, component styling, animations, and visual hierarchy across both themes.",
      "Performance Optimization: Focused on efficient rendering and frontend performance through optimized assets, controlled animations, deferred execution of non-critical interactions, responsive image handling, and techniques to reduce unnecessary rendering and layout work.",
      "Interactive Experience: Developed reusable interaction systems including magnetic buttons, button ripple effects, animated particles, parallax effects, scroll-reveal animations, project filtering, certificate/project modals, and interactive UI feedback using vanilla JavaScript.",
      "Accessibility: Implemented semantic HTML structure, ARIA labels, keyboard-friendly controls, focus management for modals and mobile navigation, accessible interactive elements, and appropriate visual contrast to improve usability.",
      "Vanilla JavaScript Architecture: Built the complete interaction layer without relying on a frontend framework, organizing functionality into modular initialization functions for navigation, themes, animations, projects, certificates, contact functionality, and UI interactions.",
    ],
  },
];

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("projectModalCloseBtn");

  if (!modal) return;
  modal.inert = true;
  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeProjectModal();
    }
  });
}

/* Date & Duration Helper Functions for Experience */
function parseYearMonth(dateInput) {
  if (!dateInput || typeof dateInput !== "string") return null;
  const str = dateInput.trim();
  if (!str) return null;

  // Pattern 1: YYYY-MM or YYYY-M or YYYY-MM-DD
  const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})(?:[-/]\d{1,2})?$/);
  if (isoMatch) {
    const year = parseInt(isoMatch[1], 10);
    const month = parseInt(isoMatch[2], 10);
    if (month >= 1 && month <= 12) {
      const d = new Date(year, month - 1, 1);
      const formatted = d.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      return { year, month, formatted };
    }
  }

  // Pattern 2: "Month YYYY" or "Mon YYYY" or "Month, YYYY"
  const textMatch = str.match(/^([a-zA-Z]+),?\s+(\d{4})$/);
  if (textMatch) {
    const monthName = textMatch[1].toLowerCase();
    const year = parseInt(textMatch[2], 10);
    const months = [
      "january",
      "february",
      "march",
      "april",
      "may",
      "june",
      "july",
      "august",
      "september",
      "october",
      "november",
      "december",
    ];
    const shortMonths = [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ];
    let monthIdx = months.indexOf(monthName);
    if (monthIdx === -1) {
      monthIdx = shortMonths.indexOf(monthName);
    }
    if (monthIdx !== -1) {
      const month = monthIdx + 1;
      const d = new Date(year, month - 1, 1);
      const formatted = d.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      return { year, month, formatted };
    }
  }

  // Pattern 3: Fallback using Date.parse
  const timestamp = Date.parse(str);
  if (!isNaN(timestamp)) {
    const d = new Date(timestamp);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const formatted = d.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    return { year, month, formatted };
  }

  return null;
}

function getExperienceDateDisplay(exp) {
  if (!exp) {
    return { dateText: "", durationText: "", showDuration: false };
  }

  const startParsed = parseYearMonth(
    exp.startDate || (exp.endDate ? null : exp.date),
  );
  const endParsed = parseYearMonth(exp.endDate);

  let dateText = "";
  if (startParsed && endParsed) {
    dateText = `${startParsed.formatted} - ${endParsed.formatted}`;
  } else if (startParsed && !endParsed) {
    dateText = startParsed.formatted;
  } else if (!startParsed && endParsed) {
    dateText = `${endParsed.formatted} - End Date`;
  } else if (exp.date) {
    dateText = exp.date;
  }

  let durationText = "";
  let showDuration = false;

  const isInternship =
    (exp.type && /internship/i.test(exp.type)) ||
    (exp.category && /internship/i.test(exp.category));
  const isCompleted = exp.status && /completed/i.test(exp.status);

  if (isInternship && isCompleted && startParsed && endParsed) {
    const months =
      (endParsed.year - startParsed.year) * 12 +
      (endParsed.month - startParsed.month) +
      1;

    if (months >= 1) {
      showDuration = true;
      durationText = `${months} ${months === 1 ? "Month" : "Months"} Internship`;
    }
  }

  return {
    dateText,
    durationText,
    showDuration,
  };
}

let projectModalTrigger = null;

function openItemDetailsModal(item, type = "project") {
  const modal = document.getElementById("projectModal");
  const badgeEl = document.getElementById("projectModalBadge");
  const titleEl = document.getElementById("projectModalTitle");
  const submetaEl = document.getElementById("projectModalSubmeta");
  const imageEl = document.getElementById("projectModalImage");
  const mediaContainer =
    document.getElementById("projectModalMedia") ||
    (imageEl ? imageEl.parentElement : null);
  const descEl = document.getElementById("projectModalDesc");
  const tagsEl = document.getElementById("projectModalTags");
  const challengesEl = document.getElementById("projectModalChallenges");
  const challengesTitleEl = document.getElementById(
    "projectModalChallengesTitle",
  );
  const challengesSectionEl = document.getElementById(
    "projectModalSectionChallenges",
  );
  const footerEl = document.getElementById("projectModalFooter");

  if (!modal || !item) return;

  // 1. Badge / Category
  if (badgeEl) {
    badgeEl.textContent =
      item.category || (type === "experience" ? "EXPERIENCE" : "Project");
  }

  // 2. Title
  if (titleEl) {
    titleEl.textContent = item.title;
  }

  // 3. Submeta (Date & Organization / Company)
  if (submetaEl) {
    const org = item.organization || item.company;
    const dateDisplay = getExperienceDateDisplay(item);
    const dateStr = dateDisplay.dateText || item.date;
    if (org || dateStr) {
      let submetaHtml = "";
      if (dateStr) {
        submetaHtml += `<span><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${dateStr}</span>`;
      }
      if (dateDisplay.showDuration) {
        submetaHtml += ` <span class="duration-badge">${dateDisplay.durationText}</span>`;
      }
      if ((dateStr || dateDisplay.showDuration) && org) {
        submetaHtml += ` <span class="submeta-dot">•</span> `;
      }
      if (org) {
        submetaHtml += `<span><i class="fa-solid fa-building" aria-hidden="true"></i> ${org}</span>`;
      }
      submetaEl.innerHTML = submetaHtml;
      submetaEl.style.display = "flex";
    } else {
      submetaEl.style.display = "none";
    }
  }

  // 4. Image / Media
  if (mediaContainer) {
    if (item.image) {
      mediaContainer.style.display = "block";
      if (imageEl) {
        mediaContainer.classList.add("skeleton");
        imageEl.style.opacity = "0";
        imageEl.style.transition = "opacity 0.35s ease";

        const fallbackImg = "src/images/Project_Placeholder.svg";
        imageEl.onload = function () {
          mediaContainer.classList.remove("skeleton");
          imageEl.style.opacity = "1";
        };
        imageEl.onerror = function () {
          this.onerror = null;
          this.src = fallbackImg;
          mediaContainer.classList.remove("skeleton");
          imageEl.style.opacity = "1";
        };
        imageEl.src = item.image;
        if (imageEl.complete) {
          mediaContainer.classList.remove("skeleton");
          imageEl.style.opacity = "1";
        }
      }
    } else {
      mediaContainer.style.display = "none";
    }
  }

  // 5. Overview Description
  if (descEl) {
    descEl.textContent =
      item.extendedDescription || item.description || item.overview || "";
  }

  // 6. Technologies / Tags
  if (tagsEl) {
    tagsEl.textContent = "";
    const tagsList = item.techTags || item.tags || [];
    tagsList.forEach((tag) => {
      const tagSpan = document.createElement("span");
      tagSpan.className = "project-modal-tag";

      const icon = document.createElement("i");
      icon.className = "fa-solid fa-code";

      tagSpan.appendChild(icon);
      tagSpan.appendChild(document.createTextNode(` ${tag}`));
      tagsEl.appendChild(tagSpan);
    });
  }

  // 7. Key Contributions & Engineering Solutions
  const challengesList =
    item.challenges || item.responsibilities || item.contributions || [];
  if (challengesSectionEl) {
    if (challengesList.length > 0) {
      challengesSectionEl.style.display = "block";
      if (challengesTitleEl) {
        challengesTitleEl.innerHTML =
          type === "experience"
            ? `<i class="fa-solid fa-list-check icon-orange" aria-hidden="true"></i> Key Contributions & Responsibilities`
            : `<i class="fa-solid fa-shield-halved icon-orange" aria-hidden="true"></i> Technical Challenges & Engineering Solutions`;
      }
      if (challengesEl) {
        challengesEl.textContent = "";
        challengesList.forEach((ch) => {
          const li = document.createElement("li");
          li.className = "challenge-item";

          const icon = document.createElement("i");
          icon.className = "fa-solid fa-circle-check challenge-icon";

          const div = document.createElement("div");
          div.textContent = ch;

          li.appendChild(icon);
          li.appendChild(div);
          challengesEl.appendChild(li);
        });
      }
    } else {
      challengesSectionEl.style.display = "none";
    }
  }

  // 8. Bottom Action Buttons (Conditional Rendering)
  if (footerEl) {
    footerEl.textContent = "";

    const certPath = item.certId || item.certificatePath || item.pdf;
    const githubUrl = item.githubUrl ? item.githubUrl.trim() : null;

    let hasAnyButton = false;

    // Button 1: View Certificate
    if (certPath) {
      hasAnyButton = true;
      const certBtn = document.createElement("button");
      certBtn.type = "button";
      certBtn.className = "project-modal-cert-btn";

      const certIcon = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg",
      );

      certIcon.setAttribute("viewBox", "0 0 800 800");
      certIcon.setAttribute("width", "42");
      certIcon.setAttribute("height", "42");
      certIcon.setAttribute("aria-hidden", "true");
      certIcon.setAttribute("focusable", "false");
      certIcon.classList.add("certificate-view-icon");

      certIcon.innerHTML = `
        <rect
          x="160"
          y="210"
          width="480"
          height="340"
          rx="35"
          fill="#FEF4DF"
          stroke="#2B2D3A"
          stroke-width="14"
          stroke-linejoin="round"
        />

        <path
          d="M225 250
            L575 250
            Q575 275 600 275
            L600 485
            Q575 485 575 510
            L225 510
            Q225 485 200 485
            L200 275
            Q225 275 225 250 Z"
          fill="none"
          stroke="#F9C55C"
          stroke-width="10"
          stroke-linejoin="round"
          stroke-linecap="round"
        />

        <line
          x1="260"
          y1="335"
          x2="520"
          y2="335"
          stroke="#2B2D3A"
          stroke-width="14"
          stroke-linecap="round"
        />

        <line
          x1="260"
          y1="400"
          x2="450"
          y2="400"
          stroke="#2B2D3A"
          stroke-width="14"
          stroke-linecap="round"
        />

        <path
          d="M490 530
            L450 670
            L495 625
            L525 680
            L550 530 Z"
          fill="#F47B65"
          stroke="#2B2D3A"
          stroke-width="12"
          stroke-linejoin="round"
          stroke-linecap="round"
        />

        <path
          d="M550 530
            L575 680
            L605 625
            L650 670
            L610 530 Z"
          fill="#F47B65"
          stroke="#2B2D3A"
          stroke-width="12"
          stroke-linejoin="round"
          stroke-linecap="round"
        />

        <circle
          cx="550"
          cy="490"
          r="75"
          fill="#F9C55C"
          stroke="#2B2D3A"
          stroke-width="14"
        />

        <path
          d="M550 445
            L562 470
            L590 470
            L567 487
            L576 515
            L550 498
            L524 515
            L533 487
            L510 470
            L538 470 Z"
          fill="#F47B65"
          stroke="#2B2D3A"
          stroke-width="10"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
      `;

      const span = document.createElement("span");
      span.textContent = "View Certificate";

      const arrowIcon = document.createElement("i");
      arrowIcon.className = "fa-solid fa-arrow-up-right-from-square";
      arrowIcon.setAttribute("aria-hidden", "true");

      certBtn.appendChild(certIcon);
      certBtn.appendChild(span);
      certBtn.appendChild(arrowIcon);

      certBtn.addEventListener("click", () => {
        const foundCert = (typeof certificates !== "undefined" &&
          certificates.find((c) => c.id === certPath)) || {
          id: certPath,
          company: item.organization || item.company || "Certificate",
          title: `${item.title} Certificate`,
          date: item.date,
          pdf: certPath,
        };
        if (foundCert && typeof openCertModal === "function") {
          openCertModal(foundCert, certBtn);
        }
      });

      footerEl.appendChild(certBtn);
    }

    // Button 2: View Source Code on GitHub
    if (githubUrl && githubUrl !== "") {
      hasAnyButton = true;
      const githubBtn = document.createElement("a");
      githubBtn.href = githubUrl.replace(/\s+/g, "");
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
      githubBtn.className = "project-modal-github-btn";

      const ghIcon = document.createElement("i");
      ghIcon.className = "fa-brands fa-github";
      ghIcon.setAttribute("aria-hidden", "true");

      const span = document.createElement("span");
      span.textContent = "View Source Code on GitHub";

      const arrowIcon = document.createElement("i");
      arrowIcon.className = "fa-solid fa-arrow-up-right-from-square";
      arrowIcon.setAttribute("aria-hidden", "true");

      githubBtn.appendChild(ghIcon);
      githubBtn.appendChild(span);
      githubBtn.appendChild(arrowIcon);

      footerEl.appendChild(githubBtn);
    }

    if (hasAnyButton) {
      footerEl.style.display = "flex";
    } else {
      footerEl.style.display = "none";
    }
  }

  modal.inert = false;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openProjectModal(project, triggerElement = null) {
  projectModalTrigger =
    triggerElement ||
    (document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null);

  openItemDetailsModal(project, "project");
}

function openExperienceModal(experience) {
  openItemDetailsModal(experience, "experience");
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  if (modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modal.inert = true;

  document.body.style.overflow = "";

  if (
    projectModalTrigger &&
    document.contains(projectModalTrigger) &&
    typeof projectModalTrigger.focus === "function"
  ) {
    projectModalTrigger.focus();
  }

  projectModalTrigger = null;
}

function initProjectsSection() {
  const gridEl = document.getElementById("projectsGrid");
  const loadMoreBtn = document.getElementById("loadMoreProjectsBtn");
  const filterChipsWrap = document.getElementById("projectFilterChips");

  if (!gridEl) return;

  let activeCategory = "All";
  let visibleCount = 3;

  function renderProjects(isLoadMore = false) {
    const filtered =
      activeCategory === "All"
        ? projectsData
        : projectsData.filter((p) => p.category === activeCategory);

    if (!filtered || filtered.length === 0) {
      gridEl.textContent = "";
      const container = document.createElement("div");
      container.className = "no-projects-container";

      const icon = document.createElement("i");
      icon.className = "fa-solid fa-folder-open no-projects-icon";

      const h3 = document.createElement("h3");
      h3.className = "no-projects-title";
      h3.textContent = "No Projects";

      const p = document.createElement("p");
      p.className = "no-projects-desc";
      p.textContent = "No projects found in this category.";

      container.appendChild(icon);
      container.appendChild(h3);
      container.appendChild(p);
      gridEl.appendChild(container);

      gridEl.setAttribute("aria-busy", "false");
      if (loadMoreBtn) {
        loadMoreBtn.style.display = "none";
      }
      return;
    }

    if (loadMoreBtn) {
      loadMoreBtn.style.display = "inline-flex";
    }

    const projectsToDisplay = filtered.slice(0, visibleCount);

    if (!isLoadMore) {
      gridEl.textContent = "";
    }

    const startIndex = isLoadMore ? gridEl.children.length : 0;

    projectsToDisplay.slice(startIndex).forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card glass-card";
      card.setAttribute("data-category", project.category);
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${project.title}`);

      const cleanGithubUrl = project.githubUrl
        ? project.githubUrl.replace(/\s+/g, "")
        : "https://github.com/ravitejeshnagasarapu";
      const hasGithub = Boolean(cleanGithubUrl);

      const thumbnailSrc = project.image || `src/projects/${project.id}.jpg`;
      const fallbackImg = "src/images/Project_Placeholder.svg";

      const thumbWrapper = document.createElement("div");
      thumbWrapper.className = "project-thumb-wrapper";

      const img = document.createElement("img");
      img.src = thumbnailSrc;
      img.alt = project.title;
      img.className = "project-thumb-img";
      img.width = 520;
      img.height = 237;
      img.loading = "lazy";
      img.decoding = "async";
      img.onload = function () {
        this.classList.add("is-loaded");
        if (this.parentElement) this.parentElement.classList.add("is-loaded");
      };
      img.onerror = function () {
        this.onerror = null;
        this.src = fallbackImg;
        this.classList.add("is-loaded");
        if (this.parentElement) this.parentElement.classList.add("is-loaded");
      };

      const overlay = document.createElement("div");
      overlay.className = "project-thumb-overlay";

      const catBadge = document.createElement("span");
      catBadge.className = "project-category-badge";
      catBadge.textContent = project.category;

      thumbWrapper.appendChild(img);
      thumbWrapper.appendChild(overlay);
      thumbWrapper.appendChild(catBadge);

      if (hasGithub) {
        const ghLink = document.createElement("a");
        ghLink.href = cleanGithubUrl;
        ghLink.target = "_blank";
        ghLink.rel = "noopener noreferrer";
        ghLink.className = "project-github-btn";
        ghLink.title = "View Source Code on GitHub";
        ghLink.setAttribute(
          "aria-label",
          `View Source Code on GitHub (${project.title})`,
        );

        const ghIcon = document.createElement("i");
        ghIcon.className = "fa-brands fa-github";
        ghLink.appendChild(ghIcon);

        thumbWrapper.appendChild(ghLink);
      }

      const body = document.createElement("div");
      body.className = "project-body";

      const topInfo = document.createElement("div");
      const titleH3 = document.createElement("h3");
      titleH3.className = "project-title";
      titleH3.textContent = project.title;

      const descP = document.createElement("p");
      descP.className = "project-desc";
      descP.textContent = project.description;

      topInfo.appendChild(titleH3);
      topInfo.appendChild(descP);

      const bottomInfo = document.createElement("div");
      const techRow = document.createElement("div");
      techRow.className = "project-tech-row";

      const techIconsDiv = document.createElement("div");
      techIconsDiv.className = "project-tech-icons";
      (project.techIcons || []).forEach((iconClass) => {
        const iEl = document.createElement("i");
        iEl.className = iconClass;
        techIconsDiv.appendChild(iEl);
      });

      const detailsTrigger = document.createElement("span");
      detailsTrigger.className = "project-details-btn-trigger";
      const detailsSpan = document.createElement("span");
      detailsSpan.textContent = "Details";
      const arrowI = document.createElement("i");
      arrowI.className = "fa-solid fa-arrow-right";
      detailsTrigger.appendChild(detailsSpan);
      detailsTrigger.appendChild(arrowI);

      techRow.appendChild(techIconsDiv);
      techRow.appendChild(detailsTrigger);

      const tagsDiv = document.createElement("div");
      tagsDiv.className = "project-tags";
      (project.techTags || []).slice(0, 4).forEach((tag) => {
        const tagSpan = document.createElement("span");
        tagSpan.className = "project-tag";
        tagSpan.textContent = tag;
        tagsDiv.appendChild(tagSpan);
      });

      bottomInfo.appendChild(techRow);
      bottomInfo.appendChild(tagsDiv);

      body.appendChild(topInfo);
      body.appendChild(bottomInfo);

      const cardInner = document.createElement("div");
      cardInner.className = "project-card-inner";
      cardInner.appendChild(thumbWrapper);
      cardInner.appendChild(body);

      card.appendChild(cardInner);

      const imgEl = card.querySelector(".project-thumb-img");
      if (imgEl && imgEl.complete) {
        imgEl.classList.add("is-loaded");
        if (imgEl.parentElement) imgEl.parentElement.classList.add("is-loaded");
      }

      let cardRect = null;
      let targetRotateX = 0;
      let targetRotateY = 0;
      let targetTranslateY = 0;
      let targetScale = 1.0;
      let currentRotateX = 0;
      let currentRotateY = 0;
      let currentTranslateY = 0;
      let currentScale = 1.0;
      let isCardHovered = false;
      let cardRafId = null;

      function updateCardTilt() {
        const lerp = 0.18;
        currentRotateX += (targetRotateX - currentRotateX) * lerp;
        currentRotateY += (targetRotateY - currentRotateY) * lerp;
        currentTranslateY += (targetTranslateY - currentTranslateY) * lerp;
        currentScale += (targetScale - currentScale) * lerp;

        cardInner.style.transform = `perspective(1000px) translateY(${currentTranslateY.toFixed(2)}px) scale(${currentScale.toFixed(3)}) rotateX(${currentRotateX.toFixed(2)}deg) rotateY(${currentRotateY.toFixed(2)}deg)`;

        const isAtRest =
          !isCardHovered &&
          Math.abs(targetRotateX - currentRotateX) < 0.02 &&
          Math.abs(targetRotateY - currentRotateY) < 0.02 &&
          Math.abs(targetTranslateY - currentTranslateY) < 0.05 &&
          Math.abs(targetScale - currentScale) < 0.002;

        if (isAtRest) {
          cardInner.style.transform = "";
          cardInner.style.transition = "";
          cardRafId = null;
          cardRect = null;
          currentRotateX = 0;
          currentRotateY = 0;
          currentTranslateY = 0;
          currentScale = 1.0;
        } else {
          cardRafId = requestAnimationFrame(updateCardTilt);
        }
      }

      card.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: none)").matches) return;
        isCardHovered = true;
        cardRect = card.getBoundingClientRect();
        targetTranslateY = -10;
        targetScale = 1.03;
        cardInner.style.setProperty(
          "transition",
          "border-color 0.25s ease, box-shadow 0.35s ease, background-color 0.25s ease",
          "important",
        );

        if (!cardRafId) {
          cardRafId = requestAnimationFrame(updateCardTilt);
        }
      });

      card.addEventListener("mousemove", (e) => {
        if (window.matchMedia("(hover: none)").matches) return;
        if (!cardRect) {
          cardRect = card.getBoundingClientRect();
        }
        const x = e.clientX - cardRect.left;
        const y = e.clientY - cardRect.top;
        const centerX = cardRect.width / 2;
        const centerY = cardRect.height / 2;

        if (centerX > 0 && centerY > 0) {
          targetRotateX = ((y - centerY) / centerY) * -5;
          targetRotateY = ((x - centerX) / centerX) * 5;
          targetTranslateY = -10;
          targetScale = 1.03;
        }
      });

      card.addEventListener("mouseleave", () => {
        isCardHovered = false;
        targetRotateX = 0;
        targetRotateY = 0;
        targetTranslateY = 0;
        targetScale = 1.0;
      });

      card.addEventListener("click", (e) => {
        if (getClosestElement(e.target, ".project-github-btn")) return;
        openProjectModal(project, card);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (getClosestElement(e.target, ".project-github-btn")) return;

          e.preventDefault();
          openProjectModal(project, card);
        }
      });

      gridEl.appendChild(card);
    });

    if (loadMoreBtn) {
      loadMoreBtn.textContent = "";
      if (visibleCount >= filtered.length) {
        loadMoreBtn.classList.add("all-loaded");
        const span = document.createElement("span");
        span.textContent = "ALL PROJECTS LOADED";
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-check";
        loadMoreBtn.appendChild(span);
        loadMoreBtn.appendChild(icon);
        loadMoreBtn.disabled = true;
      } else {
        loadMoreBtn.classList.remove("all-loaded");
        const span = document.createElement("span");
        span.textContent = "LOAD MORE PROJECTS";
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-arrow-down-long";
        loadMoreBtn.appendChild(span);
        loadMoreBtn.appendChild(icon);
        loadMoreBtn.disabled = false;
      }
    }

    gridEl.setAttribute("aria-busy", "false");
  }

  function showProjectsSkeleton() {
    gridEl.textContent = "";
    for (let i = 0; i < 3; i++) {
      const card = document.createElement("div");
      card.className = "skeleton-project-card";

      const thumb = document.createElement("div");
      thumb.className = "skeleton-thumb skeleton";

      const body = document.createElement("div");
      body.className = "skeleton-body";

      const badge = document.createElement("div");
      badge.className = "skeleton-badge skeleton";

      const title = document.createElement("div");
      title.className = "skeleton-title skeleton";

      const text1 = document.createElement("div");
      text1.className = "skeleton-text skeleton";

      const text2 = document.createElement("div");
      text2.className = "skeleton-text short skeleton";

      const tags = document.createElement("div");
      tags.className = "skeleton-tags";
      for (let j = 0; j < 3; j++) {
        const tag = document.createElement("div");
        tag.className = "skeleton-tag skeleton";
        tags.appendChild(tag);
      }

      body.appendChild(badge);
      body.appendChild(title);
      body.appendChild(text1);
      body.appendChild(text2);
      body.appendChild(tags);

      card.appendChild(thumb);
      card.appendChild(body);
      gridEl.appendChild(card);
    }
    gridEl.setAttribute("aria-busy", "true");
  }

  if (filterChipsWrap) {
    filterChipsWrap.addEventListener("click", (e) => {
      const chip = getClosestElement(e.target, ".filter-chip");
      if (!chip) return;

      const category = chip.getAttribute("data-category");
      if (!category || category === activeCategory) return;

      activeCategory = category;
      visibleCount = 3;

      filterChipsWrap
        .querySelectorAll(".filter-chip")
        .forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      showProjectsSkeleton();
      setTimeout(() => {
        renderProjects(false);
      }, 160);
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      const filtered =
        activeCategory === "All"
          ? projectsData
          : projectsData.filter((p) => p.category === activeCategory);

      if (visibleCount < filtered.length) {
        visibleCount += 3;
        renderProjects(true);
      }
    });
  }

  renderProjects(false);
}

/* Experience */
const experiencesData = [
  {
    id: "codetutor-iiitdm",
    title: "CodeTutor",
    organization: "IIITDM Kancheepuram",
    startDate: "2026-05",
    endDate: "2026-07",
    type: "Internship",
    status: "Completed",
    category: "SOFTWARE ENGINEER INTERN",
    icon: "fa-solid fa-code",

    description:
      "Developed an LLM-powered interactive programming environment by engineering its frontend, FastAPI backend, AI inference pipeline, secure multi-language code execution, and intelligent code analysis features.",

    extendedDescription:
      "Worked as a Software Engineer Intern on CodeTutor, an LLM-powered interactive programming environment for AI-assisted programming education. Contributed to the end-to-end software architecture by developing a dependency-light Vanilla JavaScript frontend with Monaco Editor, refactoring the legacy backend into a modular FastAPI application, and integrating the provided Mistral-7B foundation model with language-specific LoRA adapters. Engineered a dynamic adapter hot-swapping strategy to support Python, Java, JavaScript, Go, and C++ while avoiding the VRAM overhead of loading multiple independent models. Also implemented secure multi-language code execution, automated formatting, robust LLM output parsing, centralized error handling, context-aware AI tutoring, and an interactive code-analysis Diff Viewer.",

    tags: [
      "Python",
      "FastAPI",
      "JavaScript",
      "Monaco Editor",
      "Mistral 7B",
      "LoRA",
    ],

    techTags: [
      "Python",
      "FastAPI",
      "Vanilla JavaScript",
      "HTML5",
      "CSS3",
      "Monaco Editor",
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT / LoRA",
      "REST API",
      "JSON",
      "Subprocess",
    ],

    challenges: [
      "Backend Architecture: Refactored a monolithic legacy backend into a modular, fault-tolerant FastAPI architecture with dedicated routing, inference, parsing, formatting, and centralized error-handling components.",

      "GPU & VRAM Optimization: Integrated a single Mistral-7B base model with dynamically hot-swappable LoRA adapters for Python, Java, JavaScript, Go, and C++, avoiding the prohibitive VRAM requirements of loading multiple 7B models simultaneously.",

      "Secure Multi-Language Execution: Engineered an isolated code-execution pipeline using temporary UUID-based directories, language-specific compilation, subprocess execution, strict timeouts, and automatic cleanup for Python, Java, JavaScript, Go, and C++.",

      "LLM Output Processing: Built middleware parsing and correction mechanisms to extract explanations and executable code from inconsistent LLM responses, remove training artifacts, repair incomplete syntax, and route code through language-specific formatters.",

      "AI Code Analysis: Implemented an AI-powered analysis pipeline that returns structured vulnerability and optimization findings, which are rendered in an interactive Diff Viewer with line-level changes and an Apply Fix workflow.",

      "Frontend-Backend Synchronization: Used asynchronous JavaScript, AbortController, version tracking, and UI task management to prevent stale backend responses from overwriting newer Monaco Editor changes and to maintain a responsive interface.",

      "Fault Tolerance: Implemented centralized exception handling for CUDA OOM, subprocess timeouts, unavailable runtimes, and other backend failures, returning standardized actionable error responses instead of exposing internal failures to users.",
    ],

    certId: "src/Certificates/CodeTutor_Intern - Ravi_Tejesh_Nagasarapu.pdf",
    githubUrl: "",
  },
];

function initExperienceSection() {
  const container = document.getElementById("experienceTimelineItems");
  if (!container) return;

  container.textContent = "";

  const trackLine = document.createElement("div");
  trackLine.className = "timeline-track-line";
  trackLine.setAttribute("aria-hidden", "true");

  const progressLine = document.createElement("div");
  progressLine.className = "timeline-progress-line";
  progressLine.setAttribute("aria-hidden", "true");

  container.appendChild(trackLine);
  container.appendChild(progressLine);

  experiencesData.forEach((exp) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.setAttribute("role", "listitem");

    const axisCol = document.createElement("div");
    axisCol.className = "timeline-axis-col";
    axisCol.setAttribute("aria-hidden", "true");

    const nodeContainer = document.createElement("div");
    nodeContainer.className = "timeline-node-container";

    const outerRing = document.createElement("div");
    outerRing.className = "node-outer-ring";

    const timelineNode = document.createElement("div");
    timelineNode.className = "timeline-node";

    const nodeInner = document.createElement("div");
    nodeInner.className = "node-inner";

    timelineNode.appendChild(nodeInner);
    nodeContainer.appendChild(outerRing);
    nodeContainer.appendChild(timelineNode);
    axisCol.appendChild(nodeContainer);

    const card = document.createElement("div");
    card.className = "timeline-card glass-card";

    const cardInner = document.createElement("div");
    cardInner.className = "timeline-card-inner";

    const header = document.createElement("div");
    header.className = "timeline-card-header";

    const badge = document.createElement("div");
    badge.className = "institution-badge";
    const badgeIcon = document.createElement("i");
    badgeIcon.className = exp.icon || "fa-solid fa-briefcase";
    badge.appendChild(badgeIcon);

    const titleArea = document.createElement("div");
    titleArea.className = "timeline-title-area";

    const dateDisplay = getExperienceDateDisplay(exp);

    const dateSpan = document.createElement("span");
    dateSpan.className = "timeline-date";
    if (dateDisplay.dateText) {
      const calIcon = document.createElement("i");
      calIcon.className = "fa-regular fa-calendar";
      dateSpan.appendChild(calIcon);
      dateSpan.appendChild(document.createTextNode(` ${dateDisplay.dateText}`));
    }

    if (dateDisplay.showDuration) {
      const durBadge = document.createElement("span");
      durBadge.className = "duration-badge";
      durBadge.textContent = dateDisplay.durationText;
      dateSpan.appendChild(durBadge);
    }

    const titleH4 = document.createElement("h4");
    titleH4.className = "timeline-degree";
    titleH4.textContent = exp.title;

    const orgSpan = document.createElement("span");
    orgSpan.className = "timeline-institution";
    const bldIcon = document.createElement("i");
    bldIcon.className = "fa-solid fa-building";
    orgSpan.appendChild(bldIcon);
    orgSpan.appendChild(document.createTextNode(` ${exp.organization}`));

    titleArea.appendChild(dateSpan);
    titleArea.appendChild(titleH4);
    titleArea.appendChild(orgSpan);

    header.appendChild(badge);
    header.appendChild(titleArea);

    const desc = document.createElement("p");
    desc.className = "timeline-desc";
    desc.textContent = exp.description;

    const tagsDiv = document.createElement("div");
    tagsDiv.className = "coursework-tags";
    (exp.tags || []).forEach((tag) => {
      const tagSpan = document.createElement("span");
      tagSpan.textContent = tag;
      tagsDiv.appendChild(tagSpan);
    });

    cardInner.appendChild(header);
    cardInner.appendChild(desc);
    cardInner.appendChild(tagsDiv);

    const certWrap = document.createElement("div");
    certWrap.className = "exp-cert-wrap";
    certWrap.style.marginTop = "16px";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className =
      "exp-cert-btn exp-details-btn cert-footer-btn cert-btn-secondary";
    detailsBtn.setAttribute("data-exp-id", exp.id);
    detailsBtn.setAttribute("aria-label", `View details for ${exp.title}`);

    const detailsIcon = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg",
    );

    detailsIcon.setAttribute("viewBox", "0 0 800 800");
    detailsIcon.setAttribute("width", "32");
    detailsIcon.setAttribute("height", "32");
    detailsIcon.setAttribute("aria-hidden", "true");
    detailsIcon.setAttribute("focusable", "false");
    detailsIcon.classList.add("view-details-icon");

    detailsIcon.innerHTML = `
      <defs>
        <linearGradient id="viewDetailsDocGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FF9F33"/>
          <stop offset="100%" stop-color="#FF4500"/>
        </linearGradient>

        <linearGradient id="viewDetailsCircGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF8A00"/>
          <stop offset="100%" stop-color="#FF3000"/>
        </linearGradient>

        <linearGradient id="viewDetailsHandleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF8A00"/>
          <stop offset="100%" stop-color="#FF3000"/>
        </linearGradient>
      </defs>

      <!-- Top Left Radiating Sparks -->
      <line
        x1="280" y1="140"
        x2="260" y2="90"
        stroke="#161423"
        stroke-width="34"
        stroke-linecap="round"
      />
      <line
        x1="280" y1="140"
        x2="260" y2="90"
        stroke="#FF7A00"
        stroke-width="16"
        stroke-linecap="round"
      />

      <line
        x1="240" y1="175"
        x2="190" y2="135"
        stroke="#161423"
        stroke-width="34"
        stroke-linecap="round"
      />
      <line
        x1="240" y1="175"
        x2="190" y2="135"
        stroke="#FF7A00"
        stroke-width="16"
        stroke-linecap="round"
      />

      <line
        x1="220" y1="230"
        x2="175" y2="215"
        stroke="#161423"
        stroke-width="34"
        stroke-linecap="round"
      />
      <line
        x1="220" y1="230"
        x2="175" y2="215"
        stroke="#FF7A00"
        stroke-width="16"
        stroke-linecap="round"
      />

      <!-- Left Star -->
      <path
        d="M240 495
          Q240 520 265 520
          Q240 520 240 545
          Q240 520 215 520
          Q240 520 240 495 Z"
        fill="#FFB81C"
        stroke="#161423"
        stroke-width="14"
        stroke-linejoin="round"
      />

      <!-- Left Dot -->
      <circle
        cx="260"
        cy="600"
        r="9"
        fill="#FF7A00"
        stroke="#161423"
        stroke-width="12"
      />

      <!-- Right Star -->
      <path
        d="M680 195
          Q680 220 705 220
          Q680 220 680 245
          Q680 220 655 220
          Q680 220 680 195 Z"
        fill="#FFB81C"
        stroke="#161423"
        stroke-width="14"
        stroke-linejoin="round"
      />

      <!-- Right Dot -->
      <circle
        cx="710"
        cy="300"
        r="9"
        fill="#FF7A00"
        stroke="#161423"
        stroke-width="12"
      />

      <!-- Back Document -->
      <rect
        x="290"
        y="210"
        width="270"
        height="440"
        rx="25"
        fill="url(#viewDetailsDocGrad)"
        stroke="#161423"
        stroke-width="18"
      />

      <!-- Front Document -->
      <path
        d="M345 190
          L490 190
          L590 290
          L590 605
          A25 25 0 0 1 565 630
          L345 630
          A25 25 0 0 1 320 605
          L320 215
          A25 25 0 0 1 345 190 Z"
        fill="#FDF4E5"
        stroke="#161423"
        stroke-width="18"
        stroke-linejoin="round"
      />

      <!-- Folded Corner -->
      <path
        d="M490 190
          L490 265
          A25 25 0 0 0 515 290
          L590 290 Z"
        fill="#FF7A00"
        stroke="#161423"
        stroke-width="18"
        stroke-linejoin="round"
      />

      <!-- Info Circle -->
      <circle
        cx="410"
        cy="310"
        r="58"
        fill="url(#viewDetailsCircGrad)"
        stroke="#161423"
        stroke-width="18"
      />

      <!-- Info Dot -->
      <rect
        x="402"
        y="265"
        width="16"
        height="16"
        rx="5"
        fill="#FFFFFF"
      />

      <!-- Info Stem -->
      <path
        d="M395 302
          L395 292
          L417 292
          L417 342
          L427 342
          L427 354
          L391 354
          L391 342
          L403 342
          L403 302 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        stroke-width="2"
        stroke-linejoin="round"
      />

      <!-- Document Text Lines -->
      <path
        d="M360 415 L500 415
          M360 470 L470 470
          M360 525 L420 525"
        stroke="#4A5A75"
        stroke-width="20"
        stroke-linecap="round"
      />

      <!-- Magnifying Glass Handle -->
      <g transform="translate(560, 520) rotate(-45)">
        <rect
          x="-15"
          y="70"
          width="30"
          height="40"
          fill="#161423"
        />

        <rect
          x="-24"
          y="90"
          width="48"
          height="105"
          rx="24"
          fill="url(#viewDetailsHandleGrad)"
          stroke="#161423"
          stroke-width="18"
        />
      </g>

      <!-- Magnifying Glass Lens -->
      <g transform="translate(560, 520)">
        <circle
          cx="0"
          cy="0"
          r="80"
          fill="#FF7A00"
          stroke="#161423"
          stroke-width="18"
        />

        <circle
          cx="0"
          cy="0"
          r="62"
          fill="#FFB81C"
        />

        <circle
          cx="0"
          cy="0"
          r="46"
          fill="#FFF9F0"
        />

        <!-- Glass Reflection -->
        <path
          d="M-28 -8
            A30 30 0 0 1 -8 -28
            A38 38 0 0 0 -36 0 Z"
          fill="#FFFFFF"
          opacity="0.9"
        />
      </g>
    `;

    const btnText = document.createElement("span");
    btnText.textContent = "View Details";

    const arrowIcon = document.createElement("i");
    arrowIcon.className = "fa-solid fa-arrow-right";

    detailsBtn.appendChild(detailsIcon);
    detailsBtn.appendChild(btnText);
    detailsBtn.appendChild(arrowIcon);

    detailsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openExperienceModal(exp);
    });

    certWrap.appendChild(detailsBtn);
    cardInner.appendChild(certWrap);

    card.appendChild(cardInner);

    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
      openExperienceModal(exp);
    });

    item.appendChild(axisCol);
    item.appendChild(card);

    container.appendChild(item);
  });

  container.setAttribute("aria-busy", "false");
}

function initExpCertButtons() {
  const expBtns = document.querySelectorAll(".exp-cert-btn");
  expBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const certId = btn.getAttribute("data-cert-id");
      const found =
        certificates.find((c) => c.id === certId) || certificates[0];
      if (found && typeof openCertModal === "function") {
        openCertModal(found, btn);
      }
    });
  });
}

/* Contact Form */
function initContactSection() {
  const form = document.getElementById("contactForm");
  const sendBtn = document.getElementById("contactSendBtn");
  const successMsg = document.getElementById("contactSuccessMsg");
  const successCloseBtn = document.getElementById("successCloseBtn");
  const errorMsg = document.getElementById("contactErrorMsg");
  const errorCloseBtn = document.getElementById("errorCloseBtn");

  let successHideTimer;
  let errorHideTimer;
  let isSending = false;
  if (!form) return;

  const revealTargets = document.querySelectorAll(
    ".contact-reveal-up, .contact-reveal-left, .contact-reveal-right",
  );
  const mainContainer = document.querySelector(".main-container");
  const scrollRoot =
    mainContainer &&
      window.getComputedStyle(mainContainer).overflowY !== "visible"
      ? mainContainer
      : null;

  const revealContactElements = () => {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  };

  revealContactElements();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: scrollRoot,
        rootMargin: "0px 0px 60px 0px",
        threshold: 0.01,
      },
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealContactElements();
  }

  setTimeout(revealContactElements, 400);

  if (mainContainer) {
    mainContainer.addEventListener(
      "scroll",
      () => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          const rect = contactSection.getBoundingClientRect();
          if (rect.top < window.innerHeight + 100) {
            revealContactElements();
          }
        }
      },
      { passive: true },
    );
  }

  const inputs = form.querySelectorAll(".form-input");
  const textareas = form.querySelectorAll("textarea, .form-textarea");

  textareas.forEach((textarea) => {
    textarea.style.resize = "none";
    textarea.style.overflowX = "hidden";

    const MIN_HEIGHT = 130;
    const MAX_HEIGHT = 320;

    const autoResize = () => {
      textarea.style.height = `${MIN_HEIGHT}px`;
      const currentScrollHeight = textarea.scrollHeight;

      if (currentScrollHeight > MAX_HEIGHT) {
        textarea.style.height = `${MAX_HEIGHT}px`;
        textarea.style.overflowY = "auto";
      } else {
        const targetHeight = Math.max(MIN_HEIGHT, currentScrollHeight);
        textarea.style.height = `${targetHeight}px`;
        textarea.style.overflowY = "auto";
      }
    };

    textarea.addEventListener("input", autoResize);
    textarea.addEventListener("change", autoResize);
    textarea.addEventListener("keyup", autoResize);

    autoResize();
    requestAnimationFrame(autoResize);
    setTimeout(autoResize, 50);
    setTimeout(autoResize, 250);
  });

  window.addEventListener("resize", () => {
    textareas.forEach((t) => {
      t.dispatchEvent(new Event("input"));
    });
  });

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const group = getClosestElement(input, ".form-group");
      if (group && group.classList.contains("has-error")) {
        validateField(input);
      }
    });
  });

  function validateField(input) {
    const group = getClosestElement(input, ".form-group");
    if (!group) return true;

    const val = input.value.trim();
    let isValid = true;

    if (input.required && !val) {
      isValid = false;
    } else if (input.type === "email" && val) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(val)) {
        isValid = false;
      }
    } else if (input.tagName.toLowerCase() === "textarea" && val) {
      if (val.length < 10) {
        isValid = false;
      }
    }

    if (!isValid) {
      group.classList.add("has-error");
    } else {
      group.classList.remove("has-error");
    }

    input.setAttribute("aria-invalid", isValid ? "false" : "true");

    return isValid;
  }

  if (successCloseBtn) {
    successCloseBtn.addEventListener("click", () => {
      clearTimeout(successHideTimer);

      if (successMsg) {
        successMsg.style.display = "none";
      }
    });
  }

  if (errorCloseBtn) {
    errorCloseBtn.addEventListener("click", () => {
      clearTimeout(errorHideTimer);

      if (errorMsg) {
        errorMsg.style.display = "none";
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isSending) return;

    if (successMsg) {
      successMsg.style.display = "none";
    }

    if (errorMsg) {
      errorMsg.style.display = "none";
    }

    let isFormValid = true;
    inputs.forEach((input) => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      const firstInvalid = form.querySelector(
        ".form-group.has-error .form-input",
      );
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (successMsg) {
      successMsg.style.display = "none";
    }

    if (errorMsg) {
      errorMsg.style.display = "none";
    }

    if (sendBtn) {
      isSending = true;
      sendBtn.disabled = true;
      const btnText = sendBtn.querySelector(".btn-text");
      const btnArrow = sendBtn.querySelector(".btn-arrow");
      const btnSpinner = sendBtn.querySelector(".btn-spinner");

      if (btnText) btnText.textContent = "SENDING...";
      if (btnArrow) btnArrow.style.display = "none";
      if (btnSpinner) btnSpinner.style.display = "inline-block";

      emailjs
        .sendForm("service_rli22xp", "template_xbzor5s", form)
        .then(() => {
          isSending = false;
          sendBtn.disabled = false;

          if (btnText) btnText.textContent = "SEND MESSAGE";
          if (btnArrow) btnArrow.style.display = "inline-block";
          if (btnSpinner) btnSpinner.style.display = "none";

          form.reset();

          textareas.forEach((t) => {
            t.style.height = "130px";
            t.style.overflowY = "auto";
          });

          form
            .querySelectorAll(".form-group")
            .forEach((g) => g.classList.remove("has-error"));

          if (errorMsg) {
            errorMsg.style.display = "none";
          }

          if (successMsg) {
            successMsg.style.display = "flex";
            successMsg.focus();
            clearTimeout(successHideTimer);

            successHideTimer = setTimeout(() => {
              successMsg.style.display = "none";
            }, 5000);
          }
        })
        .catch((error) => {
          isSending = false;
          console.error("EmailJS Error:", error);

          sendBtn.disabled = false;

          if (btnText) btnText.textContent = "SEND MESSAGE";
          if (btnArrow) btnArrow.style.display = "inline-block";
          if (btnSpinner) btnSpinner.style.display = "none";

          if (successMsg) {
            successMsg.style.display = "none";
          }

          if (errorMsg) {
            errorMsg.style.display = "flex";
            errorMsg.focus();
            clearTimeout(errorHideTimer);

            errorHideTimer = setTimeout(() => {
              errorMsg.style.display = "none";
            }, 7000);
          }
        });
    }
  });
}

/* Image Protection */
function initImageProtection() {
  document.addEventListener("contextmenu", (e) => {
    const isImg =
      (e.target && e.target.tagName === "IMG") ||
      Boolean(getClosestElement(e.target, "img"));
    if (isImg) {
      e.preventDefault();
      return false;
    }
  });

  document.addEventListener("dragstart", (e) => {
    const isImg =
      (e.target && e.target.tagName === "IMG") ||
      Boolean(getClosestElement(e.target, "img"));
    if (isImg) {
      e.preventDefault();
      return false;
    }
  });

  document.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
    img.setAttribute("oncontextmenu", "return false;");
  });
}

/* Scroll Progress Bar */
function initScrollProgressBar() {
  const fillEl = document.getElementById("scrollProgressBarFill");
  if (!fillEl) return;

  function updateProgress() {
    const mainContainer = document.getElementById("mainContainer");
    let scrollTop = 0;
    let scrollHeight = 0;
    let clientHeight = 0;

    if (mainContainer && mainContainer.scrollHeight > mainContainer.clientHeight) {
      scrollTop = mainContainer.scrollTop;
      scrollHeight = mainContainer.scrollHeight;
      clientHeight = mainContainer.clientHeight;
    } else {
      scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
      clientHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    }

    const maxScroll = scrollHeight - clientHeight;
    const percentage = maxScroll > 0 ? (scrollTop / maxScroll) : 0;

    // Use transform instead of height
    fillEl.style.transform = `scaleY(${Math.min(1, Math.max(0, percentage))})`;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  const mainContainer = document.getElementById("mainContainer");
  if (mainContainer) {
    mainContainer.addEventListener("scroll", updateProgress, { passive: true });
  }

  updateProgress();
}
