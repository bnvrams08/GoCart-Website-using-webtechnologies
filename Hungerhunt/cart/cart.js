let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cartContainer");
let totalEl = document.getElementById("totalPrice");

function displayCart() {
  container.innerHTML = "";
  let total = 0;

  if (cartItems.length === 0) {
    container.innerHTML = "<h2>Your cart is empty 🛒</h2>";
    totalEl.innerText = "Total: ₹ 0";
    return;
  }

  cartItems.forEach(item => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-card">
        <img src="${item.images[0]}">

        <div class="cart-details">
          <h3>${item.title}</h3>
          <p>₹ ${item.price}</p>

          <div class="qty-box">
            <button onclick="dec(${item.id})">-</button>
            <span>${item.quantity}</span>
            <button onclick="inc(${item.id})">+</button>
          </div>
        </div>

        <button class="remove-btn"
        onclick="removeItem(${item.id})">Remove</button>
      </div>`;
  });

  totalEl.innerText = "Total: ₹ " + total;
}

function inc(id) {
  cartItems.find(i => i.id === id).quantity++;
  update();
}

function dec(id) {
  let item = cartItems.find(i => i.id === id);
  if (item.quantity > 1) item.quantity--;
  update();
}

function removeItem(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  update();
}

function update() {
  localStorage.setItem("cart", JSON.stringify(cartItems));
  displayCart();
}

displayCart();


// ✅ SLIDE TO PAY LOGIC (IMPORTANT PART)

let slideBtn = document.getElementById("slideBtn");
let slideContainer = document.querySelector(".slide-container");

let isDragging = false;
let startX = 0;

slideBtn.addEventListener("mousedown", (e) => {
  if (cartItems.length === 0) return;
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

  // ✅ Payment success trigger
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
