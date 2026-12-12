const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameRegex = /^[A-Za-zËëÇç ]{3,}$/;

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("login-error");

    const errors = [];

    if (!emailRegex.test(email)) {
      errors.push("Please write a valid email.");
    }

    if (password.length < 6) {
      errors.push("Password must have at least 6 characters.");
    }

    if (errors.length > 0) {
      message.classList.remove("success");
      message.innerHTML = errors.join("<br>");
    } else {
      message.classList.add("success");
      message.textContent = "Welcome back! You are logged in.";
      loginForm.reset();
    }
  });
}

const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;
    const message = document.getElementById("register-error");

    const errors = [];

    if (!nameRegex.test(name)) {
      errors.push("Name must have only letters (at least 3).");
    }

    if (!emailRegex.test(email)) {
      errors.push("Please write a valid email.");
    }

    if (password.length < 6) {
      errors.push("Password must have at least 6 characters.");
    }

    if (password !== confirm) {
      errors.push("Passwords do not match.");
    }

    if (errors.length > 0) {
      message.classList.remove("success");
      message.innerHTML = errors.join("<br>");
    } else {
      message.classList.add("success");
      message.textContent = "Your account was created!";
      registerForm.reset();
    }
  });
}