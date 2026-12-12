const checkoutForm = document.getElementById("checkout-form");

function validateCheckout(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^03[0-9]{9}$/;

  let isValid = true;

  document.querySelectorAll("small.text-danger").forEach((error) => {
    error.textContent = "";
  });

  document.getElementById("success-message").classList.add("d-none");

  if (name.length < 3) {
    document.getElementById("name-error").textContent =
      "Please enter a valid name (at least 3 characters).";

    isValid = false;
  }

  if (!emailPattern.test(email)) {
    document.getElementById("email-error").textContent =
      "Please enter a valid email address.";

    isValid = false;
  }

  if (!phonePattern.test(phone)) {
    document.getElementById("phone-error").textContent =
      "Enter a valid Pakistani mobile number (03XXXXXXXXX).";

    isValid = false;
  }

  if (address.length < 10) {
    document.getElementById("address-error").textContent =
      "Please enter a complete address.";

    isValid = false;
  }

  if (isValid) {
    document.getElementById("success-message").classList.remove("d-none");

    checkoutForm.reset();

    localStorage.removeItem("cart");
  }
}

checkoutForm.addEventListener("submit", validateCheckout);
