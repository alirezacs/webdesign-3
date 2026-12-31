const getLiked = async () => {
    const response = await axios.get("http://localhost:3000/likedSong");
    const likedSong = response.data;

    let likedS = document.getElementById('likedS');
    likedS.innerHTML = '';
    likedSong.map(likedSong => {
        likedS.innerHTML += `
           <div class="liked-row">
                <span class="track-number">${likedSong.numb}</span>
                    <div class="track-info">
                    <div class="track-cover cover-five">${likedSong.cover}</div>
                    <div>
                        <h3>${likedSong.nSong}</h3>
                        <p>${likedSong.artist}</p>
                    </div>
                    </div>
                <span class="track-album">${likedSong.nAlbum}</span>
                <span class="track-added">${likedSong.added}</span>
                <span class="heart-icon">${likedSong.heart}</span>
            </div>
        `;
    });

}
getLiked();