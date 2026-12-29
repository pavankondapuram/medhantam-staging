(() => {
  const html = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const brandLogo = document.getElementById("brandLogo");

  function setTheme(next) {
    html.setAttribute("data-theme", next);
    if (themeLabel) themeLabel.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
    if (brandLogo) {
      brandLogo.src = next === "dark" ? "logo/medhantam-logo-white-s.png" : "logo/medhantam-logo-black-s.png";
    }
  }

  themeBtn?.addEventListener("click", () => {
    const cur = html.getAttribute("data-theme") || "light";
    setTheme(cur === "light" ? "dark" : "light");
  });

  const sidebar = document.getElementById("sidebar");
  document.getElementById("menuBtn")?.addEventListener("click", () => sidebar?.classList.add("is-open"));
  document.getElementById("sidebarClose")?.addEventListener("click", () => sidebar?.classList.remove("is-open"));

  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("hello@medhantam.shop");
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Email"), 2000);
    } catch {
      copyBtn.textContent = "hello@medhantam.shop";
    }
  });
})();
