# KeenKeeper

KeenKeeper is a React + Vite app for tracking and keeping close the people that matter most. The app is built with JavaScript, Tailwind CSS, `react-router-dom`, and `lucide-react` icons.

Its a assignment that a tech lead gave me to create in an hour and i completed.

## Loader

The app includes a reusable loader component in [src/components/Loader.jsx](src/components/Loader.jsx).

- It uses the green theme color `#244D3F`.
- It is shown as the global fallback while routed pages are being lazy-loaded.
- The loader styling lives in [src/components/Loader.css](src/components/Loader.css).

## Dependencies

Installed packages used in this project:

- `react` and `react-dom` - UI runtime
- `vite` - development server and build tool
- `react-router-dom` - routing
- `tailwindcss` - utility-first styling
- `@tailwindcss/vite` - Tailwind integration for Vite
- `lucide-react` - icon library
- `eslint` and related ESLint plugins - linting

## Routing

The app uses a nested router setup in [src/App.jsx](src/App.jsx).

Current routes:

- `/` - Home page with the dashboard and friend cards
- `/friend/:friendId` - Friend details page for the selected friend
- `/timeline` - Placeholder page for now
- `/stats` - Placeholder page for now

The Home page cards link to the Friend Details page by passing the friend id in the URL. The details page reads that id and loads the matching friend from the shared data file.

## Layout Structure

The main application shell is in [src/layout/MainLayout.jsx](src/layout/MainLayout.jsx).

Layout flow:

- Navbar at the top
- Page content rendered through the router outlet
- Footer at the bottom

This keeps the app structure consistent across all routes.

## Components

Shared UI components live in [src/components](src/components).

- [Navbar.jsx](src/components/Navbar.jsx) - top navigation bar
- [footer.jsx](src/components/footer.jsx) - footer section with logo, text, and social links
- [Container.jsx](src/components/Container.jsx) - reusable width and centering wrapper

The `Container` component is used to keep page content aligned with the same max width and horizontal padding.

## Pages

Pages live in [src/pages](src/pages).

- [Home.jsx](src/pages/Home.jsx) - main landing page showing the dashboard summary cards and the friend grid
- [FriendDetails.jsx](src/pages/FriendDetails.jsx) - detailed view for one selected friend
- [Timeline.jsx](src/pages/Timeline.jsx) - not fully implemented yet
- [Stats.jsx](src/pages/Stats.jsx) - not fully implemented yet

## Page Flow

1. The app opens on the Home page.
2. Home shows the summary cards and the list of friends.
3. Clicking a friend card navigates to `/friend/:friendId`.
4. FriendDetails reads the clicked friend id from the route and displays that person's information.
5. Navbar links can still navigate to Home, Timeline, and Stats.

## Current Working Status

Working:

- Home page
- Friend details routing and rendering
- Navbar navigation
- Footer layout
- Shared container-based alignment
- Global page loader

Not fully working yet:

- Timeline page is still a placeholder
- Stats page is still a placeholder

## Data Source

Friend information is stored in [data.js](data.js). The Home page and Friend Details page both use that shared dataset.

## Notes

- The app is written in JavaScript.
- Tailwind utility classes are used for layout and styling.
- Public images from the `public` folder are used in the footer social links.
