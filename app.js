(function () {
  const cfg = window.TRANSCRIPT_SITE || {};
  const clientId = String(cfg.clientId || "").trim();
  const permissions = String(cfg.permissions || "8");
  const scopes = (cfg.scopes || ["bot", "applications.commands"]).join("%20");

  function inviteUrl() {
    if (!clientId) return "#";
    return (
      "https://discord.com/api/oauth2/authorize" +
      `?client_id=${encodeURIComponent(clientId)}` +
      `&permissions=${encodeURIComponent(permissions)}` +
      `&scope=${scopes}`
    );
  }

  const url = inviteUrl();
  const support = cfg.supportInvite || "#";

  ["invite-btn", "invite-btn-2", "nav-invite"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  const supportBtn = document.getElementById("support-btn");
  if (supportBtn) {
    supportBtn.href = support;
  }

  const heroImg = document.querySelector(".hero-bg img");
  if (heroImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, 500);
        heroImg.style.translate = `0 ${y * 0.1}px`;
      },
      { passive: true }
    );
  }
})();
