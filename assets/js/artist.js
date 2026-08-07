(function () {
  const topbar = document.querySelector(".topbar");
  const navToggle = document.querySelector(".navToggle");
  const nav = document.getElementById("artist-navigation");

  function setNavigationOpen(open) {
    if (!navToggle || !nav) return;
    nav.classList.toggle("isOpen", open);
    navToggle.classList.toggle("isOpen", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    const label = navToggle.querySelector(".navToggleLabel");
    if (label) label.textContent = open ? "Close" : "Menu";
  }

  if (topbar) {
    const updateHeader = () => topbar.classList.toggle("isScrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => { if (event.target.closest("a")) setNavigationOpen(false); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") setNavigationOpen(false); });
  }

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  const siteFooter = document.getElementById("site-footer");
  const footerDock = document.querySelector(".footerDock");
  if (siteFooter && footerDock && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      footerDock.classList.toggle("isHidden", entry.isIntersecting);
      footerDock.toggleAttribute("inert", entry.isIntersecting);
    });
    observer.observe(siteFooter);
  }

  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  function setStatus(message, kind) {
    if (!contactStatus) return;
    contactStatus.textContent = message || "";
    contactStatus.classList.remove("ok", "bad");
    if (kind) contactStatus.classList.add(kind);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = document.getElementById("contact-email");
      const message = document.getElementById("contact-message");
      const gotcha = contactForm.querySelector('input[name="_gotcha"]');
      setStatus("", null);
      if (gotcha && gotcha.value) return;
      if (email && !email.checkValidity()) {
        email.reportValidity();
        setStatus("That email address appears to be wearing a disguise.", "bad");
        return;
      }
      if (message && !message.checkValidity()) {
        message.reportValidity();
        setStatus("The transmission needs at least one actual word.", "bad");
        return;
      }

      const button = contactForm.querySelector('button[type="submit"]');
      const originalLabel = button ? button.textContent : "";
      if (button) { button.disabled = true; button.textContent = "Launching…"; }
      try {
        const response = await fetch(contactForm.action, {
          method: contactForm.method || "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");
        setStatus("Transmission received. The bunker lights just flickered.", "ok");
        contactForm.reset();
      } catch (error) {
        setStatus("The launch tube jammed. Please try again in a moment.", "bad");
      } finally {
        if (button) { button.disabled = false; button.textContent = originalLabel; }
      }
    });
  }

  const grid = document.getElementById("artist-music-grid");
  if (!grid || !window.GiblinibitsSongUI) return;
  const ui = window.GiblinibitsSongUI;

  fetch("data/songs.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Could not load song data");
      return response.json();
    })
    .then((songs) => {
      const items = Array.isArray(songs) ? songs.slice(0, 6) : [];
      ui.injectJsonLd("artist-schema", ui.artistSchema());
      if (!items.length) {
        grid.innerHTML = '<div class="small">The evidence locker is temporarily empty.</div>';
        return;
      }
      grid.innerHTML = items.map((song) => {
        const title = ui.escapeHtml(song.title || "Untitled song");
        const tagline = ui.escapeHtml(song.tagline || "");
        const image = ui.attr(ui.fromSiteRoot(song.image || ""));
        const detail = ui.attr(ui.detailUrl(song));
        return `
          <article class="musicTile songTile-${ui.cssToken(song.id || title)}">
            <a class="tileArtwork" href="${detail}" aria-label="Open details for ${title}">
              <img class="${ui.imageFitClass(song, "tileImage")}" src="${image}" alt="Cover art for ${title}">
            </a>
            <div class="tilePad">
              <div class="tileTitle"><a href="${detail}">${title}</a></div>
              ${tagline ? `<div class="tileTag">${tagline}</div>` : ""}
              <div class="tileActions">${ui.renderLinkButtons(song, { includeDetails: true, compact: true })}</div>
            </div>
          </article>`;
      }).join("");
    })
    .catch(() => { grid.innerHTML = '<div class="small">The evidence locker refuses to open right now.</div>'; });
})();
