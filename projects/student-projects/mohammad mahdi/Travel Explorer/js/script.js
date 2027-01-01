const API_URL = "http://127.0.0.1:3000";

const cardMenu = document.getElementById("card-menu");
const secondCardMenu = document.getElementById("second-card-menu");

let destinations = [];
let attractions = [];
let selectedCategory = "All";
let favorites = [];
let showingFavorites = false;
let searchTerm = "";
let currentSlide = 0;
let sliderTimer;

function escapeHTML(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return characters[char];
    });
}

function updateCategoryCounts() {
    const counts = {
        All: destinations.length,
        Europe: 0,
        Asia: 0,
        America: 0,
        Africa: 0,
        Oceania: 0
    };

    destinations.map(function (destination) {
        if (counts[destination.continent] !== undefined) {
            counts[destination.continent]++;
        }
    });

    document.getElementById("allCount").textContent = counts.All;
    document.getElementById("europeCount").textContent = counts.Europe;
    document.getElementById("asiaCount").textContent = counts.Asia;
    document.getElementById("americaCount").textContent = counts.America;
    document.getElementById("africaCount").textContent = counts.Africa;
    document.getElementById("oceaniaCount").textContent = counts.Oceania;
}

async function loadDestinations() {
    try {
        const response = await axios.get(API_URL + "/destinations");
        destinations = response.data;
        renderDestinations();
        updateCategoryCounts();
    } catch (error) {
        console.log(error);
        cardMenu.innerHTML = '<p class="empty-state">Service is unavailable.</p>';
    }
}

async function loadAttractions() {
    try {
        const response = await axios.get(API_URL + "/attractions");
        attractions = response.data;
        renderAttractions();
    } catch (error) {
        console.log(error);
        secondCardMenu.innerHTML = '<p class="empty-state">Service is unavailable.</p>';
    }
}

function getFilteredDestinations() {
    let filtered = destinations;

    if (showingFavorites) {
        filtered = filtered.filter(function (destination) {
            return favorites.includes(Number(destination.id));
        });
    } else if (selectedCategory !== "All") {
        filtered = filtered.filter(function (destination) {
            return destination.continent === selectedCategory;
        });
    }

    if (searchTerm !== "") {
        filtered = filtered.filter(function (destination) {
            return (
                String(destination.city || "").toLowerCase().includes(searchTerm) ||
                String(destination.country || "").toLowerCase().includes(searchTerm) ||
                String(destination.continent || "").toLowerCase().includes(searchTerm)
            );
        });
    }

    return filtered;
}

function renderDestinations() {
    const filtered = getFilteredDestinations();

    if (filtered.length === 0) {
        if (showingFavorites) {
            cardMenu.innerHTML = '<p class="empty-state">No favorite destinations yet.</p>';
        } else {
            cardMenu.innerHTML = '<p class="empty-state">No destinations found.</p>';
        }
        return;
    }

    cardMenu.innerHTML = filtered.map(function (destination) {
        const id = Number(destination.id);
        let heart = '<i class="fa-regular fa-heart"></i>';
        let likedClass = "";

        if (favorites.includes(id)) {
            heart = '<i class="fa-solid fa-heart"></i>';
            likedClass = "liked";
        }

        return `
            <article class="card">
                <img src="${escapeHTML(destination.image || "img/paris.jpg")}" alt="${escapeHTML(destination.city)}" onerror="this.src='img/paris.jpg'">
                <div class="first-menu">
                    <h3>${escapeHTML(destination.city)}</h3>
                    <p class="country">📍 ${escapeHTML(destination.country)}</p>
                    <p class="stars" aria-label="5 stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></p>
                    <div class="price">${escapeHTML(destination.price || "Price unavailable")}</div>
                </div>
                <div class="second-menu">
                    <p><span class="span-left">Population</span><span>${escapeHTML(destination.population || "-")}</span></p>
                    <p><span class="span-left">Language</span><span>${escapeHTML(destination.language || "-")}</span></p>
                    <p><span class="span-left">Best season</span><span>${escapeHTML(destination.bestseason || "-")}</span></p>
                </div>
                <span class="continent">${escapeHTML(destination.continent)}</span>
                <button class="card-icon ${likedClass}" onclick="toggleFavorite(${id})" aria-label="Toggle favorite">${heart}</button>
                <a href="#" class="details-link" onclick="showDetails(${id}); return false;">View Details <i class="fa-solid fa-arrow-right"></i></a>
            </article>
        `;
    }).join("");
}

