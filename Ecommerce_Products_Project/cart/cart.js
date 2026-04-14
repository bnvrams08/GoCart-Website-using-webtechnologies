let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

let cartContainer = document.getElementById("cartContainer");
let totalPriceEl = document.getElementById("totalPrice");

function displayCart() {
  cartContainer.innerHTML = "";

  if (cartItems.length === 0) {
    cartContainer.innerHTML = "<h2>Your cart is empty 🛒</h2>";
    totalPriceEl.innerText = "Total: ₹ 0";
    return;
  }

  cartItems.forEach(item => {
    cartContainer.innerHTML += `
      <div class="cart-card">
        <img src="${item.images[0]}" alt="${item.title}">

        <div class="cart-details">
          <h3>${item.title}</h3>
          <p>Price: ₹ ${item.price}</p>
          <p><strong>Brand:</strong> ${item.brand}</p>
          <p><strong>Category:</strong> ${item.category}</p>
          <p><strong>Description:</strong> ${item.description}</p>

          <div class="qty-box">
            <button onclick="decreaseQty(${item.id})">−</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQty(${item.id})">+</button>
          </div>
        </div>

        <button class="remove-btn" onclick="removeItem(${item.id})">
          Remove
        </button>
      </div>
    `;
  });

  updateTotal();
}

function increaseQty(id) {
  let item = cartItems.find(p => p.id === id);
  item.quantity++;
  updateCart();
}

function decreaseQty(id) {
  let item = cartItems.find(p => p.id === id);
  if (item.quantity > 1) {
    item.quantity--;
    updateCart();
  }
}

function removeItem(id) {
  cartItems = cartItems.filter(item => item.id !== id);
  updateCart();
}

function updateTotal() {
  let total = 0;
  cartItems.forEach(item => {
    total += item.price * item.quantity;
  });

  totalPriceEl.innerText = `Total Price: ₹ ${total}`;
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cartItems));
  displayCart();
}

displayCart();

/* SLIDE TO PAY LOGIC */
if(cartItems.length === 0){
  document.getElementById("slideToPay").style.display = "none";
}
let slideBtn = document.getElementById("slideBtn");
let slideContainer = document.querySelector(".slide-container");

let isDragging = false;
let startX = 0;

slideBtn.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  let moveX = e.clientX - startX;
  let max = slideContainer.offsetWidth - slideBtn.offsetWidth;

  if (moveX < 0) moveX = 0;
  if (moveX > max) moveX = max;

  slideBtn.style.left = moveX + "px";

  if (moveX >= max) {
    isDragging = false;
    window.location.href = "payment-success.html";
  }
});

document.addEventListener("mouseup", () => {
  if (!isDragging) return;
  isDragging = false;
  slideBtn.style.left = "0px";
});
