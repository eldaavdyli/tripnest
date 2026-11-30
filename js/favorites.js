const favButtons = document.querySelectorAll(".fav-btn");
let saved = JSON.parse(localStorage.getItem("savedPlaces")) || [];

function isSaved(name) {
  for (let i = 0; i < saved.length; i++) {
    if (saved[i].name === name) {
      return true;
    }
  }
  return false;
}

for (let i = 0; i < favButtons.length; i++) {
  const button = favButtons[i];

  if (isSaved(button.dataset.name)) {
    button.textContent = "♥";
  }

  button.addEventListener("click", function () {
    const name = button.dataset.name;

    if (isSaved(name)) {
      saved = saved.filter(function (place) {
        return place.name !== name;
      });
      button.textContent = "♡";
    } else {
      saved.push({
        name: name,
        image: button.dataset.image,
        country: button.dataset.country,
        price: button.dataset.price,
      });
      button.textContent = "♥";
    }

    localStorage.setItem("savedPlaces", JSON.stringify(saved));
  });
}
