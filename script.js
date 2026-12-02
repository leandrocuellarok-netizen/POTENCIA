(() => {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav");
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  if (!button || !nav) return;
  const close = () => {
    button.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  };
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { close(); button.focus(); }
  });
})();