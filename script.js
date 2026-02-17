
/* initial setup */


let cart = JSON.parse(localStorage.getItem("cart")) || [];

const categoryContainer = document.getElementById("category-container");
const productContainer = document.getElementById("product-container");
const loading = document.getElementById("loading");

const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");

const detailsModal = document.getElementById("details-modal");
const detailsContent = document.getElementById("details-content");
const closeDetails = document.getElementById("close-details");


/* CART COUNT */


function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

updateCartCount();

/* CATEGORY LOAD */


async function loadCategories() {
  try {
    const res = await fetch("https://fakestoreapi.com/products/categories");
    const data = await res.json();
    displayCategories(data);
  } catch (error) {
    console.log("Category Error:", error);
  }
}

function displayCategories(categories) {

  categoryContainer.innerHTML = "";

  const allBtn = createCategoryButton("all");
  categoryContainer.appendChild(allBtn);

  categories.forEach(category => {
    const btn = createCategoryButton(category);
    categoryContainer.appendChild(btn);
  });
}

function createCategoryButton(category) {
  const button = document.createElement("button");

  button.innerText = category.toUpperCase();
  button.className =
    "px-4 py-2 bg-gray-200 rounded hover:bg-blue-500 hover:text-white transition";

  button.addEventListener("click", () => {

    setActiveButton(button);

    if (category === "all") {
      loadAllProducts();
    } else {
      loadProductsByCategory(category);
    }
  });

  return button;
}

function setActiveButton(button) {

  const buttons = categoryContainer.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.classList.remove("bg-blue-600", "text-white");
    btn.classList.add("bg-gray-200");
  });

  button.classList.remove("bg-gray-200");
  button.classList.add("bg-blue-600", "text-white");
}


/* PRODUCT LOAD */


async function loadAllProducts() {

  showLoading(true);

  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    displayProducts(data);
  } catch (error) {
    console.log("Product Error:", error);
  }

  showLoading(false);
}

async function loadProductsByCategory(category) {

  showLoading(true);

  try {
    const res = await fetch(
      `https://fakestoreapi.com/products/category/${category}`
    );

    const data = await res.json();
    displayProducts(data);

  } catch (error) {
    console.log("Category Product Error:", error);
  }

  showLoading(false);
}


/* DISPLAY PRODUCTS */


function displayProducts(products) {

  productContainer.innerHTML = "";

  products.forEach(product => {

    const card = document.createElement("div");

    card.className =
      "shadow-lg rounded-lg p-4 flex flex-col bg-white";

    card.innerHTML = `
      <img src="${product.image}"
        class="h-48 object-contain mb-4">

      <h3 class="font-semibold mb-2">
        ${product.title.slice(0, 40)}...
      </h3>

      <p class="text-blue-600 font-bold mb-2">
        $${product.price}
      </p>

      <p class="text-sm text-gray-500 mb-2">
        ${product.category}
      </p>

      <p class="mb-4">
        ⭐ ${product.rating.rate}
      </p>

      <div class="mt-auto flex gap-2">
        <button class="details-btn bg-gray-700 text-white px-3 py-2 rounded w-1/2">
          Details
        </button>

        <button class="add-to-cart bg-blue-600 text-white px-3 py-2 rounded w-1/2">
          Add to Cart
        </button>
      </div>
    `;

    /* Add To Cart */
    card.querySelector(".add-to-cart")
      .addEventListener("click", () => {
        addToCart(product);
      });

    /* Details */
    card.querySelector(".details-btn")
      .addEventListener("click", () => {
        openDetailsModal(product.id);
      });

    productContainer.appendChild(card);
  });
}


/* ADD TO CART */


function addToCart(product) {

  const exists = cart.find(item => item.id === product.id);

  if (exists) {
    alert("Product already in cart!");
    return;
  }

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("Added to cart!");
}


/* CART MODAL */


cartBtn.addEventListener("click", () => {
  cartModal.classList.remove("hidden");
  displayCartItems();
});

closeCart.addEventListener("click", () => {
  cartModal.classList.add("hidden");
});

function displayCartItems() {

  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach(item => {

    total += item.price;

    const div = document.createElement("div");

    div.className =
      "flex justify-between items-center border-b py-2";

    div.innerHTML = `
      <p class="text-sm w-[60%]">
        ${item.title.slice(0, 30)}...
      </p>

      <p>$${item.price}</p>

      <button class="remove-btn text-red-500">
        Remove
      </button>
    `;

    div.querySelector(".remove-btn")
      .addEventListener("click", () => {
        removeFromCart(item.id);
      });

    cartItems.appendChild(div);
  });

  cartTotal.innerText = total.toFixed(2);
}

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  displayCartItems();
}

/* DETAILS MODAL */


async function openDetailsModal(id) {

  detailsModal.classList.remove("hidden");

  detailsContent.innerHTML = `
    <div class="text-center py-10">
      <div class="animate-spin rounded-full h-10 w-10 border-b-4 border-blue-600 mx-auto"></div>
    </div>
  `;

  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await res.json();

  detailsContent.innerHTML = `
    <div class="grid md:grid-cols-2 gap-6">
      <img src="${product.image}"
        class="h-64 object-contain">

      <div>
        <h2 class="text-2xl font-bold mb-4">
          ${product.title}
        </h2>

        <p class="mb-4 text-gray-600">
          ${product.description}
        </p>

        <p class="text-blue-600 font-bold text-xl mb-2">
          $${product.price}
        </p>

        <p class="mb-4">
          ⭐ ${product.rating.rate}
        </p>

        <button id="modal-add-cart"
          class="bg-blue-600 text-white px-4 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  `;

  document.getElementById("modal-add-cart")
    .addEventListener("click", () => {
      addToCart(product);
    });
}

closeDetails.addEventListener("click", () => {
  detailsModal.classList.add("hidden");
});

detailsModal.addEventListener("click", (e) => {
  if (e.target === detailsModal) {
    detailsModal.classList.add("hidden");
  }
});


/* LOADING */


function showLoading(state) {
  if (state) {
    loading.classList.remove("hidden");
  } else {
    loading.classList.add("hidden");
  }
}


/* INITIAL LOAD */


loadCategories();
loadAllProducts();
