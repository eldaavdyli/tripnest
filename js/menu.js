// Hamburger menu ne telefon: kur klikon butonin, menyja hapet ose mbyllet
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});