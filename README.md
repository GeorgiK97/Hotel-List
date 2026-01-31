# Hotels Project

## Project Overview
This is a small full-stack example project that provides a simple hotels listing API and a static frontend to view hotels and manage wishes/favorites. It demonstrates serving JSON data from a Node.js + Express backend and consuming that API from a vanilla JavaScript frontend.

## Features
- REST endpoint to list hotels and filter by city
- Static frontend pages for browsing hotels and managing favorites/wishlist
- Simple CORS-enabled API for local development

## Tech Stack
- Backend: Node.js with Express
- Data storage: JSON file (`hotels.json`) used as a lightweight data source
- Frontend: Plain HTML, CSS, and JavaScript (no framework)

## Project Structure
- Hotels/backend: contains `server.js`, `hotels.json`, and `package.json`
- Hotels/frontend: contains HTML, CSS, and JS frontend assets

Key files:
- [Hotels/backend/server.js](Hotels/backend/server.js) - Express API server
- [Hotels/backend/hotels.json](Hotels/backend/hotels.json) - sample hotels data
- [Hotels/frontend/index.html](Hotels/frontend/index.html) - main frontend page

## API
GET /api/hotels
- Returns the full list of hotels from `hotels.json`.
- Supports optional query parameter `city` to filter results by city, e.g. `/api/hotels?city=London`.
- The server listens on port 5000 by default.

Example response:
```json
[
  {
    "id": 1,
    "name": "Sample Hotel",
    "city": "Example City",
    "price": 100
  }
]
```

## Running Locally
1. Install dependencies for the backend:

```bash
cd Hotels/backend
npm install
```

2. Start the backend server:

```bash
node server.js
```

The API will be available at `http://localhost:5000/api/hotels`.

3. Open the frontend by opening `Hotels/frontend/index.html` in a browser. The frontend fetches the API from `http://localhost:5000`.

Note: The backend package.json includes dependencies but may not include start scripts; run `node server.js` directly if no script is present.

## Notes & Further Improvements
- This project uses a static JSON file as a data source; for production use, replace it with a database (e.g., SQLite, MongoDB, or PostgreSQL).
- Add CORS configuration and environment-based settings for improved security and flexibility.
- Add build tooling or a simple static server (e.g., `serve` or `http-server`) if you want the frontend served from an HTTP server rather than opened directly in the browser.

## License
This repository is provided as an example for learning and interviewing purposes.
