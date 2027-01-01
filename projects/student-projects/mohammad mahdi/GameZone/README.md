# GameZone

## Run locally

1. Install Node.js.
2. In this folder run `npm install`.
3. Start the API in a terminal: `npm run server`
4. Start the website in a second terminal: `npm run start`
5. Open `http://localhost:8080`.

- Website: `http://localhost:8080`
- Admin sign-in: `http://localhost:8080/login.html`
- First-time admin setup: `http://localhost:8080/register.html`
- Admin panel: `http://localhost:8080/admin.html`
- API: `http://localhost:3000/games`

## Admin access

Create the administrator account once from the registration page. After that, registration is disabled and the admin panel requires sign-in. The password is stored as a SHA-256 hash in this browser's local storage, and a local session (valid for 12 hours) is required to open the admin panel. The admin page checks the session in the document head before rendering and checks it again before loading admin features.

**Local-project limitation:** this is client-side protection for a local demo, not production-grade security. Anyone with access to the same browser profile or developer tools can alter local storage. Do not expose this project publicly without server-side authentication and authorization.

## Images

The two large images on the home page and the default game cover are stored locally in `img/` to avoid third-party image-host blocking. The admin game form still accepts an image address in the image field; uploaded image files are not used.

## Project structure

- `index.html` — public site
- `admin.html` — protected admin panel
- `login.html`, `register.html` — separate authentication pages
- `style/` — site, admin and authentication styles
- `js/` — storefront, admin and authentication scripts
- `img/` — local SVG artwork
- `data/db.json` — JSON Server data
