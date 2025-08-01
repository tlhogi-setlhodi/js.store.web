let cart = JSON.parse(localStorage.getItem("cart")) || [];
let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
let currentUser = localStorage.getItem("currentUser") || null;
let pendingItem = null;





function addToCart(item, price) {
  if (!isLoggedIn) {
    pendingItem = { item, price };
    document.getElementById("loginOverlay").style.display = "flex";
    return;
  }

  cart.push({ item, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  const cartContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach(({ item, price }, index) => {
    const itemElem = document.createElement("div");
    itemElem.textContent = `${item} - R${price}`;
    cartContainer.appendChild(itemElem);
    total += parseFloat(price);
  });

  if (cartTotal) cartTotal.textContent = "Total: R" + total.toFixed(2);
}


  



function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function openLogin() {
  document.getElementById("loginOverlay").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginOverlay").style.display = "none";
}

function submitLogin() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    isLoggedIn = true;
    currentUser = username;
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", username);
    closeLogin();
    if (pendingItem) {
      addToCart(pendingItem.item, pendingItem.price);
      pendingItem = null;
    }
    alert("Login successful!");
  } else {
    alert("Enter both username and password.");
  }
}

function logout() {
  isLoggedIn = false;
  currentUser = null;
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  alert("You have been logged out.");
}

function processPayment() {
  const name = document.getElementById("cardName").value;
  const number = document.getElementById("cardNumber").value;
  const cvv = document.getElementById("cardCVV").value;

  if (!name || !number || !cvv) {
    alert("Please fill in all payment details.");
    return;
  }

  if (cart.length === 0) {
    alert("Cart is empty.");
    return;
  }

  alert("Payment Successful! Thank you for shopping with Drip Apparel.");
  clearCart();
  document.getElementById("cardName").value = "";
  document.getElementById("cardNumber").value = "";
  document.getElementById("cardCVV").value = "";
}

function updateCartCount() {
  const count = cart.length;
  const countDisplay = document.getElementById("cart-count");
  if (countDisplay) countDisplay.textContent = count > 0 ? `(${count})` : "";
}

window.onload = () => {
  updateCart();
  updateCartCount();
};
