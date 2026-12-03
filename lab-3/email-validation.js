const emailInput = document.getElementById("emailInput");
const message = document.getElementById("message");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener("input", function () {
  const email = emailInput.value;

  if (email === "") {
    message.textContent = "";
    return;
  }

  if (emailPattern.test(email)) {
    message.textContent = "Valid email address!";
    message.style.color = "green";
  } else {
    message.textContent = "Invalid email address!";
    message.style.color = "red";
  }
});
