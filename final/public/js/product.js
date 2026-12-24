const addToCartButton = document.getElementById("product-add-to-cart");
const selectedProductId = Number(addToCartButton.dataset.productId);
let quantity = 1;

// Quantity controls
document.getElementById("increase-quantity").addEventListener("click", () => {
  quantity++;
  updateQuantity();
});

document.getElementById("decrease-quantity").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    updateQuantity();
  }
});

function updateQuantity() {
  document.getElementById("product-quantity").value = quantity;
}

// Add product to cart
document.getElementById("product-add-to-cart").addEventListener("click", () => {
  if (!Number.isInteger(selectedProductId) || selectedProductId <= 0) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === selectedProductId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: selectedProductId,
      quantity: quantity,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateProductCartCount();

  alert("Product added to cart!");
});

// Update cart badge
function updateProductCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (!cartCount) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartCount.textContent = totalItems;
}

// Initialize
updateProductCartCount();
