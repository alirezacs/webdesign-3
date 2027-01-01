
// =========================
// PRODUCTS DATA
// =========================

const products = [

    {
        id: 1,
        brand: "DIOR",
        name: "Sauvage Elixir",
        nameFa: "ساواج الکسیر",
        price: 145,
        image: "img/products/Sauvage.jpg",
        tag: "BESTSELLER"
    },

    {
        id: 2,
        brand: "CHANEL",
        name: "Bleu de Chanel",
        nameFa: "بلو د شنل",
        price: 120,
        image: "img/products/BLEU DE CHANEL.jpg",
        tag: "POPULAR"
    },

    {
        id: 3,
        brand: "VANTA",
        name: "Midnight Rose",
        nameFa: "رز نیمه‌شب",
        price: 98,
        image: "img/products/Dior.jpg",
        tag: "EXCLUSIVE"
    },

    {
        id: 4,
        brand: "YVES SAINT LAURENT",
        name: "Libre",
        nameFa: "لیبر",
        price: 135,
        image: "img/products/YSL Libre.jpg",
        tag: "NEW"
    }

];


// =========================
// DISPLAY PRODUCTS
// =========================

const productGrid = document.getElementById("productGrid");

let cartCount = 0;

let currentLanguage = "en";


function displayProducts() {

    productGrid.innerHTML = "";

    products.forEach(function(product) {

        const productCard = document.createElement("article");

        productCard.classList.add("product-card");

        productCard.innerHTML = `

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

                <span class="product-tag">${product.tag}</span>

            </div>

            <div class="product-info">

                <p class="product-brand">${product.brand}</p>

                <h3 class="product-name">
                    ${currentLanguage === "fa" ? product.nameFa : product.name}
                </h3>

                <p class="product-price">
                    $${product.price}
                </p>

                <button class="add-btn" data-id="${product.id}">

                    ${currentLanguage === "fa" ? "افزودن به سبد خرید" : "ADD TO BAG"}

                </button>

            </div>

        `;

        productGrid.appendChild(productCard);

    });

}

displayProducts();


// =========================
// ADD TO CART
// =========================

productGrid.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        const productId = Number(event.target.dataset.id);

        const selectedProduct = products.find(function(product) {

            return product.id === productId;

        });

        if (selectedProduct) {

            cartCount++;

            document.getElementById("cartCount").textContent = cartCount;

            event.target.textContent =
                currentLanguage === "fa" ? "اضافه شد ✓" : "ADDED ✓";

            setTimeout(function() {

                event.target.textContent =
                    currentLanguage === "fa" ? "افزودن به سبد خرید" : "ADD TO BAG";

            }, 1200);

        }

    }

});


// =========================
// LANGUAGE SWITCHER
// =========================

const languageBtn = document.getElementById("languageBtn");


languageBtn.addEventListener("click", function() {

    if (currentLanguage === "en") {

        currentLanguage = "fa";

        document.documentElement.lang = "fa";

        document.documentElement.dir = "rtl";

        document.body.classList.add("fa");

        languageBtn.textContent = "EN";

    } else {

        currentLanguage = "en";

        document.documentElement.lang = "en";

        document.documentElement.dir = "ltr";

        document.body.classList.remove("fa");

        languageBtn.textContent = "FA";

    }

    document.querySelectorAll("[data-en]").forEach(function(element) {

        element.textContent = element.getAttribute(
            "data-" + currentLanguage
        );

    });

    displayProducts();

});


// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");


menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

});


navbar.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

    });

});


// =========================
// NEWSLETTER
// =========================

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("emailInput").value;

    const message = document.getElementById("newsletterMessage");

    if (email) {

        message.textContent =
            currentLanguage === "fa"
                ? "ثبت ایمیل شما با موفقیت انجام شد!"
                : "Thank you for subscribing!";

        newsletterForm.reset();

    }

});
