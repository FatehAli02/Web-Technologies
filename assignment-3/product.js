const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

let selectedProduct = null;
let quantity = 1;

async function loadProduct() {
  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    const products = await response.json();

    selectedProduct = products.find((product) => product.id === productId);

    if (!selectedProduct) {
      document.querySelector(".container.py-5").innerHTML =
        "<h3 class='text-center'>Product not found.</h3>";
      return;
    }

    displayProduct();
  } catch (error) {
    console.error("Product loading error:", error);
  }
}

function displayProduct() {
  document.getElementById("product-image").src = selectedProduct.image;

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

function updateProductCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (!cartCount) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartCount.textContent = totalItems;
}

loadProduct();
updateProductCartCount();
