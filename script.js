const header = document.getElementById("header");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const form = document.getElementById("consultForm");
const toast = document.getElementById("toast");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const country = data.get("country");
  const phone = data.get("phone");
  const message = `Здравствуйте! Хочу консультацию по оформлению визы. Страна: ${country}. Телефон: ${phone}`;
  window.open(`https://wa.me/996755283996?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  toast.classList.add("show");
  form.reset();
  setTimeout(() => toast.classList.remove("show"), 4000);
});
