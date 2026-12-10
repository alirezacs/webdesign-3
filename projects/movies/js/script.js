const getMovies = async () => {
    const response = await axios.get("http://localhost:3000/movie");
    const movies = response.data;
    
    let list = document.getElementById('list');
    list.innerHTML = '';
    movies.map(movie => {
        list.innerHTML += `
            <article class="movie-card">
                <img src="${movie.poster}"
                        alt="Oppenheimer poster">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p>${movie.shortDescription}</p>
                </div>
            </article>
        `;
    });
}

getMovies();