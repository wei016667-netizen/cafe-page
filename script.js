const navToggle = document.querySelector("#nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = document.querySelectorAll("#primary-nav a");
const siteHeader = document.querySelector(".site-header");
const currentYear = document.querySelector("#current-year");

function updateHeaderStyle() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

navToggle.addEventListener("click", function () {
  const isOpen = primaryNav.classList.toggle("is-open");

  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
  navToggle.textContent = isOpen ? "关闭" : "菜单";
});

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "打开导航菜单");
    navToggle.textContent = "菜单";
  });
});

window.addEventListener("scroll", updateHeaderStyle);
updateHeaderStyle();

currentYear.textContent = new Date().getFullYear();
