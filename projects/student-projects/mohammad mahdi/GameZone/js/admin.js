if (!window.GameZoneAuth || !window.GameZoneAuth.hasSession()) {
  window.location.replace("login.html");
  throw new Error("Admin access requires a valid local session.");
}

const API_URL = "http://localhost:3000/games";
const $ = (selector) => document.querySelector(selector);
const form = $("#gameForm");
const fields = ["title", "genre", "year", "rating", "featured", "platforms", "image", "tag", "developer", "mode", "description"];
let games = [];
let toastTimer;

function notify(message) {
  const toast = $("#adminToast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function renderGames() {
  const query = $("#adminSearch").value.trim().toLowerCase();
  const filtered = games.filter((game) => `${game.title} ${game.genre} ${game.developer}`.toLowerCase().includes(query));
  $("#gameTotal").textContent = games.length;
  $("#adminGameList").innerHTML = filtered.length ? filtered.map((game) => `
    <article class="admin-game-row">
      <img src="${escapeHTML(game.image)}" alt="${escapeHTML(game.title)} cover" onerror="this.src='img/game-cover.svg'">
      <div class="admin-game-copy"><h3>${escapeHTML(game.title)}</h3><p>${escapeHTML(game.genre)} · ${game.year} · ★ ${Number(game.rating).toFixed(1)}</p></div>
      <div class="admin-row-actions"><button type="button" class="admin-edit" data-edit="${game.id}">Edit</button><button type="button" class="admin-delete" data-delete="${game.id}">Delete</button></div>
    </article>`).join("") : '<p class="admin-empty">No games found.</p>';
}

async function loadGames() {
  try {
    const { data } = await axios.get(API_URL);
    games = data;
    renderGames();
  } catch (error) {
    $("#adminGameList").innerHTML = '<p class="admin-empty">Unable to connect to JSON Server. Run <code>npm run server</code>.</p>';
  }
}

function getFormData() {
  const game = {};
  fields.forEach((field) => { game[field] = $("#" + field).value.trim(); });
  game.year = Number(game.year);
  game.rating = Number(game.rating);
  game.featured = Number(game.featured);
  game.platforms = game.platforms.split(",").map((platform) => platform.trim()).filter(Boolean);
  return game;
}

function resetForm() {
  form.reset();
  $("#gameId").value = "";
  $("#formTitle").textContent = "Add a game";
  $("#saveGame").innerHTML = 'Add game <span>＋</span>';
  $("#cancelEdit").classList.add("hidden");
  $("#featured").value = Math.max(1, games.length + 1);
}

function startEditing(id) {
  const game = games.find((item) => String(item.id) === String(id));
  if (!game) return;
  $("#gameId").value = game.id;
  fields.forEach((field) => { $("#" + field).value = field === "platforms" ? game.platforms.join(", ") : game[field]; });
  $("#formTitle").textContent = "Edit game";
  $("#saveGame").innerHTML = 'Save changes <span>✓</span>';
  $("#cancelEdit").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const game = getFormData();
  if (!/^https?:\/\//i.test(game.image)) {
    $("#image").setCustomValidity("Enter a valid http or https image URL.");
    $("#image").reportValidity();
    return;
  }
  $("#image").setCustomValidity("");
  const id = $("#gameId").value;
  try {
    if (id) {
      await axios.put(`${API_URL}/${id}`, { ...game, id: Number(id) });
      notify("Game updated successfully.");
    } else {
      await axios.post(API_URL, game);
      notify("Game added successfully.");
    }
    resetForm();
    await loadGames();
  } catch (error) {
    notify("Could not save game. Check JSON Server.");
  }
});

$("#adminGameList").addEventListener("click", async (event) => {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");
  if (editButton) startEditing(editButton.dataset.edit);
  if (deleteButton) {
    const id = deleteButton.dataset.delete;
    const game = games.find((item) => String(item.id) === String(id));
    if (!game || !window.confirm(`Delete “${game.title}”?`)) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      notify("Game deleted.");
      if ($("#gameId").value === String(id)) resetForm();
      await loadGames();
    } catch (error) {
      notify("Could not delete game. Check JSON Server.");
    }
  }
});

$("#cancelEdit").addEventListener("click", resetForm);
$("#adminSearch").addEventListener("input", renderGames);
loadGames();

const logoutButton = document.querySelector("#logoutButton");
if (logoutButton) {
  logoutButton.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem(window.GameZoneAuth.SESSION_KEY);
    window.location.replace("login.html");
  });
}
