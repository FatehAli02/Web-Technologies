(() => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let products = [];

  // Load products from MongoDB API
  async function loadCart() {
    try {
      const response = await fetch("/api/products");

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();
      products = data.products;

      // Always get the latest cart from localStorage
      cart = JSON.parse(localStorage.getItem("cart")) || [];

      displayCart();
    } catch (error) {
      console.error("Cart loading error:", error);

      document.getElementById("cart-items").innerHTML =
        "<p class='text-danger'>Unable to load your cart. Please refresh the page.</p>";
    }
  }

  function getImagePath(imagePath) {
    return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  }

  function displayCart() {
    const cartContainer = document.getElementById("cart-items");

    // Empty cart
    if (cart.length === 0) {
      cartContainer.innerHTML = `
                <div class="text-center py-5">
                    <h4>Your cart is empty</h4>
                    <a href="/" class="btn btn-dark mt-3">
                        Continue Shopping
                    </a>
                </div>
            `;
    } else {
      cartContainer.innerHTML = cart
        .map((item) => {
          const product = products.find((p) => p.id === Number(item.id));

          if (!product) return "";

          return `
                    <div class="row align-items-center border-bottom py-3">

                        <div class="col-4 col-md-2">
                            <img
                                src="${getImagePath(product.image)}"
                                alt="${product.name}"
                                class="img-fluid"
                            >
                        </div>

                        <div class="col-8 col-md-4">
                            <h6>${product.name}</h6>
                            <p class="mb-0">
                                PKR ${Number(product.price).toLocaleString()}
                            </p>
                        </div>

                        <div class="col-6 col-md-3 mt-3 mt-md-0">

                            <button
                                class="btn btn-outline-dark btn-sm"
                                data-action="decrease"
                                data-id="${product.id}"
                            >−</button>

                            <span class="mx-2">${item.quantity}</span>

                            <button
                                class="btn btn-outline-dark btn-sm"
                                data-action="increase"
                                data-id="${product.id}"
                            >+</button>

                        </div>

                        <div class="col-6 col-md-3 text-end mt-3 mt-md-0">

                            <strong>
                                PKR ${(product.price * item.quantity).toLocaleString()}
                            </strong>

                            <button
                                class="btn btn-sm btn-danger d-block ms-auto mt-2"
                                data-action="remove"
                                data-id="${product.id}"
                            >
                                Remove
                            </button>

                        </div>

                    </div>
                `;
        })
        .join("");
    }

    calculateTotal();
    updateCartCount();
  }

  function calculateTotal() {
    const total = cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === Number(item.id));

      return product ? sum + product.price * item.quantity : sum;
    }, 0);

    document.getElementById("cart-total").textContent =
      `PKR ${total.toLocaleString()}`;
  }

  function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    if (!countElement) return;

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    countElement.textContent = count;
  }

  // Increase, decrease and remove cart items
  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find((p) => p.id === productId);

    if (action === "increase" && item) {
      item.quantity++;
    }

    if (action === "decrease" && item) {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter((p) => p.id !== productId);
      }
    }

    if (action === "remove") {
      cart = cart.filter((p) => p.id !== productId);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
  });

  // Refresh cart after browser Back/Forward navigation
  window.addEventListener("pageshow", () => {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    loadCart();
  });

  // Load cart when page opens
  loadCart();
})();
