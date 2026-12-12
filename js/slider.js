const images = [
  "img/roma.jpg",
  "img/santorini.jpg",
  "img/petra.jpg",
  "img/bali.jpg",
];
const places = [
  "Rome, Italy",
  "Santorini, Greece",
  "Petra, Jordan",
  "Bali, Indonesia",
];

const hero = document.getElementById("hero");
const place = document.getElementById("place");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide() {
  hero.style.backgroundImage =
    "linear-gradient(90deg, rgba(10, 12, 16, 0.85), rgba(10, 12, 16, 0.25)), url(" +
    images[current] +
    ")";
  place.textContent = places[current];
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[current].classList.add("active");
}

document.getElementById("next").addEventListener("click", function () {
  current++;
  if (current === images.length) {
    current = 0;
  }
  showSlide();
});

document.getElementById("prev").addEventListener("click", function () {
  current--;
  if (current < 0) {
    current = images.length - 1;
  }
  showSlide();
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    current = i;
    showSlide();
  });
}
