const CART_KEY = "luma_cart";
const invoiceBody = document.getElementById("invoice-body");
const totalPriceElement = document.getElementById("total-price");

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

const cart = loadCart();
let totalPrice = 0;
const entries = Object.values(cart).filter(item =>
    item && Number.isFinite(Number(item.price)) && Number(item.quantity) > 0
);

if (entries.length === 0) {
    invoiceBody.innerHTML = `<tr><td colspan="4">هیچ سفارشی ثبت نشده است.</td></tr>`;
} else {
    invoiceBody.innerHTML = entries.map(item => {
        const price = Math.max(0, Number(item.price));
        const quantity = Math.max(1, Number(item.quantity));
        const itemTotal = price * quantity;
        totalPrice += itemTotal;
        return `
            <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${quantity.toLocaleString("fa-IR")}</td>
                <td>${price.toLocaleString("fa-IR")}</td>
                <td>${itemTotal.toLocaleString("fa-IR")}</td>
            </tr>`;
    }).join("");
}
totalPriceElement.innerText = `مبلغ کل: ${totalPrice.toLocaleString("fa-IR")} تومان`;

function clearCart() {
    if (confirm("آیا مطمئن هستید که می‌خواهید فاکتور را پاک کنید؟")) {
        localStorage.removeItem(CART_KEY);
        window.location.reload();
    }
}
