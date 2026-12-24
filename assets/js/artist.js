(function () {
  document.documentElement.classList.add("js");
  const toggle = document.querySelector(".navToggle");
  const nav = document.getElementById("artist-navigation");
  const mobile = window.matchMedia("(max-width: 920px)");

  function setNavigationOpen(open, restoreFocus = false) {
    if (!toggle || !nav) return;
    nav.classList.toggle("isOpen", open);
    toggle.classList.toggle("isOpen", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".navToggleLabel").textContent = open ? "Close" : "Menu";
    if (restoreFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => setNavigationOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      setNavigationOpen(false);
      let url;
      try { url = new URL(link.href); } catch { return; }
      if (url.origin === location.origin && url.pathname === location.pathname && url.hash) {
        const target = document.getElementById(url.hash.slice(1));
        if (target) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNavigationOpen(false, true);
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".topbar")) setNavigationOpen(false);
    });
    document.addEventListener("focusin", (event) => {
      if (!event.target.closest(".topbar")) setNavigationOpen(false);
    });
    mobile.addEventListener("change", () => {
      const focusWasInNav = nav.contains(document.activeElement);
      setNavigationOpen(false, mobile.matches && focusWasInNav);
    });
  }

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  if (!form || !status || !window.fetch || !window.FormData || !window.AbortController) return;
  let sending = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || form.elements._gotcha.value) return;
    const message = form.elements.message;
    if (!message.value.trim()) {
      message.setCustomValidity("Please add a message.");
      message.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    sending = true;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Sending…";
    form.setAttribute("aria-busy", "true");
    status.className = "status";
    status.textContent = "Sending your message…";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: controller.signal
      });
      if (!response.ok) throw new Error("Submission failed");
      status.className = "status ok";
      status.textContent = "Message sent. Thanks for getting in touch.";
      form.reset();
    } catch (error) {
      status.className = "status bad";
      status.textContent = error.name === "AbortError"
        ? "The request timed out. Delivery could not be confirmed. Your text is still in the form; please try again later."
        : "The message could not be sent. Your text is still in the form; check your connection and try again.";
    } finally {
      clearTimeout(timeout);
      sending = false;
      form.removeAttribute("aria-busy");
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
  form.elements.message.addEventListener("input", () => form.elements.message.setCustomValidity(""));
})();
