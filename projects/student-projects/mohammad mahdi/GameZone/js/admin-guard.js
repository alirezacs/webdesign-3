(() => {
  const ACCOUNT_KEY = "gamezone_local_admin_v1";
  const SESSION_KEY = "gamezone_admin_session_v1";
  const SESSION_MAX_AGE = 12 * 60 * 60 * 1000;

  function readJSON(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  }

  function hasSession() {
    const account = readJSON(ACCOUNT_KEY);
    const session = readJSON(SESSION_KEY);
    if (!account || !session || typeof account.email !== "string" ||
        typeof session.email !== "string" || session.email !== account.email ||
        !Number.isFinite(session.signedInAt)) return false;

    const age = Date.now() - session.signedInAt;
    return age >= 0 && age < SESSION_MAX_AGE;
  }

  window.GameZoneAuth = Object.freeze({ ACCOUNT_KEY, SESSION_KEY, hasSession });
})();
