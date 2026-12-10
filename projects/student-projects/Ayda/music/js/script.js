const getMusic = async () => {
    const response = await axios.get("http://localhost:3000/music");
    const music = response.data;

    let album = document.getElementById('album');
    album.innerHTML = '';
    music.map(music => {
        album.innerHTML += `
            <div class="music-card">
                <img src="${music.pic}">
                <h3>${music.album}</h3>
                <p>${music.artist}</p>
            </div>
        `;
    });

}
getMusic();