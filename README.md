# Kinodoom

A movie and TV ratings hub built with Next.js and React. Browse titles, compare IMDb, Rotten Tomatoes and community ratings, sort and filter, and leave star reviews.

Live site: https://kinodoom.netlify.app

## Features
- Home page with an auto-switching "Now Trending" slider
- Movies page with sorting (IMDb, Rotten Tomatoes, community) and category filter
- Dynamic movie page (`/movies/[id]`) with genres, ratings and reviews
- Manage page with CRUD (add, update, delete movies)
- Star review form
- error.jsx, loading.jsx and not-found.jsx pages

## Run locally
1. `npm install`
2. Create a `.env.local` file in the main folder with: `API_BASE_URL=http://localhost:3000`
3. `npm run dev`

## Notes
- Data is stored in `src/lib/products/db.json`. CRUD and reviews save locally; on the hosted site the file system is read-only, so changes are not saved there.
- The Manage page has no login and is open for demo purposes.