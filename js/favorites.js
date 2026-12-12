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

const savedList = document.getElementById("saved-list");
const noSaved = document.getElementById("no-saved");

if (savedList) {
  if (saved.length > 0) {
    noSaved.style.display = "none";
  }

  for (const item of saved) {
    savedList.innerHTML += `<article class="card" style="background-image: url(${item.image})">
      <div class="card-body">
        <h3>${item.name}</h3>
        <p class="country">${item.country}</p>
        <div class="card-footer">
          <span class="price">from ${item.price} €</span>
          <a href="planner.html" class="btn btn-small">Plan trip</a>
        </div>
      </div>
    </article>`;
  }
}
