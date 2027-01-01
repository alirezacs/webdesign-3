
const products = [

    {
        id: 1,
        name: "Dior Sauvage Elixir",
        faName: "دیور ساواج الکسیر",
        brand: "DIOR",
        category: "Woody",
        faCategory: "چوبی",
        price: 145,
        image: "../../img/products/Sauvage.jpg"
    },

    {
        id: 2,
        name: "Bleu de Chanel",
        faName: "بلو د شنل",
        brand: "CHANEL",
        category: "Fresh",
        faCategory: "خنک",
        price: 130,
        image: "../../img/products/BLEU DE CHANEL.jpg"
    },

    {
        id: 3,
        name: "Midnight Rose",
        faName: "رز نیمه‌شب",
        brand: "VANTA",
        category: "Floral",
        faCategory: "گلی",
        price: 95,
        image: "../../img/products/Dior.jpg"
    },

    {
        id: 4,
        name: "YSL Libre",
        faName: "ایو سن لوران لیبر",
        brand: "YVES SAINT LAURENT",
        category: "Oriental",
        faCategory: "شرقی",
        price: 120,
        image: "../../img/products/YSL Libre.jpg"
    }

];


const container = document.getElementById("product-container");

const searchInput = document.getElementById("search-input");

const categoryFilter = document.getElementById("category-filter");

const sortFilter = document.getElementById("sort-filter");

const count = document.getElementById("product-count");

const emptyMessage = document.getElementById("empty-message");

const languageButton = document.getElementById("language-btn");

const bagCount = document.getElementById("bag-count");


let language = "en";

let bag = 0;


// DISPLAY PRODUCTS

function displayProducts(items) {

    container.innerHTML = "";

    count.textContent = language === "en"
        ? `${items.length} PRODUCTS`
        : `${items.length} محصول`;

    emptyMessage.style.display = items.length === 0 ? "block" : "none";

    items.forEach(product => {

        const name = language === "en"
            ? product.name
            : product.faName;

        const category = language === "en"
            ? product.category
            : product.faCategory;

        const buttonText = language === "en"
            ? "ADD TO BAG"
            : "افزودن به سبد خرید";

        container.innerHTML += `

            <article class="product-card">

                <div class="product-image">

                    <img src="${product.image}" alt="${name}">

                </div>

                <div class="product-info">

                    <span class="product-brand">
                        ${product.brand}
                    </span>

                    <h3>${name}</h3>

                    <p class="product-category">
                        ${category}
                    </p>

                    <p class="product-price">
                        $${product.price}
                    </p>

                    <button class="add-button"
                        onclick="addToBag(${product.id})">

                        ${buttonText}

                    </button>

                </div>

            </article>

        `;

    });

}


// SEARCH AND FILTER

function filterProducts() {

    let result = [...products];

    const search = searchInput.value.toLowerCase();

    const category = categoryFilter.value;

    const sort = sortFilter.value;


    result = result.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.faName.includes(search) ||
            product.brand.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;

    });


    if (sort === "low") {

        result.sort((a, b) => a.price - b.price);

    }

    else if (sort === "high") {

        result.sort((a, b) => b.price - a.price);

    }

    else if (sort === "az") {

        result.sort((a, b) => a.name.localeCompare(b.name));

    }


    displayProducts(result);

}


// ADD TO BAG

function addToBag(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    bag++;

    bagCount.textContent = language === "en"
        ? `BAG (${bag})`
        : `سبد خرید (${bag})`;

}


// LANGUAGE SWITCH

function changeLanguage() {

    language = language === "en" ? "fa" : "en";

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "fa" ? "rtl" : "ltr";

    document.body.classList.toggle(
        "rtl",
        language === "fa"
    );


    document.querySelectorAll("[data-en][data-fa]").forEach(element => {

        element.textContent =
            element.getAttribute(`data-${language}`);

    });


    searchInput.placeholder = language === "en"
        ? searchInput.dataset.enPlaceholder
        : searchInput.dataset.faPlaceholder;


    languageButton.textContent =
        language === "en" ? "FA" : "EN";


    bagCount.textContent = language === "en"
        ? `BAG (${bag})`
        : `سبد خرید (${bag})`;


    filterProducts();

}


// EVENTS

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

sortFilter.addEventListener("change", filterProducts);

languageButton.addEventListener("click", changeLanguage);


// INITIAL DISPLAY

displayProducts(products);
