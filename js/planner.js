const form = document.getElementById("planner-form");
const place = document.getElementById("place");
const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");
const people = document.getElementById("people");
const error = document.getElementById("error");
const result = document.getElementById("trip-result");

const activities = [
  "Guided tour of the main sights",
  "Visit museums and local markets",
  "Try the local food",
  "Day trip outside the city",
  "Free day to relax",
];

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    error.textContent = "";
    result.textContent = "";

    if (place.value === "") {
      error.textContent = "Please choose a place.";
      return;
    }

    if (startDate.value === "" || endDate.value === "") {
      error.textContent = "Please choose both dates.";
      return;
    }

    const start = new Date(startDate.value);
    const end = new Date(endDate.value);

    if (end < start) {
      error.textContent = "End date must be after start date.";
      return;
    }

    const persons = Number(people.value);

    if (persons < 1) {
      error.textContent = "At least 1 person.";
      return;
    }

    const oneDay = 1000 * 60 * 60 * 24;
    const days = (end - start) / oneDay + 1;

    const placeName = place.options[place.selectedIndex].text;
    const price = Number(place.value);
    const total = price * persons;

    const title = document.createElement("h2");
    title.textContent = placeName;

    const dayWord = days === 1 ? "day" : "days";
    const info = document.createElement("p");
    info.textContent = `${startDate.value} - ${endDate.value} · ${days} ${dayWord} · ${persons} people`;

    const list = document.createElement("ol");

    for (let i = 1; i <= days; i++) {
      let text;

      if (i === 1) {
        text = `Arrive in ${placeName} and check in to the hotel`;
      } else if (i === days) {
        text = "Last walk, shopping and travel home";
      } else {
        text = activities[(i - 2) % activities.length];
      }

      const item = document.createElement("li");
      item.textContent = `Day ${i} - ${text}`;
      list.append(item);
    }

    const priceText = document.createElement("p");
    priceText.classList.add("trip-price");
    priceText.textContent = `Price: ${total} €`;

    const links = document.createElement("div");
    links.classList.add("trip-links");
    links.innerHTML = `<a href="budget.html" class="btn">See the budget</a>
      <a href="profile.html" class="btn btn-outline">My trips</a>`;

    document.getElementById("trip-intro").style.display = "none";
    result.append(title, info, list, priceText, links);

    const trips = JSON.parse(localStorage.getItem("myTrips")) || [];

    trips.push({
      place: placeName,
      start: startDate.value,
      end: endDate.value,
      days: days,
      people: persons,
      price: price,
      total: total,
    });

    localStorage.setItem("myTrips", JSON.stringify(trips));
  });
}

const tripsList = document.getElementById("trips-list");
const noTrips = document.getElementById("no-trips");

if (tripsList) {
  const savedTrips = JSON.parse(localStorage.getItem("myTrips")) || [];

  if (savedTrips.length > 0) {
    noTrips.style.display = "none";
  }

  for (const trip of savedTrips) {
    tripsList.innerHTML += `<tr>
      <td>${trip.place}</td>
      <td>${trip.start}</td>
      <td>${trip.days}</td>
      <td>${trip.people}</td>
      <td>${trip.total} €</td>
    </tr>`;
  }
}
