const getSong = async () => {
    const response = await axios.get("http://localhost:3000/music");
    const favoriteSongs = response.data;

    let fSong = document.getElementById('fSong');
    fSong.innerHTML = '';
    fSong.map(favoriteSongs => {
        fSong.innerHTML += `
              <div class="song">
                    <img src="${albumCover}" alt="Album cover">

                    <div class="song-details">
                        <h3>${nameSong}</h3>
                        <p>${artist}</p>
                    </div>

                    <span class="duration">${duration}}</span>
                    <span class="heart">${heart}</span>
                </div>
        `;
    });

}
getSong();