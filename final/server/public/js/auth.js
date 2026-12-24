// REGISTER FORM
const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("register-message");
    const button = document.getElementById("register-button");

    button.disabled = true;
    button.textContent = "Creating Account...";

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      message.className = "mt-3 text-center text-success";
      message.textContent = data.message;

      registerForm.reset();

      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (error) {
      message.className = "mt-3 text-center text-danger";
      message.textContent = error.message;
    } finally {
      button.disabled = false;
      button.textContent = "Create Account";
    }
  });
}

// LOGIN FORM
const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("login-message");
    const button = document.getElementById("login-button");

    button.disabled = true;
    button.textContent = "Logging In...";

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save logged-in user information
      localStorage.setItem("user", JSON.stringify(data.user));

      message.className = "mt-3 text-center text-success";
      message.textContent = "Login successful!";

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } catch (error) {
      message.className = "mt-3 text-center text-danger";
      message.textContent = error.message;
    } finally {
      button.disabled = false;
      button.textContent = "Login";
    }
  });
}
