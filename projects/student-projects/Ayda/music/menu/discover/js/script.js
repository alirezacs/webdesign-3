const getTerend = async () => {
    const response = await axios.get("http://localhost:3000/trendingAlbums");
    const trendingAlbums = response.data;

    let terend = document.getElementById('terend');
    terend.innerHTML = '';
    trendingAlbums.map(trendingAlbums => {
        terend.innerHTML += `
           <article class="discover-album">
            <img src="${trendingAlbums.pic}" alt="${trendingAlbums.alt}">

            <h3>${trendingAlbums.nameSong}</h3>
            <p>${trendingAlbums.artist}</p>
            </article>
        `;
    });

}
getTerend();

const getPopular = async () => {
    const response = await axios.get("http://localhost:3000/popularer");
    const popularer = response.data;

    let popular = document.getElementById('popular');
    popular.innerHTML = '';
    popularer.map(popularer => {
        popular.innerHTML += `
           <article class="discover-artist">
                <img src="${popularer.pic}" alt="${popularer.alt}">
                <h3>${popularer.artist}</h3>
                <p>${popularer.p}</p>
            </article>
        `;
    });

}
getPopular();


const getRelease = async () => {
    const response = await axios.get("http://localhost:3000/newReleases");
    const newReleases = response.data;

    let releases = document.getElementById('releases');
    releases.innerHTML = '';
    newReleases.map(newReleases => {
        releases.innerHTML += `
           <img src="${newReleases.pic}" alt="${newReleases.alt}">
                <div class="release-info">
                    <span>${newReleases.release}</span>
                    <h3>${newReleases.album}</h3>
                    <p>${newReleases.artist}</p>
                </div>
                <span class="release-tag">${newReleases.tag}</span>
        `;
    });

}
getRelease();