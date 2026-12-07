# Smart Travel & Tourism Portal — SafarSathi

Frontend-only React application built with React and Vite.

> **Project status: Days 21–30 complete and up to date.** All ten day-wise tasks are part of this single React project.

## Live Demo

[Open SafarSathi](https://safersathi-byshwetamulage.vercel.app/)

## Day 21 Scope
- Project setup with Vite + React
- Planned folders for components, pages, data, assets and styles
- Header and Footer reusable components
- Responsive initial Home page
- Navigation layout (Home, Destinations, Packages, Favorites, Contact)

## Project Structure
```text
src/
  assets/       Local images and other static files
  components/   Shared Header, Footer, destination cards and package cards
  data/         Local destination and package mock data
  pages/        Home, Destinations, Packages, Favorites and Contact
  styles/       Global and page styles
  App.jsx       Routes and shared application state
  main.jsx      React entry point and router setup
```

## Navigation Plan
- Home introduces the portal and highlights destinations.
- Destinations supports searching and filtering local destination data.
- Packages lists curated trips and lets visitors save favorites.
- Favorites displays saved destinations and packages from browser localStorage.
- Contact collects a trip inquiry in a frontend-only form.

## Run
```bash
npm install
npm run dev
```

This Day 21 starter uses local/mock data only. No backend or database.

## Day-wise Project Status

This folder is the single SafarSathi Smart Travel & Tourism Portal project for Days 21–30. The day-wise tasks build on the same application; they are not separate projects.

- Day 21: Vite/React setup, reusable header/footer, home page, and folder layout.
- Day 22: Local destination data, reusable destination listing/card, and reusable package card.
- Day 23: Destination search, region and budget filters, and empty-result state.
- Day 24: Controlled frontend inquiry form with field-level validation and confirmation.
- Day 25: React Router pages, destination detail routes, About page, and not-found page.

Day 20 in the provided task set describes a separate Student Management mini-project, so it is not part of this travel portal.

- Day 26: Detailed local destination guides with attractions, best visiting season, travel information, budget estimates, View Details links, and invalid destination handling.

- Day 27: Destinations and tour packages are organized in `src/data/destinations.json` and `src/data/packages.json`. Pages render these local JSON arrays dynamically and show empty states when no entries match or are available. Since bundled JSON is loaded synchronously with the app, there is no network loading phase.

- Day 28: Tour packages include itinerary highlights, price and duration filters, price sorting, result counts, reusable cards, and individual package detail routes.

- Day 29: Destination cards on Home and Destinations can be saved or removed with a heart button. Destination slugs are persisted in `travel-destination-favorites` in browser localStorage and rendered on Favorites alongside saved packages. The page has a combined empty state when nothing is saved.

- Day 30: Home now includes the travel hero carousel, dynamic destination/package/region/saved summary cards, featured destination cards, mood/category links, popular package cards, a trip-planning promotion, and clear links to all main sections. Summary values and featured content are derived from local JSON data.
