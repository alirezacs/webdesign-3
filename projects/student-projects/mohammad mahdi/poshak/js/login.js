const USERS_URL = "http://localhost:3000/users";

const loginForm = document.getElementById("login-form");
const authMessage = document.getElementById("auth-message");

function showLoginMessage(text, success = false) {
    authMessage.innerText = text;
    authMessage.style.color = success ? "#16834a" : "#c0392b";
    authMessage.style.display = "block";
}

if (localStorage.getItem("adminUser")) {
    window.location.href = "admin.html";
}

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("login-name").value.trim().toLowerCase();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    try {
        const response = await axios.get(USERS_URL);
        const user = response.data.find(item =>
            String(item.name || "").toLowerCase() === name &&
            String(item.email || "").toLowerCase() === email &&
            String(item.password || "") === password
        );

        if (!user) {
            showLoginMessage("نام کاربری، ایمیل یا رمز عبور اشتباه است.");
            return;
        }

        localStorage.setItem("adminUser", JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        }));

        window.location.href = "admin.html";
    } catch (error) {
        showLoginMessage("سرویس در دسترس نیست");
    }
});
