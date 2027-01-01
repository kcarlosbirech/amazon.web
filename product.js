const products = [
  { id: 1, name: "Echo Dot smart speaker with Alexa", category: "electronics", price: 49.99, rating: "4.7", reviews: "128,420", image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=90", description: "A compact smart speaker that brings Alexa and rich sound to any room. Control compatible smart home devices, play music, set timers, and get answers with simple voice commands." },
  { id: 2, name: "Wireless noise-canceling headphones", category: "electronics", price: 89.99, rating: "4.6", reviews: "24,810", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=90", description: "Enjoy immersive sound with active noise cancellation, comfortable over-ear cushions, and up to 30 hours of listening time." },
  { id: 3, name: "Soft woven throw blanket", category: "home", price: 29.99, rating: "4.8", reviews: "8,631", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=90", description: "A cozy, softly woven throw designed for couches, beds, and quiet evenings. Lightweight enough for everyday use and easy to care for." },
  { id: 4, name: "Minimal everyday backpack", category: "fashion", price: 39.99, rating: "4.5", reviews: "6,244", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=90", description: "A streamlined backpack for work, study, and travel with padded straps, organized interior pockets, and durable woven fabric." },
  { id: 5, name: "The Creative Act: A Way of Being", category: "books", price: 18.99, rating: "4.7", reviews: "3,905", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=90", description: "A thoughtful exploration of creativity, awareness, and the practices that help us approach work and life with greater intention." },
  { id: 6, name: "Smart fitness watch", category: "electronics", price: 119.99, rating: "4.4", reviews: "11,732", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=90", description: "Track activity, sleep, workouts, and daily wellness goals with a clear display and long-lasting battery." },
  { id: 7, name: "Ceramic coffee mug set", category: "home", price: 24.99, rating: "4.6", reviews: "4,118", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=90", description: "A set of durable ceramic mugs with a comfortable handle and clean, modern shape for coffee, tea, and everyday favorites." },
  { id: 8, name: "Classic cotton sneakers", category: "fashion", price: 54.99, rating: "4.3", reviews: "7,812", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=90", description: "Versatile low-profile sneakers with a breathable upper, cushioned footbed, and timeless everyday styling." },
  { id: 9, name: "Atomic Habits paperback", category: "books", price: 14.99, rating: "4.9", reviews: "52,190", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=90", description: "A practical guide to building good habits, breaking bad ones, and getting small improvements to compound over time." },
  { id: 10, name: "Portable Bluetooth speaker", category: "electronics", price: 34.99, rating: "4.5", reviews: "9,347", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=90", description: "A compact wireless speaker with balanced audio, simple controls, and enough battery life for home or travel." }
];

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));
const product = products.find((item) => item.id === productId);
const detail = document.querySelector("#product-detail");
let quantity = 1;

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("amazon-demo-cart") || "[]");
  document.querySelector("#detail-cart-count").textContent =
    cart.reduce((total, item) => total + item.quantity, 0);
}

if (!product) {
  detail.innerHTML = '<div class="detail-not-found"><h1>Product not found</h1><a href="index.html">Return to the storefront</a></div>';
} else {
  document.title = `${product.name} | Amazon`;
  detail.innerHTML = `
    <div class="detail-image" style="background-image:url('${product.image}')"></div>
    <div class="detail-summary">
      <p class="detail-category">${product.category}</p>
      <h1>${product.name}</h1>
      <div class="detail-rating">★ ${product.rating} <span>${product.reviews} ratings</span></div>
      <hr>
      <div class="detail-price"><sup>$</sup>${product.price.toFixed(2)}</div>
      <p class="detail-description">${product.description}</p>
      <ul class="detail-benefits"><li>Free delivery on eligible orders</li><li>30-day easy returns</li><li>Secure checkout</li></ul>
    </div>
    <aside class="buy-box">
      <div class="detail-price"><sup>$</sup>${product.price.toFixed(2)}</div>
      <p class="in-stock">In Stock</p>
      <label>Quantity
        <select id="quantity-select">
          ${[1, 2, 3, 4, 5].map((value) => `<option value="${value}">${value}</option>`).join("")}
        </select>
      </label>
      <button id="detail-add-cart" type="button">Add to Cart</button>
      <p class="secure-note">🔒 Secure transaction</p>
    </aside>
  `;

  document.querySelector("#quantity-select").addEventListener("change", (event) => {
    quantity = Number(event.target.value);
  });

  document.querySelector("#detail-add-cart").addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("amazon-demo-cart") || "[]");
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    localStorage.setItem("amazon-demo-cart", JSON.stringify(cart));
    updateCartCount();
    const button = document.querySelector("#detail-add-cart");
    button.textContent = "Added to Cart";
    setTimeout(() => { button.textContent = "Add to Cart"; }, 1400);
  });
}

updateCartCount();
