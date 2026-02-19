# Netflix-Style Frontend (React + Vite)

Frontend-only Netflix-style UI with **localStorage auth** and **OMDB** movie search/details.

## Setup

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173/`).

## Features

- **Signup/Login (frontend-only)**: username + password + confirm password
- **Password validation**: confirms match on signup
- **Basic “secure” storage**: stores a salted **SHA-256 hash** (not plaintext) in `localStorage`
- **Persisted session**: stays logged in after refresh
- **Protected routes**: `/home` and `/movie/:imdbID` require login
- **Logout**: clears session and returns to login
- **OMDB integration**:
  - Search by title (`s=...`)
  - Movie details (`i=...&plot=full`)
- **Netflix-style dark theme** + responsive grid
- **Skeleton loading** while fetching movies
- **Spinner** for details page
- **Error handling** for empty/no-results and API errors

## Folder structure

```
src/
  api/
    omdb.js
  auth/
    AuthContext.jsx
    ProtectedRoute.jsx
    authStorage.js
  components/
    Navbar.jsx
    MovieCard.jsx
    MovieGrid.jsx
    SearchBar.jsx
    SkeletonCard.jsx
    Spinner.jsx
  pages/
    Home.jsx
    Login.jsx
    Signup.jsx
    MovieDetails.jsx
    NotFound.jsx
  App.jsx
  main.jsx
  index.css
```

## Notes

- **OMDB key** is embedded in `src/api/omdb.js` for demo purposes.
- This is **not production auth** (no backend). It’s meant for learning/demo.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
