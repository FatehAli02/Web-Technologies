let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = [];

async function loadCart() {
  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    products = await response.json();

    displayCart();
  } catch (error) {
    console.error("Error:", error);
  }
}

function displayCart() {
  const cartContainer = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartContainer.innerHTML = `
          <div class="text-center py-5">
            <h4>Your cart is empty</h4>
            <a href="index.html" class="btn btn-dark mt-3">
              Continue Shopping
            </a>
          </div>
        `;
  } else {
    cartContainer.innerHTML = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);

        if (!product) return "";

        return `
            <div class="row align-items-center border-bottom py-3">

              <div class="col-4 col-md-2">
                <img
                  src="${product.image}"
                  alt="${product.name}"
                  class="img-fluid"
                >
              </div>

              <div class="col-8 col-md-4">
                <h6>${product.name}</h6>
                <p class="mb-0">
                  PKR ${product.price.toLocaleString()}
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
    const product = products.find((p) => p.id === item.id);

    return product ? sum + product.price * item.quantity : sum;
  }, 0);

  document.getElementById("cart-total").textContent =
    `PKR ${total.toLocaleString()}`;
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
}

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

loadCart();
