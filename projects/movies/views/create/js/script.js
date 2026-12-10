document.getElementById('movieForm').addEventListener('submit', async e => {
    e.preventDefault();

    let movie = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        poster: document.getElementById('poster').value,
    }

    const response = await axios.post('http://localhost:3000/movie', movie);
    console.log(response);
    
    
})