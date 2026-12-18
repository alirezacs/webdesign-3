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
    const response = await axios.get("http://localhost:3000/artistGenres");
    const artistGenres = response.data;


    let genres = document.getElementById('genres');
    genres.innerHTML = '';
    artistGenres.map(artistGenres => {
        genres.innerHTML += `
              <div class="artist-card" id="genres">
                    <div class="artist-image">${artistGenres.sName}</div>
                    <h3>${artistGenres.nameArtist}</h3>
                    <p>${artistGenres.genres}</p>
                </div>
        `;
    });

}
getGenres();