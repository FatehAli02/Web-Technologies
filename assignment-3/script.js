async function loadProducts() {
  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Could not load products.json");
    }

    const products = await response.json();

    displayProducts(products);
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

function displayProducts(products) {
  const categoryContainers = {
    "New In": document.getElementById("new-in-products"),
    Tops: document.getElementById("tops-products"),
    Bottoms: document.getElementById("bottoms-products"),
    Suits: document.getElementById("suits-products"),
  };

  products.forEach((product) => {
    const container = categoryContainers[product.category];

    if (!container) return;

    const productCard = `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card h-100 border-0">

          <a href="product.html?id=${product.id}">
            <img
              src="${product.image}"
              class="card-img-top"
              alt="${product.name}"
            />
          </a>

          <div class="card-body d-flex flex-column text-center">

            <p class="card-title">
              <a href="product.html?id=${product.id}">
                ${product.name}
              </a>
            </p>

            <p class="card-text mb-3">
              PKR ${Number(product.price).toLocaleString()}
            </p>

            <button
              type="button"
              class="btn btn-outline-dark rounded-0 w-100 mt-auto"
              data-add-to-cart="${product.id}"
            >
              Add to cart
            </button>

          </div>
        </div>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", productCard);
  });
}

loadProducts();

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
  // Always get the latest cart before modifying it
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
    const productId = button.dataset.addToCart;
    addToCart(productId);
  }
});

updateCartCount();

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

window.addEventListener("pageshow", function () {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  updateCartCount();
});
