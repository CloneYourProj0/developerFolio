# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

developerFolio is a React 16 portfolio template for developers. Users customize it by editing `src/portfolio.js` (content/data) and `src/_globalColor.scss` (global theme colors). It uses Create React App (react-scripts 5) with SCSS for styling.

## Commands

- **Dev server:** `npm start` (runs `fetch.js` then `react-scripts start`)
- **Build:** `npm run build` (runs `fetch.js` then `react-scripts build`)
- **Test:** `npm test` (runs `react-scripts test` in watch mode)
- **Run single test:** `npm test -- --testPathPattern=<pattern> --watchAll=false`
- **Format:** `npm run format` (prettier on js/css/json/scss)
- **Check format:** `npm run check-format`
- **Deploy to GH Pages:** `npm run deploy`

## Architecture

### Data Flow

All portfolio content is defined as exported constants in `src/portfolio.js`. Components import these constants directly — there is no state management library. Each section has a `display` boolean to toggle visibility.

### Pre-build Data Fetching

`fetch.js` runs before start/build. It uses GitHub GraphQL API and Medium RSS API to fetch data into `public/profile.json` and `public/blogs.json`. Requires `.env` file (copy from `env.example`) with `REACT_APP_GITHUB_TOKEN`, `GITHUB_USERNAME`, `USE_GITHUB_DATA`, and optionally `MEDIUM_USERNAME`.

### Component Structure

- **`src/components/`** — Reusable presentational components (cards, header, footer, buttons, social media icons, toggle switch)
- **`src/containers/`** — Page section containers that import data from `portfolio.js` and compose components. `Main.js` is the top-level layout that renders all sections in order.
- **`src/contexts/StyleContext.js`** — React Context for dark/light theme. Provides `isDark` and `changeTheme` to all components.
- **`src/hooks/useLocalStorage.js`** — Custom hook for persisting theme preference.

### Styling

- Global color variables in `src/_globalColor.scss` — change these to theme the entire site
- Each component/container has a co-located `.scss` file
- Dark mode is toggled via a `dark-mode` CSS class on the root div, with `StyleContext` providing state

### Section Rendering Pattern

Each container checks its section's `display` property from `portfolio.js` and returns `null` if false. Animations use `react-reveal`. Lottie animations are configured in `src/assets/lottie/`.

### Testing

Tests use Enzyme (with `enzyme-adapter-react-16`) and `jest-canvas-mock`. Setup is in `src/setupTests.js`. Tests must mock `window.matchMedia` since `Main.js` uses it for dark mode preference detection (see `src/App.test.js` for the mock pattern).

## Environment Variables

| Variable | Purpose |
|---|---|
| `REACT_APP_GITHUB_TOKEN` | GitHub personal access token (no scopes needed) |
| `GITHUB_USERNAME` | GitHub username for profile/pinned repos |
| `USE_GITHUB_DATA` | Set to `"true"` to fetch GitHub data |
| `MEDIUM_USERNAME` | Medium username for blog feed |
