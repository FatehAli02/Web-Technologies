// Load products from MongoDB through the REST API
async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    displayProducts(data.products);
  } catch (error) {
    console.error("Error loading products:", error);

    document.getElementById("new-in-products").innerHTML =
      "<p class='text-danger'>Unable to load products. Please try again.</p>";
  }
}

// Convert the database image path into a public URL
function getImagePath(imagePath) {
  if (!imagePath) return "";

  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
}

// Display products in their respective categories
function displayProducts(products) {
  const categoryContainers = {
    "New In": document.getElementById("new-in-products"),
    Tops: document.getElementById("tops-products"),
    Bottoms: document.getElementById("bottoms-products"),
    Suits: document.getElementById("suits-products"),
  };

  // Clear existing cards
  Object.values(categoryContainers).forEach((container) => {
    if (container) container.innerHTML = "";
  });

  products.forEach((product) => {
    const container = categoryContainers[product.category];

    if (!container) return;

    const imagePath = getImagePath(product.image);

    const productCard = `
            <div class="col-12 col-md-6 col-lg-3">
                <div class="card h-100 border-0">

                    <a href="/product?id=${product.id}">
                        <img
                            src="${imagePath}"
                            class="card-img-top"
                            alt="${product.name}"
                        />
                    </a>

                    <div class="card-body d-flex flex-column text-center">

                        <p class="card-title">
                            <a href="/product?id=${product.id}">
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

// Load products
loadProducts();
