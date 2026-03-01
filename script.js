let selectedSize = "";

function selectSize(size){
selectedSize = size;
document.querySelectorAll(".size-btn").forEach(btn=>btn.classList.remove("active"));
event.target.classList.add("active");
}

function addToCart(name, price){
if(selectedSize===""){
alert("Please select size");
return;
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price,
size:selectedSize,
qty:1
});

localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to Cart");
}

function loadCart(){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-items");
let total = 0;
container.innerHTML="";

cart.forEach((item,index)=>{
total += item.price * item.qty;

container.innerHTML += `
<div class="cart-item">
<div>
<h4>${item.name}</h4>
<p>Size: ${item.size}</p>
<p>₹${item.price}</p>
</div>
<div>
<input type="number" value="${item.qty}" min="1" onchange="updateQty(${index},this.value)">
<button onclick="removeItem(${index})">Remove</button>
</div>
</div>
`;
});

document.getElementById("total").innerText = "Total: ₹"+total;
}

function updateQty(index,qty){
let cart = JSON.parse(localStorage.getItem("cart"));
cart[index].qty = parseInt(qty);
localStorage.setItem("cart",JSON.stringify(cart));
loadCart();
}

function removeItem(index){
let cart = JSON.parse(localStorage.getItem("cart"));
cart.splice(index,1);
localStorage.setItem("cart",JSON.stringify(cart));
loadCart();
}
