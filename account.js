const accountKey = "amazon-demo-account";
let account = JSON.parse(localStorage.getItem(accountKey) || "null");

if (!account) {
  window.location.href = "index.html";
} else {
  document.querySelector("#account-heading").textContent = `Welcome, ${account.name}`;
  document.querySelector("#profile-name").value = account.name;
  document.querySelector("#profile-email").value = account.email;

  const orders = JSON.parse(localStorage.getItem("amazon-demo-orders") || "[]");
  if (orders.length) {
    document.querySelector("#order-history").innerHTML = orders.map((order) => `
      <div class="order-history-item">
        <strong>#${order.number}</strong>
        <span>${order.date}</span>
        <span>${order.items} item${order.items === 1 ? "" : "s"}</span>
        <strong>$${order.total.toFixed(2)}</strong>
      </div>
    `).join("");
  }

  document.querySelector("#profile-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    account = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim()
    };
    localStorage.setItem(accountKey, JSON.stringify(account));
    document.querySelector("#account-heading").textContent = `Welcome, ${account.name}`;
    document.querySelector("#profile-status").textContent = "Profile updated.";
  });

  document.querySelector("#signout-button").addEventListener("click", () => {
    localStorage.removeItem(accountKey);
    window.location.href = "index.html";
  });
}
