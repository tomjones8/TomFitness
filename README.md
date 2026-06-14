# TomFitness

A simple fitness metrics dashboard with a backend API and React frontend.

## Local development

1. Install all dependencies and build the client:
   ```bash
   npm install
   ```
   The root install will also install client dependencies and build the frontend.
2. Start both backend and frontend:
   ```bash
   npm run dev
   ```
3. Open the site at `http://localhost:5173`.

## Production

- Build the frontend:
  ```bash
  npm run build
  ```
- Start the server:
  ```bash
  npm start
  ```

## Deployment

This app can deploy on free or low-cost hosts such as:
- Vercel (frontend + API can be hosted separately)
- Railway (Node backend + SQLite file storage)
- Render (free tier for static and backend services)

If you want, I can also add a deployment-ready configuration for Vercel or Railway.

Render deployment
-----------------

This project includes a `render.yaml` manifest to deploy the full-stack app on Render. The backend serves the React production build from `client/dist` so a single Web Service can host both.

Quick steps to deploy to Render:

1. Push this repository to GitHub (see above).
2. On Render, create a new service and choose "Web Service" → "Connect a repository".
3. Select the `TomFitness` repo and the `main` branch.
4. Use these settings:
  - **Build Command:** `npm install` (root `postinstall` will build the client)
  - **Start Command:** `npm start`
  - **Environment:** `Node`
5. Deploy and watch the build logs on Render. The service will be available at a Render URL.

Notes and caveats
- The app currently uses SQLite (`server/fitness.db`). Render provides a writable filesystem for your service, but for production reliability and scaling, consider migrating to a managed DB (Postgres) and update `server/db.js` accordingly.
- If you want, I can add a Render Postgres migration example and update the API to use Postgres instead.
