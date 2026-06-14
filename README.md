# TomFitness

A simple fitness metrics dashboard with a backend API and React frontend.

## Local development

1. Install root and client dependencies:
   ```bash
   npm install
   npm install --prefix client
   ```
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
