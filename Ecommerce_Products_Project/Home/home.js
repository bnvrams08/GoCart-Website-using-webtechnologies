let products = [];

// FETCH PRODUCTS
function fetchData() {
  fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {
      products = data.products;
      localStorage.setItem("products", JSON.stringify(products));
      displayProducts(products);
    })
    .catch(err => console.error(err));
}

// DISPLAY PRODUCTS
function displayProducts(list) {
  let html = "";

  list.forEach(product => {
    let discountedPrice = Math.round(
      product.price - (product.price * product.discountPercentage) / 100
    );

    html += `
      <div class="card">
        <img src="${product.thumbnail}" alt="${product.title}">
        <div class="card-body">
          <h3>${product.title}</h3>

          <div class="info-row">
            <div class="left">
              <p>Rating: ${product.rating} ⭐</p>
              <p class="stock">In Stock: ${product.stock}</p>
            </div>

            <div class="right">
              <div class="price-row">
                <span class="original">₹ ${product.price * 90}</span>
                <span class="price">₹ ${discountedPrice * 90}</span>
              </div>

              <button class="details-btn" onclick="viewDetails(${product.id})">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("productContainer").innerHTML = html;
}

// DETAILS
function viewDetails(id) {
  localStorage.setItem("selectedProductId", id);
  window.location.href = "../viewDetails/viewDetails.html";
}

// SEARCH
document.getElementById("search_box").addEventListener("input", e => {
  let val = e.target.value.toLowerCase();

  let filtered = products.filter(p =>
    p.title.toLowerCase().includes(val) ||
    p.category.toLowerCase().includes(val)
  );

  displayProducts(filtered);
});

fetchData();
