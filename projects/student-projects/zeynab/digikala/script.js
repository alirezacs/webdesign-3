function showMessage(message) {
    let box = document.createElement("div");

    box.className = "toast-message";
    box.innerText = message;

    document.body.appendChild(box);

    setTimeout(function() {
        box.classList.add("show");
    }, 100);

    setTimeout(function() {
        box.remove();
    }, 3000);
}
let searchInput = document.querySelector(".search-box input");
let searchButton = document.querySelector(".search-box button");
let products = document.querySelectorAll(".product");

searchButton.addEventListener("click", function() {
    let text = searchInput.value.toLowerCase();
    let found = 0;

    products.forEach(function(product) {
        if (product.innerText.toLowerCase().includes(text)) {
            product.style.display = "block";
            found++;
        } else {
            product.style.display = "none";
        }
    });

    if (found > 0) {
        showMessage("محصول مورد نظرت پیدا شد! 💗");
    } else {
        showMessage("ای وای! چیزی پیدا نکردیم 😅");
    }
});
let cartButton = document.querySelector(".user-actions button:nth-child(2)");
let cartCount = 0;

document.querySelectorAll(".product button").forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;
        cartButton.innerText = "🛒 سبد خرید (" + cartCount + ")";
        showMessage("به سبد خریدت اضافه شد! 🛍️");
    });
});
let loginButton = document.querySelector(".user-actions button:first-child");

loginButton.addEventListener("click", function() {

    let modal = document.createElement("div");

    modal.className = "login-modal active";

    modal.innerHTML = `
        <div class="modal-box">
            <h2>به دیجی‌شاپ خوش اومدی! 💕</h2>
            <p>برای ورود، مشخصاتت رو وارد کن.</p>

            <form id="registerForm">
                <input type="text" placeholder="اسم قشنگت" required>
                <input type="email" placeholder="ایمیل" required>

                <button type="submit">ثبت نام</button>
                <button type="button" id="closeModal">بستن</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);

    document.querySelector("#closeModal").addEventListener("click", function() {
        modal.remove();
    });

    document.querySelector("#registerForm").addEventListener("submit", function(e) {
        e.preventDefault();

        let name = this.querySelector("input").value;

        loginButton.innerText = "سلام " + name + " 💗";

        modal.remove();

        showMessage("تبریک! با موفقیت وارد دیجی‌شاپ شدی 🎉گوگولی مگولی");
    });
});

let emailInput = document.querySelector(".newsletter-form input");
let emailButton = document.querySelector(".newsletter-form button");

emailButton.addEventListener("click", function() {

    if (emailInput.value.includes("@") && emailInput.value.includes(".")) {
        showMessage("ایمیلت ثبت شد! منتظر خبرهای خوب باش 💌");
        emailInput.value = "";
    } else {
        showMessage("لطفاً یک ایمیل معتبر وارد کن!");
    }

});

let topButton = document.createElement("button");

topButton.innerText = "↑";
topButton.className = "back-to-top";

document.body.appendChild(topButton);

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
let count = 0;

let cart= document.getElementById("cartButton");

let buttons = document.querySelectorAll(".product button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        count = count + 1;

        cartButton.innerText = "🛒 سبد خرید (" + count + ")";

        showMessage("محصول به سبد خرید اضافه شد 💗");

    });
});