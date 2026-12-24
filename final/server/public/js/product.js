const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

let selectedProduct = null;
let quantity = 1;

// Load one product from MongoDB API
async function loadProduct() {
  try {
    if (!Number.isInteger(productId) || productId <= 0) {
      throw new Error("Invalid product ID");
    }

    const response = await fetch(`/api/products/${productId}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to load product");
    }

    selectedProduct = data.product;

    displayProduct();
  } catch (error) {
    console.error("Product loading error:", error);

    document.getElementById("product-name").textContent = "Product not found";

    document.getElementById("product-description").textContent = error.message;
  }
}

// Display product information
function displayProduct() {
  const imagePath = selectedProduct.image.startsWith("/")
    ? selectedProduct.image
    : `/${selectedProduct.image}`;

  document.getElementById("product-image").src = imagePath;

  document.getElementById("product-image").alt = selectedProduct.name;

  document.getElementById("product-name").textContent = selectedProduct.name;

  document.getElementById("breadcrumb-name").textContent = selectedProduct.name;

  document.getElementById("product-price").textContent =
    `PKR ${Number(selectedProduct.price).toLocaleString()}`;

  document.getElementById("product-category").textContent =
    selectedProduct.category;

  document.getElementById("product-description").textContent =
    `${selectedProduct.name} from the ${selectedProduct.category} collection.`;

  document.title = `${selectedProduct.name} - Engine`;
}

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
  if (!selectedProduct) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === selectedProduct.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: selectedProduct.id,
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
loadProduct();
updateProductCartCount();
