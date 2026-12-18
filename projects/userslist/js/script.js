// Get Users From API
const getUsers = async () => {
    const URL = "https://jsonplaceholder.typicode.com/users";
    const response = await axios.get(URL);
    return response.data;
}

// Render Users in OUPUT
const renderUsers = users => {
    let container = document.getElementById('usersGrid');

    container.innerHTML = '';
    users.map(user => {
        container.innerHTML += `
            <div class="user-card">
                <div class="user-header">
                    <div class="avatar">${user.name[0]} ${user.name[1]}</div>
                    <div>
                        <div class="user-name">${user.name}</div>
                        <div class="username">@${user.username}</div>
                    </div>
                </div>

                <div class="info">
                    <span class="info-icon">✉️</span>
                    <span>${user.email}</span>
                </div>

                <div class="info">
                    <span class="info-icon">📞</span>
                    <span>${user.phone} x56442</span>
                </div>

                <div class="info">
                    <span class="info-icon">📍</span>
                    <span>Kulas Light, Gwenborough</span>
                </div>

                <div class="info">
                    <span class="info-icon">🌐</span>
                    <a href="https://hildegard.org" class="website">
                        hildegard.org
                    </a>
                </div>

                <hr class="divider">

                <div class="company">
                    <h4>Romaguera-Crona</h4>
                    <p>Multi-layered client-server neural-net</p>
                </div>
            </div>
        `
    });
}

window.onload = async () => {
    // Fetch Users
    const users = await getUsers();
    
    // Render Users
    renderUsers(users);
}
