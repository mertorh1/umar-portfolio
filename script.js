document.addEventListener("DOMContentLoaded", () => {
  // Header scroll effect
  const header = document.querySelector(".site-header");

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader);
  }

  // Reveal animations
  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // --------------------------------------------------
  // CONTACT MENU
  // --------------------------------------------------

  const contactTrigger = document.getElementById("contact-trigger");
  const contactMenu = document.getElementById("contact-menu");
  const heroContactTrigger = document.querySelector(".hero-contact-trigger");

  function openContactMenu() {
    if (contactMenu) {
      contactMenu.classList.add("open");
    }
  }

  function closeContactMenu() {
    if (contactMenu) {
      contactMenu.classList.remove("open");
    }
  }

  function toggleContactMenu(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!contactMenu) return;

    contactMenu.classList.toggle("open");
  }

  // Top navigation Let's Talk button
  if (contactTrigger && contactMenu) {
    contactTrigger.addEventListener("click", toggleContactMenu);
  }

  // Hero Let's Talk button
  if (heroContactTrigger && contactMenu) {
    heroContactTrigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      openContactMenu();

      if (header) {
        header.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  }

  // Don't close the menu when clicking inside it
  if (contactMenu) {
    contactMenu.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  // Close when clicking elsewhere
  document.addEventListener("click", () => {
    closeContactMenu();
  });

  // Close with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeContactMenu();
    }
  });
});