const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

function validateEmail(email) {
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return pattern.test(email);
}

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();
    const signupMessage = document.getElementById("signupMessage");

    if (
      fullName === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "All fields are required";
      return;
    }

    if (!validateEmail(email)) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Invalid email format";
      return;
    }

    if (password.length < 6) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Password must be at least 6 characters";
      return;
    }

    if (password !== confirmPassword) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Passwords do not match";
      return;
    }

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email) {
      signupMessage.style.color = "red";
      signupMessage.textContent = "Email already exists";
      return;
    }

    const userData = {
      fullName: fullName,
      email: email,
      password: password,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    signupMessage.style.color = "green";
    signupMessage.textContent = "Signup successful! Redirecting to login...";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const loginMessage = document.getElementById("loginMessage");

    if (email === "" || password === "") {
      loginMessage.style.color = "red";
      loginMessage.textContent = "All fields are required";
      return;
    }

    if (!validateEmail(email)) {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Invalid email format";
      return;
    }

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      loginMessage.style.color = "red";
      loginMessage.textContent = "No account found. Please signup first.";
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true");
      loginMessage.style.color = "green";
      loginMessage.textContent = "Login successful!";

      setTimeout(() => {
        window.location.href = "home.html";
      }, 1000);
    } else {
      loginMessage.style.color = "red";
      loginMessage.textContent = "Wrong email or password";
    }
  });
}
