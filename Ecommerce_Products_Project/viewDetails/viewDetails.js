document.addEventListener("DOMContentLoaded", () => {

  let productDetails = document.getElementById("productDetails");
  let allProducts = JSON.parse(localStorage.getItem("products"));
  let productId = localStorage.getItem("selectedProductId");

  if (!allProducts || !productId) {
    productDetails.innerHTML = "<h2>No product data found</h2>";
    return;
  }

  let product = allProducts.find(p => p.id == productId);

  if (!product) {
    productDetails.innerHTML = "<h2>Product not available</h2>";
    return;
  }

  let reviews = product.reviews || [];

  let reviewHTML = "";

  if (reviews.length === 0) {
    reviewHTML = "<p>No reviews yet</p>";
  } else {
    reviews.forEach(r => {
      reviewHTML += `
        <div class="comment">
          <p>${r.comment}</p>
          <small>
           Rating: ${
           "♥️".repeat(Math.floor(r.rating)) +
           "🖤".repeat(5 - Math.floor(r.rating))
                   }
          </small>
          <p>By: ${r.reviewerName} on ${r.date}</p>
        </div>
      `;
    });
  }

  productDetails.innerHTML = `
    <section class="product-container">

      <div class="product-image">
        <img src="${product.images[0]}" alt="${product.title}">
      </div>

      <div class="product-info">
        <h1>${product.title}</h1>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Description:</strong> ${product.description}</p>
        <h2>Price: ₹ ${Math.round(product.price - (product.price * product.discountPercentage / 100))*90}</h2>

        <button class="add-cart" id="addToCartBtn">Add to Cart</button>
        <button class="back-home" onclick="location.href='../home/home.html'">
          Back to Home
        </button>
      </div>

    </section>

    <!-- REVIEWS SECTION -->
    <section class="comment-section">
      <h2>Customer Reviews</h2>
      ${reviewHTML}
    </section>
  `;
  document.getElementById("addToCartBtn").addEventListener("click", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: Math.round(product.price - (product.price * product.discountPercentage / 100))*90,
        brand: product.brand,
        category: product.category,
        description: product.description,
        images: product.images,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart 🛒 successfully!");
  });

});
