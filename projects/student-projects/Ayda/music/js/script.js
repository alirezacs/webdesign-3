const getMusic = async () => {
    const response = await axios.get("http://localhost:3000/music");
    const music = response.data;

    let album = document.getElementById('album');
    album.innerHTML = '';
    music.map(music => {
        album.innerHTML += `
           <article class="home-music-card">
                <img src="${music.pic}" alt="Album cover">
                <h3>${music.nameSong}</h3>
                <p>${music.artist}</p>
            </article>
        `;
    });

}
getMusic();