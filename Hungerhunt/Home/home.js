let products = [];

function fetchData(){
fetch("https://dummyjson.com/recipes")
.then(res=>res.json())
.then(data=>{
products=data.recipes;
localStorage.setItem("products",JSON.stringify(products));
displayProducts(products);
});
}

function displayProducts(list){
let html="";

list.forEach(product=>{
let price=product.caloriesPerServing;
let discounted=Math.round(price*0.8);

html+=`
<div class="card">
<img src="${product.image}">
<div class="card-body">
<h3>${product.name}</h3>
<p>Rating: ${product.rating} ⭐</p>
<p><s>₹ ${price}</s> <span class="price">₹ ${discounted}</span></p>
<button class="details-btn"
onclick="viewDetails(${product.id})">Details</button>
</div>
</div>`;
});

document.getElementById("productContainer").innerHTML=html;
}

function viewDetails(id){
localStorage.setItem("selectedProductId",id);
window.location.href="../viewDetails/viewDetails.html";
}

document.getElementById("search_input")
.addEventListener("input",e=>{
let val=e.target.value.toLowerCase();
let filtered=products.filter(p=>
p.name.toLowerCase().includes(val)
);
displayProducts(filtered);
});

fetchData();