function renderAttractions() {
    secondCardMenu.innerHTML = attractions.map(function (attraction) {
        return `
            <article class="card lil-card">
                <img src="${escapeHTML(attraction.img || "img/paris.jpg")}" alt="${escapeHTML(attraction.title)}" onerror="this.src='img/paris.jpg'">
                <div class="title-menu">
                    <h3>${escapeHTML(attraction.title)}</h3>
                    <p>📍 ${escapeHTML(attraction.map)}</p>
                </div>
            </article>
        `;
    }).join("");
}

function loadFavorites() {
    try {
        const savedFavorites = JSON.parse(localStorage.getItem("travelFavorites") || "[]");

        if (Array.isArray(savedFavorites)) {
            favorites = savedFavorites.map(Number);
        } else {
            favorites = [];
        }
    } catch (error) {
        favorites = [];
    }
}

function toggleFavorite(id) {
    id = Number(id);

    if (favorites.includes(id)) {
        favorites = favorites.filter(function (favoriteId) {
            return favoriteId !== id;
        });
    } else {
        favorites.push(id);
    }

    localStorage.setItem("travelFavorites", JSON.stringify(favorites));
    renderDestinations();
}

function showDetails(id) {
    const destination = destinations.find(function (item) {
        return Number(item.id) === Number(id);
    });

    if (!destination) {
        return;
    }

    alert(
        "City: " + destination.city +
        "\nCountry: " + destination.country +
        "\nContinent: " + destination.continent +
        "\nPrice: " + (destination.price || "-") +
        "\nPopulation: " + (destination.population || "-") +
        "\nLanguage: " + (destination.language || "-") +
        "\nBest Season: " + (destination.bestseason || "-")
    );
}

const categoryButtons = document.getElementsByClassName("category");

for (let i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].addEventListener("click", function () {
        for (let j = 0; j < categoryButtons.length; j++) {
            categoryButtons[j].classList.remove("active");
        }

        this.classList.add("active");
        selectedCategory = this.getAttribute("data-category") || "All";
        showingFavorites = false;
        searchTerm = "";
        renderDestinations();
    });
}

document.getElementById("favoritesBtn").addEventListener("click", function () {
    showingFavorites = true;
    selectedCategory = "All";
    searchTerm = "";

    for (let i = 0; i < categoryButtons.length; i++) {
        categoryButtons[i].classList.remove("active");
    }

    document.getElementById("allCategory").classList.add("active");
    renderDestinations();
});

document.getElementById("searchBtn").addEventListener("click", function () {
    const search = prompt("Search by city, country or continent:");

    if (search === null) {
        return;
    }

    searchTerm = search.trim().toLowerCase();
    showingFavorites = false;
    selectedCategory = "All";

    for (let i = 0; i < categoryButtons.length; i++) {
        categoryButtons[i].classList.remove("active");
    }

    document.getElementById("allCategory").classList.add("active");
    renderDestinations();
});

const slides = document.getElementsByClassName("slide");
const indicators = document.getElementById("indicators").getElementsByTagName("button");

function showSlide(index) {
    if (slides.length === 0) {
        return;
    }

    currentSlide = index;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        indicators[i].classList.remove("active");
    }

    slides[currentSlide].classList.add("active");
    indicators[currentSlide].classList.add("active");
}

function restartSlider() {
    clearInterval(sliderTimer);

    if (slides.length > 1) {
        sliderTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }
}

document.getElementById("nextSlide").addEventListener("click", function () {
    showSlide(currentSlide + 1);
    restartSlider();
});

document.getElementById("prevSlide").addEventListener("click", function () {
    showSlide(currentSlide - 1);
    restartSlider();
});

for (let i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener("click", function () {
        showSlide(Number(this.getAttribute("data-slide")));
        restartSlider();
    });
}

restartSlider();

document.getElementById("menuBtn").addEventListener("click", function () {
    document.getElementById("navLinks").classList.toggle("show");
});

document.getElementById("newsletterForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("emailInput").value.trim();

    if (email === "") {
        return;
    }

    document.getElementById("newsletterMessage").textContent = "Thank you for subscribing!";
    console.log("Newsletter email:", email);
    this.reset();
});

loadFavorites();
loadDestinations();
loadAttractions();
