// Client-side navigation guard only. This is not server-side authentication.
let adminSession = null;
try {
    adminSession = JSON.parse(localStorage.getItem("adminUser") || "null");
} catch (error) {
    adminSession = null;
}

const SESSION_MAX_AGE = 12 * 60 * 60 * 1000;
const sessionIsValid = adminSession &&
    typeof adminSession.id === "string" &&
    typeof adminSession.username === "string" &&
    Number.isFinite(adminSession.createdAt) &&
    Date.now() - adminSession.createdAt >= 0 &&
    Date.now() - adminSession.createdAt < SESSION_MAX_AGE;

if (!sessionIsValid) {
    localStorage.removeItem("adminUser");
    window.location.replace("login.html");
    throw new Error("A valid admin session is required.");
}

const API_URL = "http://127.0.0.1:3000/destinations";

const form = document.getElementById("destinationForm");
const rows = document.getElementById("destinationRows");
const totalCount = document.getElementById("totalCount");
const formMessage = document.getElementById("formMessage");
const searchInput = document.getElementById("adminSearch");

let destinations = [];

function escapeHTML(value) {
    return String(value || "").replace(/[&<>"']/g, function (char) {
        const characters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return characters[char];
    });
}

function showMessage(message, isError) {
    formMessage.textContent = message;
    formMessage.classList.toggle("error", isError);
    formMessage.classList.toggle("success", !isError);
}

async function loadDestinations() {
    try {
        const response = await axios.get(API_URL);
        destinations = response.data;
        renderRows();
    } catch (error) {
        console.log(error);
        showMessage("Service is unavailable.", true);
    }
}

function renderRows() {
    const term = searchInput.value.trim().toLowerCase();
    const filtered = destinations.filter(function (destination) {
        return String(destination.city || "").toLowerCase().includes(term) ||
            String(destination.country || "").toLowerCase().includes(term) ||
            String(destination.continent || "").toLowerCase().includes(term);
    });

    totalCount.textContent = destinations.length;
    rows.innerHTML = filtered.map(function (destination) {
        return `
            <tr>
                <td class="destination-cell">
                    <img src="${escapeHTML(destination.image)}" alt="" onerror="this.src='img/paris.jpg'">
                    <strong>${escapeHTML(destination.city)}</strong>
                </td>
                <td>${escapeHTML(destination.country)}</td>
                <td><span class="continent-tag">${escapeHTML(destination.continent)}</span></td>
                <td>${escapeHTML(destination.price || "-")}</td>
                <td class="actions">
                    <button class="edit-btn" type="button" onclick="editDestination('${destination.id}')">Edit</button>
                    <button class="delete-btn" type="button" onclick="deleteDestination('${destination.id}')">Delete</button>
                </td>
            </tr>`;
    }).join("");

    document.getElementById("emptyMessage").classList.toggle("hidden", filtered.length !== 0);
}

function getFormData() {
    return {
        city: document.getElementById("city").value.trim(),
        country: document.getElementById("country").value.trim(),
        continent: document.getElementById("continent").value,
        price: document.getElementById("price").value.trim() || "Price unavailable",
        population: document.getElementById("population").value.trim() || "-",
        language: document.getElementById("language").value.trim() || "-",
        bestseason: document.getElementById("bestseason").value.trim() || "-",
        image: document.getElementById("image").value.trim()
    };
}

function isValidImageURL(value) {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
        return false;
    }
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const data = getFormData();
    if (!data.city || !data.country || !data.continent) {
        showMessage("Please complete the required fields.", true);
        return;
    }
    if (!isValidImageURL(data.image)) {
        showMessage("Please enter a valid image URL.", true);
        return;
    }

    const editId = document.getElementById("editId").value;
    try {
        if (editId) {
            await axios.patch(API_URL + "/" + editId, data);
            showMessage("Destination updated successfully.");
        } else {
            await axios.post(API_URL, data);
            showMessage("New destination added successfully.");
        }
        await loadDestinations();
        resetForm();
    } catch (error) {
        console.log(error);
        showMessage("Service is unavailable.", true);
    }
});

function editDestination(id) {
    const destination = destinations.find(function (item) { return String(item.id) === String(id); });
    if (!destination) return;

    document.getElementById("editId").value = destination.id;
    document.getElementById("city").value = destination.city || "";
    document.getElementById("country").value = destination.country || "";
    document.getElementById("continent").value = destination.continent || "";
    document.getElementById("price").value = destination.price || "";
    document.getElementById("population").value = destination.population || "";
    document.getElementById("language").value = destination.language || "";
    document.getElementById("bestseason").value = destination.bestseason || "";
    document.getElementById("image").value = destination.image || "";
    document.getElementById("formTitle").textContent = "Edit destination";
    document.getElementById("saveBtn").textContent = "Save changes";
    document.getElementById("cancelEdit").classList.remove("hidden");
    document.getElementsByClassName("form-panel")[0].scrollIntoView({ behavior: "smooth" });
}

async function deleteDestination(id) {
    const destination = destinations.find(function (item) { return String(item.id) === String(id); });
    if (!destination || !confirm("Delete " + destination.city + ", " + destination.country + "?")) return;

    try {
        await axios.delete(API_URL + "/" + id);
        const savedFavorites = JSON.parse(localStorage.getItem("travelFavorites") || "[]");
        const updatedFavorites = savedFavorites.filter(function (favoriteId) { return String(favoriteId) !== String(id); });
        localStorage.setItem("travelFavorites", JSON.stringify(updatedFavorites));
        if (String(document.getElementById("editId").value) === String(id)) resetForm();
        await loadDestinations();
        showMessage("Destination deleted.");
    } catch (error) {
        console.log(error);
        showMessage("Service is unavailable.", true);
    }
}

function resetForm() {
    form.reset();
    document.getElementById("editId").value = "";
    document.getElementById("formTitle").textContent = "Add a new destination";
    document.getElementById("saveBtn").innerHTML = '<i class="fa-solid fa-plus"></i> Add destination';
    document.getElementById("cancelEdit").classList.add("hidden");
}

document.getElementById("cancelEdit").addEventListener("click", resetForm);
searchInput.addEventListener("input", renderRows);
loadDestinations();


const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("adminUser");
        window.location.replace("login.html");
    });
}
