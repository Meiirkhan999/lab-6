# Lab 6.2 — Student Portal (Route Parameters & Dynamic Pages)

## useParams vs useSearchParams

- **useParams**: Returns an object of key/value pairs for **dynamic URL segments** (path parameters). For example, the route `/courses/:id` has a segment `id`; when you visit `/courses/3`, `useParams()` returns `{ id: "3" }`. Use URL params for **resource identity** (e.g. which course, which user). They are part of the path and required to identify the page.

- **useSearchParams**: Returns the **query string** as a `URLSearchParams` object. For example, for `/courses?sort=desc`, you call `searchParams.get("sort")` to get `"desc"`. Use query params for **optional state** that does not define the resource: sorting, filtering, pagination, etc. The same page can be shown with different query strings.

**When to use which:**

- **URL params** (useParams): When the value is required to know *which* resource to show (e.g. course ID, user ID). The URL path describes the resource.
- **Query params** (useSearchParams): When the value is optional or only changes view options (e.g. `?sort=asc`, `?page=2`). The same route can handle many query combinations.

## Route structure (extended from Lab 6.1)

- All Lab 6.1 routes remain. In addition:
- **Dynamic route** `courses/:id`: Renders `CourseDetail`. A **loader** runs before the component and calls `getCourseById(Number(params.id))`. If the course is missing, the loader throws and **errorElement** (`CourseError`) is shown. The component uses `useLoaderData()` to get `{ course }` and `useParams()` to get the route `id`.
- **Courses page**: Uses `useSearchParams()` to read `?sort=asc` or `?sort=desc`. A "Sort" button toggles the param and the list is sorted by title accordingly. **Search functionality** filters courses by title or instructor. Each course is a `Link` to `/courses/{id}` (template literal for the dynamic segment).
- **Students page**: Similar to Courses, with `?sort=asc|desc` for sorting by name. **Search functionality** filters by name, major, or email. Links to `/students/{id}`.
- **Dynamic route** `students/:id`: Renders `StudentDetail` with loader and error handling.
- **Theme Toggle**: Button in navigation to switch between dark/light themes using CSS custom properties.

## Running the app

```bash
npm install
npm run dev
```

- Open `/courses` and use the Sort button: URL should switch between `?sort=asc` and `?sort=desc`, list order should change. Try the search box to filter courses.
- Click a course to go to `/courses/:id`; detail page should show without full page reload.
- Open `/courses/999` (invalid ID) to see the "Course not found" error element.
- Similarly, visit `/students` for student list with search and sorting, `/students/:id` for details, `/students/999` for error.
- Use the theme toggle button (☀️/🌙) in the navigation to switch between dark and light modes.
