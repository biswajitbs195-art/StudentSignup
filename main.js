const isLoggedIn = localStorage.getItem("isLoggedIn");
const user = JSON.parse(localStorage.getItem("user"));

if (isLoggedIn !== "true") {
  window.location.href = "index.html";
}

const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");

if (user) {
  welcomeUser.textContent =
    "Welcome, " + user.fullName + " (" + user.email + ")";
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
});
