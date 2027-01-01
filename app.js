const products = [
  {
    id: 1,
    name: "Echo Dot smart speaker with Alexa",
    category: "electronics",
    price: 49.99,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 2,
    name: "Wireless noise-canceling headphones",
    category: "electronics",
    price: 89.99,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 3,
    name: "Soft woven throw blanket",
    category: "home",
    price: 29.99,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 4,
    name: "Minimal everyday backpack",
    category: "fashion",
    price: 39.99,
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 5,
    name: "The Creative Act: A Way of Being",
    category: "books",
    price: 18.99,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 6,
    name: "Smart fitness watch",
    category: "electronics",
    price: 119.99,
    rating: "4.4",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 7,
    name: "Ceramic coffee mug set",
    category: "home",
    price: 24.99,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 8,
    name: "Classic cotton sneakers",
    category: "fashion",
    price: 54.99,
    rating: "4.3",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 9,
    name: "Atomic Habits paperback",
    category: "books",
    price: 14.99,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 10,
    name: "Portable Bluetooth speaker",
    category: "electronics",
    price: 34.99,
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=85"
  }
];

let activeCategory = "all";
let searchTerm = "";
let priceFilter = "all";
let sortFilter = "featured";
let cart = JSON.parse(localStorage.getItem("amazon-demo-cart") || "[]");

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const productsTitle = document.querySelector("#products-title");
const clearFilter = document.querySelector("#clear-filter");
const cartDrawer = document.querySelector("#cart-drawer");
const menuDrawer = document.querySelector("#menu-drawer");
const overlay = document.querySelector("#overlay");
const accountDialog = document.querySelector("#account-dialog");

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    const matchesPrice = priceFilter === "all" ||
      (priceFilter === "under25" && product.price < 25) ||
      (priceFilter === "25to50" && product.price >= 25 && product.price <= 50) ||
      (priceFilter === "over50" && product.price > 50);
    return matchesCategory && matchesSearch && matchesPrice;
  });

  if (sortFilter === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sortFilter === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sortFilter === "rating") filtered.sort((a, b) => Number(b.rating) - Number(a.rating));

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image" role="img" aria-label="${product.name}" style="background-image:url('${product.image}')"></div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="rating" aria-label="${product.rating} out of 5 stars">★ ${product.rating}</div>
        <div class="price"><sup>$</sup>${product.price.toFixed(2)}</div>
        <button class="add-to-cart" type="button" data-product-id="${product.id}">Add to Cart</button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length > 0;
  productsTitle.textContent = searchTerm
    ? `Results for "${searchTerm}"`
    : activeCategory === "all"
      ? "Popular picks"
      : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1);
  clearFilter.hidden = activeCategory === "all" && searchTerm === "" &&
    priceFilter === "all" && sortFilter === "featured";
}

function renderCart() {
  localStorage.setItem("amazon-demo-cart", JSON.stringify(cart));
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector("#cart-count").textContent = itemCount;
  document.querySelector("#cart-total").textContent = formatPrice(total);

  document.querySelector("#cart-items").innerHTML = cart.length
    ? cart.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="">
        <div><p>${item.name}</p><small>Qty: ${item.quantity}</small></div>
        <button class="remove-item" type="button" data-remove-id="${item.id}">Remove</button>
      </div>
    `).join("")
    : '<p class="empty-cart">Your cart is empty.</p>';
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  renderCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function openMenu() {
  menuDrawer.classList.add("open");
  overlay.classList.add("show");
  menuDrawer.setAttribute("aria-hidden", "false");
}

function closeMenu() {
  menuDrawer.classList.remove("open");
  overlay.classList.remove("show");
  menuDrawer.setAttribute("aria-hidden", "true");
}

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const category = document.querySelector("#search-category").value;
  searchTerm = document.querySelector("#search-input").value.trim().toLowerCase();
  activeCategory = category;
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#search-input").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

document.querySelector("#price-filter").addEventListener("change", (event) => {
  priceFilter = event.target.value;
  renderProducts();
});

document.querySelector("#sort-filter").addEventListener("change", (event) => {
  sortFilter = event.target.value;
  renderProducts();
});

document.querySelector("#product-grid").addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");
  if (button) addToCart(Number(button.dataset.productId));
});

document.querySelector("#cart-items").addEventListener("click", (event) => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart = cart
    .map((item) => item.id === Number(button.dataset.removeId)
      ? { ...item, quantity: item.quantity - 1 }
      : item)
    .filter((item) => item.quantity > 0);
  renderCart();
});

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    activeCategory = link.dataset.category;
    searchTerm = "";
    document.querySelector("#search-input").value = "";
    renderProducts();
  });
});

clearFilter.addEventListener("click", () => {
  activeCategory = "all";
  searchTerm = "";
  priceFilter = "all";
  sortFilter = "featured";
  document.querySelector("#search-input").value = "";
  document.querySelector("#search-category").value = "all";
  document.querySelector("#price-filter").value = "all";
  document.querySelector("#sort-filter").value = "featured";
  renderProducts();
});

document.querySelector("#cart-button").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#menu-button").addEventListener("click", openMenu);
document.querySelector("#close-menu").addEventListener("click", closeMenu);
overlay.addEventListener("click", () => {
  closeCart();
  closeMenu();
});
document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

function openAccountDialog() {
  if (localStorage.getItem("amazon-demo-account")) {
    window.location.href = "account.html";
  } else {
    accountDialog.showModal();
  }
}

document.querySelector("#account-button").addEventListener("click", openAccountDialog);
document.querySelector("#signin-banner").addEventListener("click", openAccountDialog);
document.querySelector(".dialog-close").addEventListener("click", () => accountDialog.close());
document.querySelector("#signin-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const email = formData.get("email");
  localStorage.setItem("amazon-demo-account", JSON.stringify({
    email,
    name: email.split("@")[0]
  }));
  accountDialog.close();
  window.location.href = "account.html";
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }
  window.location.href = "checkout.html";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeMenu();
  }
});

renderProducts();
renderCart();
