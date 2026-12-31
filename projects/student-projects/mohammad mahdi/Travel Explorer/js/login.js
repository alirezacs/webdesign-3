const API_URL = "http://127.0.0.1:3000/users";
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    try {
        const response = await axios.get(API_URL);
        const user = response.data.find(function (item) {
            return item.username === username && item.email.toLowerCase() === email && item.password === password;
        });

        if (!user) {
            message.textContent = "Username, email or password is incorrect.";
            return;
        }

        localStorage.setItem("adminUser", JSON.stringify({
            id: String(user.id),
            name: user.name,
            username: user.username,
            createdAt: Date.now()
        }));
        window.location.href = "admin.html";
    } catch (error) {
        console.log(error);
        message.textContent = "Service is unavailable.";
    }
});
