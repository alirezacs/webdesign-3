const products = [
    {
        id: 1,
        name: "Morana Vitalio",
        category: "Clothing",
        price: 80,
        image: "img/morana vitalio.jfif",
        tag: "EXCLUSIVE"
    },
    {
        id: 2,
        name: "Classic Leather Bag",
        category: "Bags",
        price: 120,
        image: "img/bag.jfif",
        tag: "NEW"
    },
    {
        id: 3,
        name: "Black Converse",
        category: "Shoes",
        price: 95,
        image: "img/Converse.jfif",
        tag: "TRENDING"
    },
    {
        id: 4,
        name: "Minimal Silver Watch",
        category: "Accessories",
        price: 75,
        image: "img/silver.jfif",
        tag: "POPULAR"
    },
    {
        id: 5,
        name: "Oversized White Shirt",
        category: "Clothing",
        price: 65,
        image: "img/shirt.jfif",
        tag: "NEW"
    },
    {
        id: 6,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 55,
        image: "img/sunglass.jfif",
        tag: "TRENDING"
    },
    {
        id: 7,
        name: "Nike Street Sneakers",
        category: "Shoes",
        price: 110,
        image: "img/nike.jfif",
        tag: "POPULAR"
    },
    {
        id: 8,
        name: "everyday bag",
        category: "Bags",
        price: 112,
        image: "img/everybsg.jfif",
        tag: "EXCLUSIVE"
    }
];


// ELEMENTS

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const productCount = document.getElementById("productCount");


// STATE

let cart = JSON.parse(localStorage.getItem("vantaCart")) || [];
let selectedCategory = "All";


// DISPLAY PRODUCTS

function displayProducts(items) {

    productGrid.innerHTML = "";

    productCount.textContent = `Showing ${items.length} products`;

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p class="no-results">No products found.</p>
        `;
        return;
    }

    items.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

                <span class="product-tag">${product.tag}</span>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <div class="product-bottom">

                    <span class="product-price">
                        $${product.price}
                    </span>

                    <button class="add-btn" data-id="${product.id}">
                        +
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}


// FILTER PRODUCTS

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayProducts(filtered);

}


// CATEGORY BUTTONS

const categoryButtons = document.querySelectorAll(".category-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});


// SEARCH

searchInput.addEventListener("input", filterProducts);


// ADD TO CART

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

});


// UPDATE CART

function updateCart() {

    localStorage.setItem("vantaCart", JSON.stringify(cart));

    const totalItems = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;

    document.getElementById("cartTitleCount").textContent =
        `(${totalItems})`;

    const totalPrice = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is currently empty.
            </p>
        `;

        return;
    }

    cart.forEach(item => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>$${item.price}</p>

                <div class="quantity">

                    <button data-action="decrease" data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-id="${item.id}">
                        +
                    </button>

                </div>

            </div>

            <button class="remove-btn"
                data-action="remove"
                data-id="${item.id}">
                ×
            </button>

        `;

        cartItems.appendChild(cartItem);

    });

}


// CART QUANTITY AND REMOVE

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    }

    if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }

    }

    if (action === "remove") {

        cart = cart.filter(product => product.id !== id);

    }

    updateCart();

});


// OPEN CART

document.getElementById("openCart").addEventListener("click", () => {

    cartSidebar.classList.add("open");

    overlay.classList.add("show");

});


// CLOSE CART

function closeCart() {

    cartSidebar.classList.remove("open");

    overlay.classList.remove("show");

}

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


// CHECKOUT DEMO

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("Checkout is a demo feature. No real payment was made.");

});


// INITIALIZE

displayProducts(products);

updateCart();
