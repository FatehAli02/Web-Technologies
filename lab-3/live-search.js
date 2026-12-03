const products = [
  "Laptop",
  "Smartphone",
  "Headphones",
  "Keyboard",
  "Mouse",
  "Monitor",
  "Smartwatch",
  "Tablet",
  "Speaker",
  "Webcam",
];

const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

function displayProducts(productArray) {
  productList.innerHTML = "";

  productArray.forEach(function (product) {
    const li = document.createElement("li");

    li.textContent = product;

    productList.appendChild(li);
  });
}

displayProducts(products);

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  const filteredProducts = products.filter(function (product) {
    return product.toLowerCase().includes(searchValue);
  });

  displayProducts(filteredProducts);
});
