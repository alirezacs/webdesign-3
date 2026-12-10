const getMovies = async () => {
    const response = await axios.get("http://localhost:3000/movie");
    const movies = response.data;
    
    let list = document.getElementById('movieList');
    list.innerHTML = '';
    movies.map(movie => {
        list.innerHTML += `
            <tr>
                <td>
                    <img src="${movie.poster}" style="width: 100px" />
                </td>
                <td>
                    ${movie.title}
                </td>
                <td>
                    ${movie.shortDescription}
                </td>
                <td>
                    <a href="file:///C:/Users/Teacher/Desktop/webdesign-3/projects/movies/views/edit/index.html?id=${movie.id}">Edit</a>
                    <button onclick='deleteMovie("${movie.id}")'>Delete</button>
                </td>
            </tr>
        `;
    });
}

getMovies();

const deleteMovie = async (id) => {
    const response = await axios.delete(`http://localhost:3000/movie/${id}`);    
    getMovies();
}

window.onload = () => {
    const user = localStorage.getItem('user')
    if(!user){
        window.location.href = '../login/index.html';
    }
}