const cart = JSON.parse(localStorage.getItem("amazon-demo-cart") || "[]");
const itemsContainer = document.querySelector("#checkout-items");

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderSummary() {
  if (!cart.length) {
    itemsContainer.innerHTML = '<p class="empty-checkout">Your cart is empty.</p>';
    document.querySelector(".place-order").disabled = true;
  } else {
    itemsContainer.innerHTML = cart.map((item) => `
      <div class="checkout-item">
        <img src="${item.image}" alt="">
        <div><strong>${item.name}</strong><span>Qty: ${item.quantity}</span></div>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector("#items-total").textContent = formatPrice(total);
  document.querySelector("#order-total").textContent = formatPrice(total);
}

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cart.length) return;
  const name = new FormData(event.target).get("name");
  const orderNumber = Math.floor(100000 + Math.random() * 900000);
  const orders = JSON.parse(localStorage.getItem("amazon-demo-orders") || "[]");
  orders.unshift({
    number: `AMZ-${orderNumber}`,
    date: new Date().toLocaleDateString(),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    items: cart.length
  });
  localStorage.setItem("amazon-demo-orders", JSON.stringify(orders));
  localStorage.removeItem("amazon-demo-cart");
  document.querySelector("#checkout-content").innerHTML = `
    <div class="order-confirmation">
      <div class="confirmation-icon">✓</div>
      <h1>Thank you, ${escapeHtml(name)}!</h1>
      <p>Your demo order has been placed successfully.</p>
      <p><strong>Order number:</strong> #AMZ-${orderNumber}</p>
      <a href="index.html">Continue shopping</a>
    </div>
  `;
  document.querySelector("#checkout-items").innerHTML = "";
  document.querySelector("#items-total").textContent = "$0.00";
  document.querySelector("#order-total").textContent = "$0.00";
});

renderSummary();
