const getSong = async () => {
    const response = await axios.get("http://localhost:3000/favoriteArtist");
    const favoriteArtist = response.data;

    let fSong = document.getElementById('fSong');
    fSong.innerHTML = '';
    favoriteArtist.map(favoriteArtist => {
        fSong.innerHTML += `
              <article class="artist-card">
                        <img src="${favoriteArtist.pic}" alt="${favoriteArtist.alt}">
                        <h3>${favoriteArtist.artist}</h3>
                        <p>${favoriteArtist.p}</p>
                    </article>
        `;
    });



}
getSong();


const getGenres = async () => {
    const response = await axios.get("http://localhost:3000/favoriteAlbum");
    const favoriteAlbum = response.data;


    let genres = document.getElementById('genres');
    genres.innerHTML = '';
    favoriteAlbum.map(favoriteAlbum => {
        genres.innerHTML += `
              <article class="album-card">
                        <img src="${favoriteAlbum.pic}" alt="${favoriteAlbum.alt}">
                        <h3>${favoriteAlbum.albumName}</h3>
                        <p>${favoriteAlbum.nameArtist}</p>
                        <span class="album-year">${favoriteAlbum.year}</span>
                    </article>
        `;
    });

}
getGenres();