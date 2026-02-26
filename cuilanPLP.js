document.addEventListener("DOMContentLoaded", function() {

    let cartCount = 0;
    let cartItems = [];

    const cartDisplay = document.getElementById("cart-count");
    const buttons = document.querySelectorAll(".add-to-cart");
    const cartItemsContainer = document.getElementById("cart-items");

    const cartModal = document.getElementById("cart-modal");
    const cartBtn = document.getElementById("cart-btn");
    const closeCart = document.getElementById("close-cart");
    const purchaseBtn = document.getElementById("purchase-btn");

    cartBtn.addEventListener("click", function(e) {
        e.preventDefault();
        cartModal.style.display = "block";
        displayCart();
    });

    closeCart.addEventListener("click", function() {
        cartModal.style.display = "none";
    });

    window.addEventListener("click", function(e) {
        if (e.target === cartModal) {
            cartModal.style.display = "none";
        }
    });

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const productCard = button.parentElement;
            const productName = productCard.querySelector("h3").textContent;
            const productPrice = productCard.querySelector(".price").textContent;

            cartItems.push({ name: productName, price: productPrice });

            cartCount++;
            cartDisplay.textContent = cartCount;

            alert("Item added to cart!");
        });
    });

    function displayCart() {
        cartItemsContainer.innerHTML = "";

        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = "<p>No items in cart.</p>";
            return;
        }

        cartItems.forEach(item => {
            const newItem = document.createElement("p");
            newItem.textContent = item.name + " - " + item.price;
            cartItemsContainer.appendChild(newItem);
        });
    }

    purchaseBtn.addEventListener("click", function() {

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert("🎉 Thank you for your purchase!");

        cartItems = [];
        cartCount = 0;
        cartDisplay.textContent = cartCount;
        displayCart();
        cartModal.style.display = "none";
    });

});