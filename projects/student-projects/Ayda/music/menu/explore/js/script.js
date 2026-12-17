const getExplore = async () => {
    const response = await axios.get("http://localhost:3000/exploreSong");
    const exploreSong = response.data;

    let explor = document.getElementById('explor');
    explor.innerHTML = '';
    exploreSong.map(exploreSong => {
        explor.innerHTML += `
           <div class="explore-song">
                <img src="${exploreSong.pic}" alt="${exploreSong.alt}">
                <div class="song-info">
                    <h4>${exploreSong.nameSong}</h4>
                    <p>${exploreSong.artist}</p>
                </div>
                <span class="song-duration">${exploreSong.time}</span>
            </div>
        `;
    });

}
getExplore();