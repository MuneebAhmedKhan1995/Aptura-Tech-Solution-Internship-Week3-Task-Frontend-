# Copilot Instructions

## Project
- This is an ERP frontend built with React 19, JavaScript/JSX, and Vite.
- Client-side routes are composed in `src/App.jsx`. Authenticated pages are nested under `PrivateRoute` and the shared `Layout`.
- Feature components are grouped under `src/components/` by domain: admin, auth, dashboard, employees, inventory, logs, reports, and sales.
- Redux Toolkit state is organized into `src/redux/slices/`, `src/redux/actions/`, and `src/redux/reducers/`. The store uses Redux Persist and currently persists only `auth`.
- Global styles are loaded from `src/styles/global.css`; app-level styles are in `src/App.css` and `src/index.css`.

## Working Conventions
- Keep changes focused and follow the existing JavaScript, JSX, Redux, routing, and CSS patterns. Avoid introducing TypeScript or new dependencies unless the task needs them.
- For a new feature, keep its UI with the matching domain under `src/components/`, and update routing in `src/App.jsx` only when a route is required.
- Keep state changes in the relevant Redux slice and asynchronous workflows in the matching action module; inspect neighboring feature implementations before changing their structure.
- Preserve existing authentication and permission checks when changing protected pages or admin features.
- The React Compiler is enabled through the Vite config. Avoid unnecessary manual memoization.

## Commands
- `npm run dev` starts the Vite development server.
- `npm run lint` runs Oxlint.
- `npm run build` creates the production build.
- There is no test script currently defined in `package.json`.