"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const cartItems = [];
    const cartTitle = document.getElementById("cart-title");
    const emptyCart = document.getElementById("empty-cart");
    const cartList = document.getElementById("cart-items");
    const orderTotal = document.getElementById("order-total");
    const confirmOrderBtn = document.getElementById("confirm-order");
    const modal = document.getElementById("confirmation-modal");
    const confirmedItems = document.getElementById("confirmed-items");
    const confirmedTotal = document.getElementById("confirmed-total");
    const newOrderBtn = document.getElementById("new-order");
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const parent = button.closest(".dessert-item");
            const name = parent.dataset.name;
            const price = parseFloat(parent.dataset.price);
            const image = parent.dataset.image;
            addToCart(name, price, image);
        });
    });
    function addToCart(name, price, image) {
        const existingItem = cartItems.find((item) => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        }
        else {
            cartItems.push({ name, price, quantity: 1, image });
        }
        updateCart();
    }
    function updateCart() {
        cartTitle.textContent = `Your Cart (${getTotalItems()})`;
        cartList.innerHTML = "";
        if (cartItems.length === 0) {
            emptyCart.style.display = "block";
            orderTotal.textContent = "$0.00";
            return;
        }
        else {
            emptyCart.style.display = "none";
        }
        cartItems.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "cart-item";
            li.innerHTML = `
        <div class="cart-item-info">
          <img src="${item.image}" alt="${item.name}" width="50">
          <div>
            <p>${item.name}</p>
            <p>${item.quantity} × $${item.price.toFixed(2)}</p>
          </div>
        </div>
        <button class="remove-btn" data-index="${index}">&times;</button>
      `;
            cartList.appendChild(li);
        });
        const total = getTotalAmount();
        orderTotal.textContent = `$${total.toFixed(2)}`;
        const removeButtons = document.querySelectorAll(".remove-btn");
        removeButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const index = parseInt(btn.dataset.index);
                cartItems.splice(index, 1);
                updateCart();
            });
        });
    }
    function getTotalItems() {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    }
    function getTotalAmount() {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }
    confirmOrderBtn.addEventListener("click", () => {
        if (cartItems.length === 0)
            return;
        modal.classList.remove("hidden");
        confirmedItems.innerHTML = "";
        cartItems.forEach((item) => {
            const li = document.createElement("li");
            li.innerHTML = `
        <div class="confirm-item">
          <img src="${item.image}" alt="${item.name}" width="50">
          <div>
            <p>${item.name}</p>
            <p>${item.quantity} × $${item.price.toFixed(2)}</p>
          </div>
          <strong>$${(item.quantity * item.price).toFixed(2)}</strong>
        </div>
      `;
            confirmedItems.appendChild(li);
        });
        confirmedTotal.textContent = `$${getTotalAmount().toFixed(2)}`;
    });
    newOrderBtn.addEventListener("click", () => {
        cartItems.length = 0;
        updateCart();
        modal.classList.add("hidden");
    });
});
//# sourceMappingURL=index.js.map