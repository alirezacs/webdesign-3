document.getElementById('registerForm').addEventListener('submit', async e => {
    e.preventDefault();

    // Collecting Data
    let user = {
        fullName: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    }

    const response = await axios.post('http://localhost:3000/user', user);
    if(response.status === 201 || response.status === 200){
        window.location.href = "../../login/index.html"
    }

})