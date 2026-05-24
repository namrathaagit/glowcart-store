const products = [

  {
    name: "Glow Serum",
    category: "skincare",
    price: "$28",

    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
  },

  {
    name: "Cozy Hoodie",
    category: "fashion",
    price: "$45",

    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },

  {
    name: "Aesthetic Candle",
    category: "decor",
    price: "$18",

    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59"
  },

  {
    name: "Pink Water Bottle",
    category: "decor",
    price: "$20",

    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8"
  },

  {
    name: "Cute Journal",
    category: "decor",
    price: "$15",

    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db"
  },

  {
    name: "Lip Gloss",
    category: "skincare",
    price: "$12",

    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
  }

];

const productContainer =
  document.getElementById("productContainer");

const searchInput =
  document.getElementById("searchInput");

const categoryFilter =
  document.getElementById("categoryFilter");

const cartList =
  document.getElementById("cartList");

const wishlistList =
  document.getElementById("wishlistList");

const ordersList =
  document.getElementById("ordersList");

const cartCount =
  document.getElementById("cartCount");

let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
  JSON.parse(localStorage.getItem("wishlist")) || [];

let orders =
  JSON.parse(localStorage.getItem("orders")) || [];

function saveData() {

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  localStorage.setItem(
    "orders",
    JSON.stringify(orders)
  );

}

function updateCartCount() {

  cartCount.textContent = cart.length;

}

function renderExtraSections() {

  cartList.innerHTML = "";

  wishlistList.innerHTML = "";

  ordersList.innerHTML = "";

  cart.forEach(item => {

    const li =
      document.createElement("li");

    li.innerHTML = `
      ${item.name} - ${item.price}

      <button onclick="buyNow('${item.name}')">
        Buy
      </button>
    `;

    cartList.appendChild(li);

  });

  wishlist.forEach(item => {

    const li =
      document.createElement("li");

    li.textContent =
      `${item.name} - ${item.price}`;

    wishlistList.appendChild(li);

  });

  orders.forEach(item => {

    const li =
      document.createElement("li");

    li.textContent =
      `${item.name} - ${item.price}`;

    ordersList.appendChild(li);

  });

  updateCartCount();

}

function buyNow(productName) {

  const item =
    cart.find(p => p.name === productName);

  if (item) {

    orders.push(item);

    cart =
      cart.filter(p => p.name !== productName);

    saveData();

    renderExtraSections();

    alert("🎉 Thank you for your purchase!");

  }

}

window.buyNow = buyNow;

function displayProducts(items) {

  productContainer.innerHTML = "";

  items.forEach(product => {

    const card =
      document.createElement("div");

    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <h3>${product.name}</h3>

      <p>${product.price}</p>

      <div class="rating">
        ⭐⭐⭐⭐⭐
      </div>

      <button class="cart-btn">
        Add to Cart
      </button>

      <button class="wishlist-btn">
        ❤️ Wishlist
      </button>
    `;

    const cartBtn =
      card.querySelector(".cart-btn");

    const wishlistBtn =
      card.querySelector(".wishlist-btn");

    cartBtn.addEventListener("click", () => {

      cart.push(product);

      saveData();

      renderExtraSections();

      alert(
        "✨ Thank you for adding this item to your cart!"
      );

    });

    wishlistBtn.addEventListener("click", () => {

      wishlist.push(product);

      saveData();

      renderExtraSections();

      alert(
        "💖 Item added to your wishlist!"
      );

    });

    productContainer.appendChild(card);

  });

}

function filterProducts() {

  const searchText =
    searchInput.value.toLowerCase();

  const selectedCategory =
    categoryFilter.value;

  const filtered = products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "all"
      ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  displayProducts(filtered);

}

searchInput.addEventListener(
  "input",
  filterProducts
);

categoryFilter.addEventListener(
  "change",
  filterProducts
);

displayProducts(products);

renderExtraSections();