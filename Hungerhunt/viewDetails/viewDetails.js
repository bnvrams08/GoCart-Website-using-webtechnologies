document.addEventListener("DOMContentLoaded",()=>{

let container=document.getElementById("productDetails");
let products=JSON.parse(localStorage.getItem("products"));
let id=localStorage.getItem("selectedProductId");

let product=products.find(p=>p.id==id);

let price=Math.round(product.caloriesPerServing*0.8);

container.innerHTML=`
<div class="product-container">
<div class="product-image">
<img src="${product.image}">
</div>

<div>
<h1>${product.name}</h1>
<p>Meal:${product.cuisine}</p>
<p>Serves:${product.servings}</p>
<h2>₹ ${price}</h2>
<button class="add-cart" id="addBtn">Add to Cart</button>
<button class="back-home"
onclick="location.href='../Home/home.html'">Back</button>
</div>
</div>
`;

document.getElementById("addBtn").onclick=()=>{
let cart=JSON.parse(localStorage.getItem("cart"))||[];
let existing=cart.find(i=>i.id===product.id);

if(existing){existing.quantity++;}
else{
cart.push({
id:product.id,
title:product.name,
price:price,
images:[product.image],
quantity:1
});
}

localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to cart successfully!");
};

});
