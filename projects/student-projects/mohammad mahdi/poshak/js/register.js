const USERS_URL = "http://localhost:3000/users";

const registerForm = document.getElementById("register-form");
const authMessage = document.getElementById("auth-message");

function showRegisterMessage(text, success = false) {
    authMessage.innerText = text;
    authMessage.style.color = success ? "#16834a" : "#c0392b";
    authMessage.style.display = "block";
}

if (localStorage.getItem("adminUser")) {
    window.location.href = "admin.html";
}

registerForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;

    try {
        const response = await axios.get(USERS_URL);
        const users = response.data;

        const exists = users.find(user =>
            String(user.name || "").toLowerCase() === name.toLowerCase() ||
            String(user.email || "").toLowerCase() === email
        );

        if (exists) {
            showRegisterMessage("این نام کاربری یا ایمیل قبلاً ثبت شده است.");
            return;
        }

        await axios.post(USERS_URL, {
            name: name,
            email: email,
            password: password
        });

        showRegisterMessage("ثبت‌نام موفق بود. حالا وارد حساب خود شوید.", true);
        registerForm.reset();

        setTimeout(function() {
            window.location.href = "login.html";
        }, 900);
    } catch (error) {
        showRegisterMessage("سرویس در دسترس نیست");
    }
});
