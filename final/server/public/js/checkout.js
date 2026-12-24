const checkoutForm = document.getElementById("checkout-form");

function clearErrors() {
  document.querySelectorAll("small.text-danger").forEach((error) => {
    error.textContent = "";
  });

  document.getElementById("success-message").classList.add("d-none");
}

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

checkoutForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  clearErrors();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^03[0-9]{9}$/;

  let isValid = true;

  // Frontend validation
  if (name.length < 3) {
    showError(
      "name-error",
      "Please enter a valid name (at least 3 characters).",
    );
    isValid = false;
  }

  if (!emailPattern.test(email)) {
    showError("email-error", "Please enter a valid email address.");
    isValid = false;
  }

  if (!phonePattern.test(phone)) {
    showError(
      "phone-error",
      "Enter a valid Pakistani mobile number (03XXXXXXXXX).",
    );
    isValid = false;
  }

  if (address.length < 10) {
    showError("address-error", "Please enter a complete address.");
    isValid = false;
  }

  if (!isValid) return;

  // Check authentication
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please log in before placing your order.");
    window.location.href = "/login";
    return;
  }

  // Read cart
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty.");
    window.location.href = "/cart";
    return;
  }

  const submitButton = checkoutForm.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  submitButton.textContent = "Placing Order...";

  try {
    const response = await fetch("/api/orders", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        name,
        email,
        phone,
        address,
        items: cart,
      }),
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      alert("Your login session has expired. Please log in again.");
      window.location.href = "/login";
      return;
    }

    if (!response.ok) {
      throw new Error(data.message || "Unable to place order.");
    }

    // Order successfully saved in MongoDB
    localStorage.removeItem("cart");

    document.getElementById("success-message").textContent =
      `${data.message} Your order ID is ${data.order.id}`;

    document.getElementById("success-message").classList.remove("d-none");

    checkoutForm.reset();
  } catch (error) {
    alert(error.message);
    console.error("Order submission error:", error);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Place Order";
  }
});
