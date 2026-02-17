const API = "/api/auth";

function getToken() {
  return localStorage.getItem("token");
}
function setToken(t) {
  localStorage.setItem("token", t);
}
function clearToken() {
  localStorage.removeItem("token");
}

function showAlert(msg, type) {
  var alert = document.getElementById("alert");
  if (!alert) return;
  alert.textContent = msg;
  alert.className = "alert " + (type || "error") + " show";
  setTimeout(function () {
    alert.classList.remove("show");
  }, 3500);
}

function switchTab(tab) {
  var loginForm = document.getElementById("login-form");
  var registerForm = document.getElementById("register-form");
  var tabLogin = document.getElementById("tab-login");
  var tabRegister = document.getElementById("tab-register");
  var alert = document.getElementById("alert");

  if (alert) alert.className = "alert";

  if (tab === "login") {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
  } else {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
  }
}

async function handleLogin(e) {
  e.preventDefault();
  var email = document.getElementById("login-email").value.trim();
  var password = document.getElementById("login-password").value;
  var btn = document.getElementById("login-btn");

  btn.disabled = true;
  btn.textContent = "Logging in...";

  try {
    var res = await fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    var data = await res.json();

    if (!res.ok) {
      showAlert(data.message || "Login failed");
      return;
    }

    setToken(data.token);
    showAlert("Login successful!", "success");

    setTimeout(function () {
      window.location.href = data.user.role === "admin" ? "/admin" : "/user";
    }, 500);
  } catch (err) {
    showAlert("Something went wrong, try again");
  } finally {
    btn.disabled = false;
    btn.textContent = "Login";
  }
}

async function handleRegister(e) {
  e.preventDefault();
  var name = document.getElementById("reg-name").value.trim();
  var email = document.getElementById("reg-email").value.trim();
  var password = document.getElementById("reg-password").value;
  var btn = document.getElementById("register-btn");

  btn.disabled = true;
  btn.textContent = "Creating account...";

  try {
    var res = await fetch(API + "/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    var data = await res.json();

    if (!res.ok) {
      showAlert(data.message || "Registration failed");
      return;
    }

    setToken(data.token);
    showAlert("Account created! Redirecting...", "success");

    setTimeout(function () {
      window.location.href = "/user";
    }, 500);
  } catch (err) {
    showAlert("Something went wrong, try again");
  } finally {
    btn.disabled = false;
    btn.textContent = "Register";
  }
}

async function requireAuth(role) {
  var token = getToken();
  if (!token) {
    window.location.href = "/";
    return;
  }

  try {
    var res = await fetch(API + "/me", {
      headers: { Authorization: "Bearer " + token },
    });

    if (!res.ok) {
      clearToken();
      window.location.href = "/";
      return;
    }

    var data = await res.json();
    var user = data.user;

    if (user.role !== role) {
      window.location.href = user.role === "admin" ? "/admin" : "/user";
      return;
    }

    fillUserDetails(user);
  } catch (err) {
    clearToken();
    window.location.href = "/";
  }
}

function fillUserDetails(user) {
  var nameEl = document.getElementById("user-name");
  var emailEl = document.getElementById("user-email");
  var roleEl = document.getElementById("user-role");
  var dateEl = document.getElementById("user-date");

  if (nameEl) nameEl.textContent = user.name;
  if (emailEl) emailEl.textContent = user.email;
  if (roleEl)
    roleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  if (dateEl) {
    var d = new Date(user.created_at);
    dateEl.textContent = d.toLocaleDateString();
  }
}

function logout() {
  clearToken();
  window.location.href = "/";
}

(function () {
  if (
    window.location.pathname !== "/" &&
    window.location.pathname !== "/index.html"
  )
    return;

  var token = getToken();
  if (!token) return;

  fetch(API + "/me", {
    headers: { Authorization: "Bearer " + token },
  })
    .then(function (res) {
      if (!res.ok) return;
      return res.json();
    })
    .then(function (data) {
      if (!data) return;
      window.location.href = data.user.role === "admin" ? "/admin" : "/user";
    })
    .catch(function () {});
})();
