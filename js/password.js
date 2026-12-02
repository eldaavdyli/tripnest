// Show / Hide password
const showPassword = document.getElementById("show-password");
const passwords = document.querySelectorAll(".password");

showPassword.addEventListener("change", function () {
  for (let i = 0; i < passwords.length; i++) {
    if (showPassword.checked) {
      passwords[i].type = "text";     // shfaqe
    } else {
      passwords[i].type = "password"; // fshihe
    }
  }
});