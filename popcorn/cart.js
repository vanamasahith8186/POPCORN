const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cart-items");
let total = 0;

cartItems.forEach(({ item, price }, index) => {
  const div = document.createElement("div");
  div.innerText = `${item} - ₹${price}`;
  total += price;
  container.appendChild(div);
});

document.getElementById("total-price").innerText = `Total: ₹${total}`;