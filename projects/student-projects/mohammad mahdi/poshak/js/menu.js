const API_URL = "http://localhost:3000/products";
const CART_KEY = "luma_cart";
const FALLBACK_IMAGE = "Img/1723276668_p-large.jpg";

let products = [];
let cart = loadCart();

const menuDiv = document.getElementById("menu");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch {
        return {};
    }
}

async function getProducts() {
    try {
        const response = await axios.get(API_URL);
        products = Array.isArray(response.data) ? response.data : [];
        displayProducts();
    } catch (error) {
        menuDiv.innerHTML = "<p class='api-error'>ارتباط با سرور برقرار نشد. ابتدا دستور npm run server را اجرا کنید.</p>";
    }
}

function displayProducts() {
    if (!products.length) {
        menuDiv.innerHTML = "<p class='api-error'>در حال حاضر محصولی ثبت نشده است.</p>";
        return;
    }

    menuDiv.innerHTML = products.map(product => {
        const id = Number(product.id);
        const safeId = Number.isFinite(id) ? id : 0;
        const image = escapeHTML(product.image || FALLBACK_IMAGE);
        return `
            <article class="product-card">
                <div class="product-image">
                    <img src="${image}" alt="${escapeHTML(product.name)}" loading="lazy"
                         onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'">
                    ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
                </div>
                <div class="product-info">
                    <p class="product-category">${escapeHTML(product.category)}</p>
                    <h3>${escapeHTML(product.name)}</h3>
                    <p class="product-price">${Number(product.price || 0).toLocaleString("fa-IR")} تومان</p>
                    <button class="product-button" type="button" onclick="addToCart(${safeId})">افزودن به سبد خرید</button>
                    <p class="product-message success-msg" id="success-${safeId}">محصول به سبد خرید اضافه شد</p>
                </div>
            </article>`;
    }).join("");
}

function addToCart(id) {
    const product = products.find(item => Number(item.id) === Number(id));
    if (!product) return;

    const key = String(product.id);
    if (cart[key] && Number(cart[key].quantity) >= 7) {
        alert("حداکثر ۷ عدد از این محصول مجاز است!");
        return;
    }

    if (cart[key]) {
        cart[key].quantity = Number(cart[key].quantity) + 1;
    } else {
        cart[key] = {
            name: String(product.name || ""),
            price: Math.max(0, Number(product.price) || 0),
            quantity: 1
        };
    }

    saveCart();
    const successMsg = document.getElementById(`success-${Number(id)}`);
    if (successMsg) {
        successMsg.style.display = "block";
        setTimeout(() => { successMsg.style.display = "none"; }, 2000);
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function goToInvoice() {
    if (Object.keys(cart).length === 0) {
        alert("سبد خرید شما خالی است!");
        return;
    }
    window.location.href = "invoice.html";
}

getProducts();
