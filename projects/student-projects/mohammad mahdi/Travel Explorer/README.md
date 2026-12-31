# Travel Explorer

## Run the project

1. Open the `Travel Explorer` folder in VS Code.
2. Run `npm install` once.
3. Run `npm run server` and keep the terminal open.
4. Open `index.html` with Live Server.
5. Open `register.html` to create an admin account, then use `login.html` to sign in.
6. The admin panel is available at `admin.html` after login.

## JSON Server database

The project uses only `data/db.json`. It contains `destinations`, `attractions`, and `users`.

- `http://127.0.0.1:3000/destinations`
- `http://127.0.0.1:3000/attractions`
- `http://127.0.0.1:3000/users`

## Admin panel

The admin form accepts only an image URL (HTTP or HTTPS). Local image paths and file uploads are not accepted. Destinations can be added, edited, searched, and deleted through Axios and JSON Server.

## Security limitation — read before publishing

This remains a front-end learning project, not a production-secure admin system. The browser-side session check and logout improve navigation behavior only; they can be bypassed. JSON Server exposes the `users` and content endpoints without authorization, and passwords in `data/db.json` are stored as plain text. Public registration also allows visitors to create accounts that the current login flow treats as administrators.

Do not publish this version as a real admin panel or expose the JSON Server to the public internet. A production deployment requires server-side authentication, password hashing, protected API routes, and a controlled administrator-creation process.
