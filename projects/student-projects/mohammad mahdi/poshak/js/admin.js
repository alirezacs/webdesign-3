const API_URL = "http://localhost:3000/products";

const adminLogout = document.getElementById("admin-logout");
if (adminLogout) {
    adminLogout.addEventListener("click", function () {
        localStorage.removeItem("adminUser");
        window.location.href = "login.html";
    });
}

const productForm = document.getElementById("product-form");
const productId = document.getElementById("product-id");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productCategory = document.getElementById("product-category");
const productImage = document.getElementById("product-image");
const productBadge = document.getElementById("product-badge");
const productsDiv = document.getElementById("admin-products");
const formTitle = document.getElementById("form-title");
const saveButton = document.getElementById("save-button");
const cancelButton = document.getElementById("cancel-button");
const message = document.getElementById("admin-message");

let products = [];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

async function getProducts() {
    try {
        const response = await axios.get(API_URL);
        products = Array.isArray(response.data) ? response.data : [];
        displayProducts();
    } catch (error) {
        productsDiv.innerHTML = "<p class='api-error'>ارتباط با سرور برقرار نشد. دستور npm run server را اجرا کنید.</p>";
    }
}

function displayProducts() {
    if (!products.length) {
        productsDiv.innerHTML = "<p>هنوز محصولی ثبت نشده است.</p>";
        return;
    }

    productsDiv.innerHTML = products.map(product => {
        const id = Number(product.id);
        const safeId = Number.isFinite(id) ? id : 0;
        return `
            <article class="admin-product-card">
                <img src="${escapeHTML(product.image || "Img/1723276668_p-large.jpg")}"
                     alt="${escapeHTML(product.name)}"
                     onerror="this.onerror=null;this.src='Img/1723276668_p-large.jpg'">
                <div class="admin-product-info">
                    <h3>${escapeHTML(product.name)}</h3>
                    <p>${escapeHTML(product.category)}</p>
                    <strong>${(Number(product.price) || 0).toLocaleString("fa-IR")} تومان</strong>
                    <div class="admin-card-buttons">
                        <button type="button" class="edit-button" onclick="editProduct(${safeId})">ویرایش</button>
                        <button type="button" class="delete-button" onclick="deleteProduct(${safeId})">حذف</button>
                    </div>
                </div>
            </article>`;
    }).join("");
}

productForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = productName.value.trim();
    const category = productCategory.value.trim();
    const price = Number(productPrice.value);
    let imageUrl;

    try {
        imageUrl = new URL(productImage.value.trim());
    } catch {
        showMessage("آدرس تصویر معتبر نیست.");
        return;
    }

    if (!name || !category || !Number.isFinite(price) || price < 0 ||
        !["http:", "https:"].includes(imageUrl.protocol)) {
        showMessage("لطفاً نام، دسته‌بندی، قیمت معتبر و آدرس تصویر HTTP/HTTPS وارد کنید.");
        return;
    }

    const product = {
        name,
        price,
        category,
        image: imageUrl.href,
        badge: productBadge.value.trim()
    };

    try {
        if (productId.value) {
            await axios.put(`${API_URL}/${encodeURIComponent(productId.value)}`, product);
            showMessage("محصول با موفقیت ویرایش شد.");
        } else {
            await axios.post(API_URL, product);
            showMessage("محصول جدید با موفقیت اضافه شد.");
        }
        resetForm();
        await getProducts();
    } catch (error) {
        showMessage("ذخیره محصول انجام نشد؛ اتصال سرور را بررسی کنید.");
    }
});

function editProduct(id) {
    const product = products.find(item => Number(item.id) === Number(id));
    if (!product) return;

    productId.value = product.id;
    productName.value = product.name || "";
    productPrice.value = product.price ?? "";
    productCategory.value = product.category || "";
    productImage.value = product.image || "";
    productBadge.value = product.badge || "";
    formTitle.innerText = "ویرایش محصول";
    saveButton.innerText = "ذخیره تغییرات";
    cancelButton.style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteProduct(id) {
    if (!confirm("از حذف این محصول مطمئن هستید؟")) return;

    try {
        await axios.delete(`${API_URL}/${encodeURIComponent(id)}`);
        showMessage("محصول حذف شد.");
        if (String(productId.value) === String(id)) resetForm();
        await getProducts();
    } catch (error) {
        showMessage("حذف محصول انجام نشد؛ اتصال سرور را بررسی کنید.");
    }
}

function resetForm() {
    productForm.reset();
    productId.value = "";
    formTitle.innerText = "افزودن محصول جدید";
    saveButton.innerText = "ثبت محصول";
    cancelButton.style.display = "none";
}

function showMessage(text) {
    message.innerText = text;
    message.style.display = "block";
}

cancelButton.addEventListener("click", resetForm);
getProducts();
