
let cart = [];

// Get HTML elements
const cartDisplay = document.getElementById("cart-count");
const cartItemsDisplay = document.getElementById("cart-items");
const cartTotalDisplay = document.getElementById("cart-total");
const itemsSubtotalDisplay = document.getElementById("items-subtotal");
const deliveryFeeDisplay = document.getElementById("delivery-fee");

// Get all Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Function to display and update the cart
function renderCart() {
    cartItemsDisplay.innerHTML = "";

    // Calculate total number of books
    const cartCount = cart.reduce(function(sum, book) {
        return sum + book.quantity;
    }, 0);

    cartDisplay.textContent = cartCount;

    // Display empty cart message
    if (cart.length === 0) {
        cartItemsDisplay.innerHTML =
            "<p>Your cart is currently empty.</p>";
    }

    // Display each book in the cart
    cart.forEach(function(book) {
        cartItemsDisplay.innerHTML += `
            <div class="cart-item">
                <h3>${book.name}</h3>

                <p>Subtotal: ₦${(book.price * book.quantity).toLocaleString("en-NG")}</p>

                <div class="quantity-controls">
                    <button class="decrease-quantity"
                        data-name="${book.name}">−</button>

                    <span>${book.quantity}</span>

                    <button class="increase-quantity"
                        data-name="${book.name}">+</button>
                </div>

                <button class="remove-book" data-name="${book.name}">
                    Remove
                </button>
            </div>
        `;
    });

    // Calculate grand total
    const totalPrice = cart.reduce(function(sum, book) {
        return sum + (book.price * book.quantity);
    }, 0);

    const deliveryFee = totalPrice * 0.05;
    const grandTotal = totalPrice + deliveryFee;

    itemsSubtotalDisplay.textContent =
        totalPrice.toLocaleString("en-NG");

    deliveryFeeDisplay.textContent =
        deliveryFee.toLocaleString("en-NG");

    cartTotalDisplay.textContent =
        grandTotal.toLocaleString("en-NG");
}

// Add books to cart
addToCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const bookName = button.dataset.name;
        const bookPrice = Number(button.dataset.price);

        const existingBook = cart.find(function(book) {
            return book.name === bookName;
        });

        if (existingBook) {
            existingBook.quantity++;
        } else {
            const book = {
                name: bookName,
                price: bookPrice,
                quantity: 1
            };

            cart.push(book);
        }

        renderCart();
    });
});

// Handle quantity and remove buttons
cartItemsDisplay.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !cartItemsDisplay.contains(button)) {
        return;
    }

    const bookName = button.dataset.name;

    const selectedBook = cart.find(function(book) {
        return book.name === bookName;
    });

    if (!selectedBook) {
        return;
    }

    if (button.classList.contains("increase-quantity")) {
        selectedBook.quantity++;
    }

    else if (button.classList.contains("decrease-quantity")) {
        selectedBook.quantity--;

        if (selectedBook.quantity <= 0) {
            cart = cart.filter(function(book) {
                return book.name !== bookName;
            });
        }
    }

    else if (button.classList.contains("remove-book")) {
        cart = cart.filter(function(book) {
            return book.name !== bookName;
        });
    }

    renderCart();
});

// Show the empty cart when the page loads
renderCart();

// Handle checkout button
const checkoutButton = document.getElementById("checkout-button");
const checkoutSection = document.getElementById("checkout-section");

checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add a book before checkout.");
    } else {
        checkoutSection.hidden = false;

        checkoutSection.scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Get the checkout form
const checkoutForm = document.getElementById("checkout-form");

// Handle order submission
checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    // Get customer details
    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const deliveryAddress = document.getElementById("delivery-address").value.trim();

    // Calculate order totals
    const subtotal = cart.reduce(function(sum, book) {
        return sum + (book.price * book.quantity);
    }, 0);

    const deliveryFee = subtotal * 0.05;
    const grandTotal = subtotal + deliveryFee;

    // Display customer details
    document.getElementById("confirmed-customer").textContent = customerName;
    document.getElementById("confirmed-phone").textContent = customerPhone;
    document.getElementById("confirmed-address").textContent = deliveryAddress;

    // Display books ordered
    const confirmedItems = document.getElementById("confirmed-items");
    confirmedItems.innerHTML = "";

    cart.forEach(function(book) {
        const item = document.createElement("p");

        item.textContent =
            `${book.name} — Quantity: ${book.quantity} — ₦${(book.price * book.quantity).toLocaleString("en-NG")}`;

        confirmedItems.appendChild(item);
    });

    // Display payment summary
    document.getElementById("confirmed-subtotal").textContent =
        subtotal.toLocaleString("en-NG");

    document.getElementById("confirmed-delivery").textContent =
        deliveryFee.toLocaleString("en-NG");

    document.getElementById("confirmed-total").textContent =
        grandTotal.toLocaleString("en-NG");

    // Show order confirmation
    const orderConfirmation = document.getElementById("order-confirmation");
    orderConfirmation.hidden = false;

    checkoutForm.hidden = true;

    orderConfirmation.scrollIntoView({
        behavior: "smooth"
    });
    // Handle receipt printing
const printReceiptButton = document.getElementById("print-receipt");

printReceiptButton.addEventListener("click", function() {
    window.print();
});
});
