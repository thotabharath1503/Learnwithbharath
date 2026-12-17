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