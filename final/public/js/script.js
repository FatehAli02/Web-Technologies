// Cart functionality
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    cartCount.textContent = totalItems;
  }
}

function addToCart(productId) {
  cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((item) => item.id === Number(productId));

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: Number(productId),
      quantity: 1,
    });
  }

  saveCart();
  updateCartCount();

  alert("Product added to cart!");
}

document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-add-to-cart]");

  if (button) {
    addToCart(button.dataset.addToCart);
  }
});

// Navbar scroll effect
const navbar = document.querySelector(".custom-navbar");

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 0);
  }
}

if (navbar) {
  window.addEventListener("scroll", updateNavbar);
  updateNavbar();
}

// Update cart count
updateCartCount();

window.addEventListener("pageshow", function () {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
});

