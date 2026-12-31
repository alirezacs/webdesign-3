const { ACCOUNT_KEY, SESSION_KEY } = window.GameZoneAuth;
const $auth = (selector) => document.querySelector(selector);

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function readAccount() {
  try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY)); }
  catch { return null; }
}

function showMessage(message) {
  const target = $auth("#authMessage");
  if (target) target.textContent = message;
}

const loginForm = $auth("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $auth("#email").value.trim().toLowerCase();
    const password = $auth("#password").value;
    const account = readAccount();
    if (!account || account.email !== email || account.passwordHash !== await hashPassword(password)) {
      showMessage("Email or password is incorrect. If this is the first setup, create the admin account first.");
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email: account.email, signedInAt: Date.now() }));
    window.location.replace("admin.html");
  });
}

const registerForm = $auth("#registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (readAccount()) {
      showMessage("An administrator account is already set up. Please sign in instead.");
      return;
    }
    const name = $auth("#name").value.trim();
    const email = $auth("#email").value.trim().toLowerCase();
    const password = $auth("#password").value;
    const confirmation = $auth("#confirmPassword").value;
    if (password.length < 8) { showMessage("Password must contain at least 8 characters."); return; }
    if (password !== confirmation) { showMessage("The passwords do not match."); return; }
    try {
      const passwordHash = await hashPassword(password);
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ name, email, passwordHash }));
      showMessage("Admin account created. Redirecting to sign in…");
      setTimeout(() => window.location.replace("login.html"), 900);
    } catch (error) {
      showMessage("Secure password hashing is unavailable. Open the project using localhost, not a file URL.");
    }
  });
}
