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
    new IntersectionObserver(([entry]) => {
      footerDock.classList.toggle("isHidden", entry.isIntersecting);
      footerDock.toggleAttribute("inert", entry.isIntersecting);
    }).observe(siteFooter);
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
      if (email && !email.checkValidity()) { email.reportValidity(); setStatus("Please enter a valid email address.", "bad"); return; }
      if (message && !message.checkValidity()) { message.reportValidity(); setStatus("Please add a message.", "bad"); return; }

      const button = contactForm.querySelector('button[type="submit"]');
      const originalLabel = button ? button.textContent : "";
      if (button) { button.disabled = true; button.textContent = "Sending…"; }
      try {
        const response = await fetch(contactForm.action, { method: contactForm.method || "POST", body: new FormData(contactForm), headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Submission failed");
        setStatus("Message received. Giblinibits will be in touch.", "ok");
        contactForm.reset();
      } catch (error) {
        setStatus("The message did not send. Please try again.", "bad");
      } finally {
        if (button) { button.disabled = false; button.textContent = originalLabel; }
      }
    });
  }
})();
