/* Small demo behaviours: year, TOC highlighting, form status, canvas. */
(() => {
  "use strict";

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /* Table of contents ------------------------------------------------------ */

  const links = Array.from(document.querySelectorAll("[data-toc] a[href^='#']"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (links.length && sections.length && "IntersectionObserver" in window) {
    const setActive = (id) => {
      links.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-10% 0px -70% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* Demo forms ------------------------------------------------------------- */

  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    const status = form.querySelector("[data-form-status]");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!status) return;

      const invalid = form.querySelectorAll(":invalid").length;
      status.textContent = invalid
        ? `Blocked by native validation: ${invalid} field${invalid === 1 ? "" : "s"} still need attention.`
        : "Submitted locally. No data was sent anywhere.";
    });

    form.addEventListener(
      "invalid",
      () => {
        if (status) {
          status.textContent =
            "Native validation blocked the submit. Fix the highlighted field(s).";
        }
      },
      true,
    );

    form.addEventListener("reset", () => {
      if (status) status.textContent = "Form reset.";
    });
  });

  /* Range output ----------------------------------------------------------- */

  document.querySelectorAll("[data-range-output]").forEach((input) => {
    const output = document.getElementById(input.dataset.rangeOutput);
    if (!output) return;

    const update = () => {
      output.textContent = input.value;
    };

    input.addEventListener("input", update);
    update();
  });

  /* Reading progress ------------------------------------------------------- */

  const progressBar = document.querySelector("[data-reading-progress]");

  if (progressBar) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progressBar.style.setProperty("--demo-progress", String(ratio));
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* Canvas ----------------------------------------------------------------- */

  const canvas = document.getElementById("demo-canvas");

  if (canvas && canvas.getContext) {
    const context = canvas.getContext("2d");

    const palette = () => {
      const reading = document.documentElement.hasAttribute("data-reading");
      const dark = window.Mirul?.theme.effective() === "dark";

      if (reading) {
        return dark
          ? { bg: "#191512", primary: "#e0a878", muted: "#b9aa99" }
          : { bg: "#f5efe4", primary: "#a34d2d", muted: "#7a6a58" };
      }

      return dark
        ? { bg: "#1e2030", primary: "#a5b4fc", muted: "#9ca3af" }
        : { bg: "#eff1f7", primary: "#4f46e5", muted: "#64748b" };
    };

    const draw = () => {
      const { bg, primary, muted } = palette();

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = bg;
      context.fillRect(0, 0, canvas.width, canvas.height);

      const heights = [34, 56, 44, 78, 66, 92, 72, 100];
      const width = 34;
      const gap = 22;

      context.fillStyle = muted;
      context.globalAlpha = 0.25;
      context.fillRect(30, canvas.height - 34, 580, 1);
      context.globalAlpha = 1;

      heights.forEach((height, index) => {
        context.fillStyle = primary;
        context.globalAlpha = 0.25 + index * 0.09;
        context.fillRect(30 + index * (width + gap), canvas.height - 34 - height, width, height);
      });

      context.globalAlpha = 1;
      context.fillStyle = muted;
      context.font = "13px ui-monospace, SFMono-Regular, Menlo, monospace";
      context.fillText("canvas · draws with resolved demo colors", 30, 28);
    };

    draw();
    document.addEventListener("mirul:themechange", draw);
    document.addEventListener("mirul:readingchange", draw);
  }
})();
