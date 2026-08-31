# Local Events — Frontend

This is a small React + TypeScript frontend for managing and discovering local events (concerts, workshops, sports, etc.). It consumes a REST API and was built as a lightweight client with no global state library.

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS for utility-first styling
- react-router-dom for routing
- Native `fetch` wrapped by a small `request<T>` helper (no extra HTTP libraries)

## Quick start

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The API base URL is referenced from `src/service/Request.ts` — make sure your backend is running (commonly `http://localhost:3000`).

## Project structure

```
src/
├── components/    # UI pieces: Navbar, EventForm, FavoriteButton, etc.
├── pages/         # Route-level pages (Events, Categories, Favorites, Auth)
├── hooks/         # useFetch and useMutation small hooks
├── Context/       # AuthContext (session, login, register, logout)
├── service/       # request<T>, token storage, error utils
├── types/         # domain types (Event, Category, User, Auth)
└── App.css        # global Tailwind + custom styles
```

## Key design decisions

- `fetch` instead of Axios: a single `request<T>` wrapper handles Authorization headers, error normalization and automatic session cleanup on 401. See `src/service/Request.ts`.
- No global state library: `AuthContext` plus localized hooks (`useFetch`, `useMutation`) keep the code simple and explicit.
- Routing keeps filters in the URL (via `useSearchParams`) so pages are shareable and reload-safe.

## Styling notes

- The global styles live in `src/App.css`. I added a `soft-panel` utility and a warm accent palette (orange/amber) to make the UI feel like an events platform. Update `src/App.css` to tweak visual identity.

## API integration

- Authentication stores the access token in `localStorage` and `AuthContext` restores the session on page load by calling `GET /users/me`.
- `useFetch<T>` is used for GET requests and `useMutation<T>` for POST/PATCH/DELETE; both expose `loading` and `error` so components can render consistent UIs.

## What I changed (recent updates)

- Improved visual style across the app (`src/App.css`, hero, cards, buttons).
- Reworked event forms: replaced old `stock` field with `capacity`, added `date` and `location` fields, and converted the date to ISO before sending.
- Styled pages: register, categories, favorites, category detail, favorite detail, event detail and event create/edit pages.
- Added `FavoriteDetailPage` and wired `/favorites/:id` route.
- Fixed login flow to await backend validation before redirecting.

## Troubleshooting

- If authentication fails on startup, check `localStorage` for `accessToken` and ensure the API accepts it. The helper `src/service/TokenStorage.ts` manages the storage.
- If Tailwind styles are not applied, ensure `src/App.css` is imported in `src/main.tsx` (it is by default in this repo).

## Running and testing

Start development server:

```bash
npm run dev
```

Build production bundle:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Notes / limitations

- No refresh token handling (backend must provide long-lived access tokens for session persistence).
- No automated tests included.
- Styling choices are opinionated; change `src/App.css` and the Tailwind config to adjust.

---

If you want, I can also add a short development note explaining how to point the frontend at a different API URL or add environment variables for the API base. Would you like that included?

## Link del Front-end
 - https://github.com/Isac-Coder/Prueva-Desempe-o-TS.git

## Link del Back-end
  - https://github.com/Isac-Coder/plancity-api-back.git
