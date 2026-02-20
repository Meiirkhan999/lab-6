# Lab 6.1 — Student Portal (Multi-Page Application)

## Route structure

Routes are declared with `createBrowserRouter` and rendered by `RouterProvider` in `main.tsx`.

- **Layout route** (`path: "/"`): Renders `Layout`, which contains the shared `<nav>`, `<main>` (with `<Outlet />`), and `<footer>`. All other routes are **children** of this route, so they render inside the layout.
- **Index route** (`index: true`): Renders `Home` at `/`.
- **Courses** (`path: "courses"`): Renders `Courses` at `/courses`.
- **About** (`path: "about"`): Renders `About` at `/about`.
- **Catch-all** (`path: "*"`): Renders `NotFound` for any URL that does not match the above (e.g. `/xyz`).

Navigation uses `NavLink` (from react-router-dom) so that links do not trigger full page reloads; the active page link is styled with the `.active` class.

## Running the app

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (e.g. http://localhost:5173). Try visiting `/`, `/courses`, `/about`, and an unknown path like `/xyz` to see the 404 page.
