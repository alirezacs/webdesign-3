const API_URL = "http://localhost:3000/games";
const FAVORITES_KEY = "gamezone_favorites_v1";
const THEME_KEY = "gamezone_theme_v1";

let games = [];
let favorites = loadFavorites();
let currentView = "grid";
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const grid = $("#gameGrid");
const searchInput = $("#searchInput");
const genreFilter = $("#genreFilter");
const platformFilter = $("#platformFilter");
const sortFilter = $("#sortFilter");

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  updateLibrary();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function populateFilters() {
  const genres = [...new Set(games.map((game) => game.genre))].sort();

  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.append(option);
  });

  const chips = ["All", ...genres];
  $("#genreChips").innerHTML = chips.map((genre, index) => `
    <button class="chip ${index === 0 ? "active" : ""}"
      data-genre="${index === 0 ? "all" : escapeHTML(genre)}">
      ${escapeHTML(genre)}
    </button>
  `).join("");
}

function getFilteredGames() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const platform = platformFilter.value;

  const result = games.filter((game) => {
    const matchesGenre = genre === "all" || game.genre === genre;
    const matchesPlatform = platform === "all" || game.platforms.includes(platform);
    const searchableText = [
      game.title,
      game.genre,
      game.developer,
      game.tag,
      ...game.platforms,
    ].join(" ").toLowerCase();

    return matchesGenre && matchesPlatform && (!query || searchableText.includes(query));
  });

  if (sortFilter.value === "rating") result.sort((a, b) => b.rating - a.rating);
  if (sortFilter.value === "name") result.sort((a, b) => a.title.localeCompare(b.title));
  if (sortFilter.value === "year") result.sort((a, b) => b.year - a.year);
  if (sortFilter.value === "featured") result.sort((a, b) => a.featured - b.featured);

  return result;
}

function cardHTML(game) {
  const isSaved = favorites.includes(game.id);
  const fallbackImage = "img/game-cover.svg";

  return `
    <article class="game-card" data-id="${game.id}">
      <div class="game-cover" data-details="${game.id}">
        <img src="${escapeHTML(game.image)}" alt="${escapeHTML(game.title)} cover art"
          loading="lazy" onerror="this.src='${fallbackImage}'">
        <div class="cover-overlay"></div>
        <span class="game-badge">${escapeHTML(game.tag)}</span>
        <button class="favorite-btn ${isSaved ? "saved" : ""}" data-fav="${game.id}"
          aria-label="Toggle favorite">${isSaved ? "♥" : "♡"}</button>
        <span class="cover-rating"><span>★</span> ${Number(game.rating).toFixed(1)}</span>
      </div>
      <div class="game-info">
        <div class="game-meta">
          <span>${escapeHTML(game.genre.toUpperCase())}</span>
          <span>${game.year}</span>
        </div>
        <h3 data-details="${game.id}">${escapeHTML(game.title)}</h3>
        <div class="game-tags">
          <span>${escapeHTML(game.platforms.slice(0, 2).join(" / "))}</span>
          <span>${escapeHTML(game.mode.split(" / ")[0])}</span>
        </div>
        <div class="card-bottom">
          <span class="platforms">${escapeHTML(game.developer)}</span>
          <button class="details-btn" data-details="${game.id}">VIEW DETAILS ↗</button>
        </div>
      </div>
    </article>
  `;
}

function renderGames() {
  const result = getFilteredGames();
  grid.classList.toggle("list-view", currentView === "list");
  grid.innerHTML = result.map(cardHTML).join("");
  $("#resultCount").textContent = `Showing ${result.length} of ${games.length} games`;
  $("#emptyState").classList.toggle("hidden", result.length !== 0);
  grid.classList.toggle("hidden", result.length === 0);
}

