// Product Data

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 999,
        image: "https://placehold.co/300x200?text=Speaker"
    },
    {
        id: 5,
        name: "Backpack",
        price: 1299,
        image: "https://placehold.co/300x200?text=Backpack"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "https://placehold.co/300x200?text=Sunglasses"
    }
];

// Shopping Cart

let cart = JSON.parse(localStorage.getItem("zyroCart")) || [];

// Display Products

function displayProducts(items) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    items.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button class="btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

}

// Add to Cart

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    alert("Product added to cart!");

}

// Display Cart

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <span>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </span>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText = count;

}

// Change Quantity

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();

}

// Remove Product

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

}

// Save Cart

function saveCart() {

    localStorage.setItem("zyroCart", JSON.stringify(cart));

    displayCart();

}

// Search Products

document.getElementById("search").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);

});

// Checkout

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping at Zyro Store!");

}

// Initial Load

displayProducts(products);

displayCart();
// Open Checkout

function openCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("payment-total").innerText =
        cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("payment-modal").style.display = "flex";
}


// Close Checkout

function closeCheckout() {

    document.getElementById("payment-modal").style.display = "none";

}


// Payment Method Selection

document.querySelectorAll('input[name="payment"]').forEach(radio => {

    radio.addEventListener("change", function() {

        document.getElementById("upi-section").style.display = "none";

        document.getElementById("card-section").style.display = "none";

        if (this.value === "UPI") {

            document.getElementById("upi-section").style.display = "block";

        }

        if (this.value === "CARD") {

            document.getElementById("card-section").style.display = "block";

        }

    });

});


// Process Payment

function processPayment() {

    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!selectedPayment) {
        alert("Please select a payment method!");
        return;
    }

    const method = selectedPayment.value;

    if (method === "UPI") {

        const upi = document.getElementById("upi-id").value.trim();

        if (!/^[\w.-]+@[\w.-]+$/.test(upi)) {
            alert("Enter a valid UPI ID!");
            return;
        }

    }

    if (method === "CARD") {

        const card = document.getElementById("card-number").value.replace(/\s/g, "");

        const holder = document.getElementById("card-holder").value.trim();

        const expiry = document.getElementById("expiry").value.trim();

        const cvv = document.getElementById("cvv").value.trim();

        if (!/^\d{12,19}$/.test(card)) {
            alert("Enter a valid card number!");
            return;
        }

        if (!holder) {
            alert("Enter card holder name!");
            return;
        }

        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
            alert("Enter expiry in MM/YY format!");
            return;
        }

        if (!/^\d{3,4}$/.test(cvv)) {
            alert("Enter a valid CVV!");
            return;
        }

    }

    // Calculate total

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Demo order confirmation

    const orderId = "ZYRO" + Date.now();

    alert(
        "Order placed successfully!\n\n" +
        "Order ID: " + orderId + "\n" +
        "Amount: ₹" + total + "\n" +
        "Payment Method: " + method
    );

    // Clear cart

    cart = [];

    saveCart();

    closeCheckout();

}