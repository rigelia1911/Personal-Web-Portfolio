(function () {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const sections = document.querySelectorAll("main section[id]");

  const closeNav = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.style.overflow = open ? "" : "hidden";
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });
  }

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (sections.length && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${id}`
            );
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  const expButtons = document.querySelectorAll("[data-exp]");
  const expCopies = document.querySelectorAll("[data-exp-copy]");

  expButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.getAttribute("data-exp");
      expButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      expCopies.forEach((copy) => {
        copy.classList.toggle(
          "is-active",
          copy.getAttribute("data-exp-copy") === key
        );
      });
    });
  });

  const switchRoot = document.querySelector("[data-switch]");
  if (switchRoot) {
    const buttons = switchRoot.querySelectorAll("[data-switch-to]");
    const panels = document.querySelectorAll("[data-panel]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-switch-to");
        buttons.forEach((item) => item.classList.toggle("is-active", item === button));
        panels.forEach((panel) => {
          const match = panel.getAttribute("data-panel") === target;
          panel.classList.toggle("is-active", match);
          panel.hidden = !match;
        });
      });
    });
  }

  document.querySelectorAll("[data-expand]").forEach((card) => {
    const trigger = card.querySelector(".archive-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const open = card.classList.contains("is-open");
      document.querySelectorAll("[data-expand].is-open").forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector(".archive-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        card.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
