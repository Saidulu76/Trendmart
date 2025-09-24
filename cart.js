const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

function loadCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  let cart = loadCart();
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    let li = document.createElement("li");
    li.innerHTML = `${item.name} (x${item.quantity}) - $${item.price * item.quantity}
      <button class="remove-btn" data-index="${index}">Remove</button>`;
    cartItemsList.appendChild(li);
  });

  cartTotal.textContent = "Total: $" + total;

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      let cart = loadCart();
      cart.splice(btn.getAttribute("data-index"), 1);
      saveCart(cart);
      renderCart();
    });
  });
}

checkoutBtn.addEventListener("click", () => {
  let cart = loadCart();
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase! " + cartTotal.textContent);
    saveCart([]);
    renderCart();
  }
});

renderCart();
