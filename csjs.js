function showPage(pageId, el) {
  // Hide all main sections
  document.querySelectorAll("main").forEach(p => p.classList.add("hidden"));

  // Show selected page
  document.getElementById(pageId).classList.remove("hidden");

  // Update active nav link
  document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
  if (el) el.classList.add("active");

  // Load cart or payment info dynamically
  if (pageId === "cart") loadCart();
  if (pageId === "payment") loadPayment();
}

function addToCart(title, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if book already exists in cart
  let existing = cart.find(item => item.title === title);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ title, price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${title} added to cart!`);
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");
  let totalDiv = document.getElementById("cart-total");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    totalDiv.innerHTML = "";
    return;
  }

  let table = `<table>
    <tr>
      <th>Book</th>
      <th>Price</th>
      <th>Qty</th>
      <th>Amount</th>
      <th>Action</th>
    </tr>`;

  let total = 0;
  cart.forEach((item, i) => {
    let amount = item.price * item.quantity;
    total += amount;
    table += `
      <tr>
        <td>${item.title}</td>
        <td>₹${item.price}</td>
        <td>${item.quantity}</td>
        <td>₹${amount}</td>
        <td><button onclick="removeFromCart(${i})">Remove</button></td>
      </tr>`;
  });

  table += `<tr>
    <td colspan="3"><b>Total</b></td>
    <td colspan="2"><b>₹${total}</b></td>
  </tr></table>`;

  container.innerHTML = table;
  totalDiv.innerHTML = "";
  localStorage.setItem("cartTotal", total);
}

function removeFromCart(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function loadPayment() {
  let total = localStorage.getItem("cartTotal") || 0;
  document.getElementById("payment-total").innerHTML = `<h3>Total Amount: ₹${total}</h3>`;
}

function completePayment(e) {
  e.preventDefault();
  alert("✅ Payment Successful! Thank you for shopping with BookVerse.");
  localStorage.clear();
  showPage("home");
}
