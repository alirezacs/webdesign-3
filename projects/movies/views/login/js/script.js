document.getElementById('loginForm').addEventListener('submit', async e => {
    e.preventDefault();

    const credentials = {
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
    }
    
    // Check For Exists User
    const response = await axios.get('http://localhost:3000/user');
    const users = response.data;

    // Find User
    const user = users.find(user => user.email === credentials.email);
    if(!user){
        alert("User Not Found!");
        return;
    }
    
    // Check For Correct Password
    if(user.password !== credentials.password){
        alert("Password is Incorrect");
        return;
    }

    localStorage.setItem('user', JSON.stringify(user))

    window.location.href = '../admin/index.html'
})