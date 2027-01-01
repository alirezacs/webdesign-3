# Xiaomi Global — Front-end project

A static front-end recreation of a Xiaomi-style product website.

## Requirements
- Node.js and npm
- A local development server (for example, the VS Code Live Server extension)

## Run locally
1. Open this project folder in VS Code.
2. Install the front-end dependencies:
   ```bash
   npm install
   ```
3. Start `index.html` with VS Code Live Server.

The page loads Swiper, Font Awesome and MiSans from `node_modules`, so run `npm install` before opening the page.

## Notes
- The search panel filters the site's available navigation and section labels locally.
- The newsletter form is a front-end demo only. It does not send or store email addresses; connect a newsletter provider or backend before using it in production.
- Account links currently lead to the Support section. There is no authentication or account backend in this project.
- `node_modules/`, local environment files and editor-specific files are excluded by `.gitignore`.
