const FOOD = 30;    
const ACTIVITIES = 20; 

const trips = JSON.parse(localStorage.getItem("myTrips")) || [];

if (trips.length === 0) {
  document.getElementById("budget-table").style.display = "none";
} else {
  document.getElementById("no-budget").style.display = "none";

  const trip = trips[trips.length - 1]; // udhetimi i fundit

  const travel = trip.price * trip.people;
  const food = FOOD * trip.days * trip.people;
  const activities = ACTIVITIES * trip.days * trip.people;
  const total = travel + food + activities;

  document.getElementById("budget-title").textContent =
    trip.place + " · " + trip.days + " days · " + trip.people + " people";

  document.getElementById("budget-list").innerHTML =
    "<tr><td>Flight and hotel</td><td>" + trip.price + " € × " + trip.people + " people</td><td>" + travel + " €</td></tr>" +
    "<tr><td>Food</td><td>" + FOOD + " € × " + trip.days + " days × " + trip.people + " people</td><td>" + food + " €</td></tr>" +
    "<tr><td>Activities</td><td>" + ACTIVITIES + " € × " + trip.days + " days × " + trip.people + " people</td><td>" + activities + " €</td></tr>";

  document.getElementById("budget-total").textContent = total + " €";
}