function updateLibrary() {
  $("#navFavCount").textContent = favorites.length;
  $("#libraryTotal").textContent = favorites.length;

  const savedGames = games.filter((game) => favorites.includes(game.id));
  $("#libraryPanel").innerHTML = savedGames.length
    ? `<div class="library-grid">${savedGames.map(cardHTML).join("")}</div>`
    : `<div class="library-empty">
        <span>♡</span><h3>Your library is waiting</h3>
        <p>Tap the heart on any game to save it here.</p>
        <a href="#catalog" class="text-link">Browse the collection ↗</a>
      </div>`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function toggleFavorite(id) {
  const game = games.find((item) => item.id === id);
  if (!game) return;

  if (favorites.includes(id)) {
    favorites = favorites.filter((favoriteId) => favoriteId !== id);
    showToast(`${game.title} removed from your library`);
  } else {
    favorites.push(id);
    showToast(`${game.title} added to your library`);
  }

  saveFavorites();
  renderGames();
}

function openDetails(id) {
  const game = games.find((item) => item.id === id);
  if (!game) return;

  $("#modalContent").innerHTML = `
    <div class="modal-hero"><img src="${escapeHTML(game.image)}" alt="${escapeHTML(game.title)}"></div>
    <div class="modal-body">
      <span class="modal-kicker">${escapeHTML(game.tag)} · ${escapeHTML(game.genre.toUpperCase())}</span>
      <h2 id="modalTitle">${escapeHTML(game.title)}</h2>
      <p class="modal-desc">${escapeHTML(game.description)}</p>
      <div class="detail-stats">
        <div class="detail-stat"><small>COMMUNITY SCORE</small><b>★ ${Number(game.rating).toFixed(1)} / 10</b></div>
        <div class="detail-stat"><small>RELEASE YEAR</small><b>${game.year}</b></div>
        <div class="detail-stat"><small>DEVELOPER</small><b>${escapeHTML(game.developer)}</b></div>
        <div class="detail-stat"><small>GAME MODE</small><b>${escapeHTML(game.mode)}</b></div>
      </div>
      <div class="detail-stat" style="margin-bottom:17px">
        <small>AVAILABLE PLATFORMS</small>
        <b>${escapeHTML(game.platforms.join(" · "))}</b>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" data-fav="${game.id}">
          ${favorites.includes(game.id) ? "♥ Saved to library" : "♡ Add to library"}
        </button>
        <button class="btn btn-ghost" id="modalCloseSecondary">Close</button>
      </div>
    </div>
  `;

  $("#gameModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("#gameModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function resetFilters() {
  searchInput.value = "";
  genreFilter.value = "all";
  platformFilter.value = "all";
  sortFilter.value = "featured";
  $("#genreChips").querySelectorAll(".chip").forEach((chip, index) => {
    chip.classList.toggle("active", index === 0);
  });
  renderGames();
}

function setGenre(genre) {
  genreFilter.value = genre;
  $("#genreChips").querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.genre === genre);
  });
  renderGames();
}

async function loadGames() {
  try {
    const response = await axios.get(API_URL);
    games = response.data;
    populateFilters();
    renderGames();
    updateLibrary();
    $("#year").textContent = new Date().getFullYear();
    $("#statGames").textContent = `${games.length}+`;
    $("#statGenres").textContent = new Set(games.map((game) => game.genre)).size;
  } catch (error) {
    console.error("Could not load games:", error);
    $("#gameGrid").innerHTML = '<p class="api-error">Could not load games. Start JSON Server with <code>npm run server</code>.</p>';
  }
}

searchInput.addEventListener("input", renderGames);
platformFilter.addEventListener("change", renderGames);
sortFilter.addEventListener("change", renderGames);
genreFilter.addEventListener("change", () => setGenre(genreFilter.value));

$("#genreChips").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-genre]");
  if (chip) setGenre(chip.dataset.genre);
});

$("#clearFilters").addEventListener("click", resetFilters);
$("#emptyReset").addEventListener("click", resetFilters);

document.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-fav]");
  if (favoriteButton) {
    event.preventDefault();
    event.stopPropagation();
    const id = Number(favoriteButton.dataset.fav);
    toggleFavorite(id);
    if (!$("#gameModal").classList.contains("hidden")) openDetails(id);
    return;
  }

  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) {
    openDetails(Number(detailsButton.dataset.details));
    return;
  }

  if (["modalClose", "modalCloseSecondary", "gameModal"].includes(event.target.id)) {
    closeModal();
  }
});

$("#modalClose").addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (event.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

$("#gridView").addEventListener("click", () => {
  currentView = "grid";
  $("#gridView").classList.add("active");
  $("#listView").classList.remove("active");
  renderGames();
});

$("#listView").addEventListener("click", () => {
  currentView = "list";
  $("#listView").classList.add("active");
  $("#gridView").classList.remove("active");
  renderGames();
});

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  const theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, theme);
});

if (localStorage.getItem(THEME_KEY) === "light") {
  document.body.classList.add("light");
}

$("#surpriseBtn").addEventListener("click", () => {
  const availableGames = games.filter((game) => !favorites.includes(game.id));
  const pool = availableGames.length ? availableGames : games;
  if (pool.length) openDetails(pool[Math.floor(Math.random() * pool.length)].id);
});

$("#mobileMenu").addEventListener("click", () => $(".main-nav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    $(".main-nav").classList.remove("open");
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

$("#profileButton").addEventListener("click", () => showToast("Welcome to GameZone, Player!"));

loadGames();
