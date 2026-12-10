window.onload = async () => {
    const params = new URLSearchParams(window.location.search);
    const movieId = params.get('id');
    
    const response = await axios.get(`http://localhost:3000/movie/${movieId}`);
    const movieData = response.data;

    document.getElementById('title').value = movieData.title;
    document.getElementById('poster').value = movieData.poster;
    document.getElementById('posterPreview').src = movieData.poster;
    document.getElementById('description').value = movieData.shortDescription;
}

document.getElementById('editMovieForm').addEventListener('submit', async e => {
    e.preventDefault();

    const params = new URLSearchParams(window.location.search);
    const movieId = params.get('id');

    // Collecting Data
    let movie = {
        title: document.getElementById('title').value,
        poster: document.getElementById('poster').value,
        shortDescription: document.getElementById('description').value
    }

    const response = await axios.put(`http://localhost:3000/movie/${movieId}`, movie);
    console.log(response);
    
    
    
})