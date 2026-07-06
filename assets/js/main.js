(() => {
  "use strict";
  // мобильное меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }
  // демо-отправка формы
  const fb = document.getElementById("formBtn");
  if (fb) fb.addEventListener("click", e => {
    e.preventDefault();
    const form = fb.closest("form");
    if (form && !form.checkValidity()) { form.reportValidity(); return; }
    const t = fb.textContent;
    fb.textContent = "✓ Заявка отправлена";
    fb.style.background = "var(--ok)";
    setTimeout(() => { fb.textContent = t; fb.style.background = ""; if (form) form.reset(); }, 2500);
  });
})();
