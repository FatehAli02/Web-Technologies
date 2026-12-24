document.addEventListener("DOMContentLoaded", () => {
  const authLinks = document.getElementById("auth-links");
  if (!authLinks) return;
  if (authLinks.dataset.adminAuthenticated === "true") return;

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    localStorage.removeItem("user");
  }
  const token = localStorage.getItem("token");

  authLinks.replaceChildren();

  if (user && token) {
    const greeting = document.createElement("span");
    greeting.className = "navbar-auth-text";
    greeting.textContent = `Hi, ${typeof user.name === "string" ? user.name : "Customer"}`;

    const logoutButton = document.createElement("button");
    logoutButton.type = "button";
    logoutButton.id = "logout-button";
    logoutButton.className = "navbar-auth-button";
    logoutButton.textContent = "Logout";
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    });

    authLinks.append(greeting, logoutButton);
  } else {
    const login = document.createElement("a");
    login.href = "/login";
    login.className = "navbar-auth-link";
    login.textContent = "Login";

    const register = document.createElement("a");
    register.href = "/register";
    register.className = "navbar-auth-link";
    register.textContent = "Register";

    authLinks.append(login, register);
  }
});
