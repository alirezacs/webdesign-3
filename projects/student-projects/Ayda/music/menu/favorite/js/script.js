const getSong = async () => {
    const response = await axios.get("http://localhost:3000/favoriteSongs");
    const favoriteSongs = response.data;

    let fSong = document.getElementById('fSong');
    fSong.innerHTML = '';
    favoriteSongs.map(favoriteSongs => {
        fSong.innerHTML += `
              <div class="song">
                    <img src="${favoriteSongs.albumCover}" alt="Album cover">

                    <div class="song-details">
                        <h3>${favoriteSongs.nameSong}</h3>
                        <p>${favoriteSongs.artist}</p>
                    </div>

                    <span class="duration">${favoriteSongs.duration}</span>
                    <span class="heart">${favoriteSongs.heart}</span>
                </div>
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