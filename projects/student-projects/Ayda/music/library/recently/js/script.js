const getList = async () => {
    const response = await axios.get("http://localhost:3000/songList");
    const songList = response.data;

    let recentList = document.getElementById('recentList');
    recentList.innerHTML = '';
    songList.map(songList => {
        recentList.innerHTML += `
           <div class="song-row" data-index="0">
                <span class="song-number">${songList.numb}</span>
                    <div class="song-name">
                        <h3>${songList.nSong}</h3>
                        <p>${songList.artist}</p>
                    </div>
                <span class="song-album">${songList.nAlbum}</span>
                <span class="song-duration">${songList.time}</span>
                <button class="song-play">${songList.play}</button>
            </div>
        `;
    });

}
getList();