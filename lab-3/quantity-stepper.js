let quantity = 1;

const quantityDisplay = document.getElementById("quantity");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("decrease");

increaseButton.addEventListener("click", function () {
  quantity++;
  quantityDisplay.textContent = quantity;
});

decreaseButton.addEventListener("click", function () {
  if (quantity > 1) {
    quantity--;
    quantityDisplay.textContent = quantity;
  }
});
