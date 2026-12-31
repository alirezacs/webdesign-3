const API_URL = "http://127.0.0.1:3000/users";
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters long.";
        return;
    }

    if (!name || !username || !email) {
        message.textContent = "Please complete all required fields.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    try {
        const response = await axios.get(API_URL);
        const exists = response.data.find(function (user) {
            return String(user.username || "").toLowerCase() === username.toLowerCase() ||
                String(user.email || "").toLowerCase() === email;
        });

        if (exists) {
            message.textContent = "Username or email already exists.";
            return;
        }

        await axios.post(API_URL, { name: name, username: username, email: email, password: password });
        message.style.color = "#4ade80";
        message.textContent = "Account created. You can login now.";
        form.reset();
    } catch (error) {
        console.log(error);
        message.textContent = "Service is unavailable.";
    }
});
