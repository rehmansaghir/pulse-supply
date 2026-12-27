# Pulse Supply

A responsive React electronics storefront for Assignment No. 3. Browse headphones, earbuds, smartwatches and speakers, inspect product details and manage a persistent shopping cart.

## Features
- Search by product name, filter by category and sort by price or rating.
- Open individual product pages and add products to the cart.
- Change quantities or remove items. The cart is saved in browser local storage.
- Fetch live sample product data from DummyJSON. Loading, error and retry states are shown. A local demo series is included alongside live items and remains available if the API cannot be reached.
- Responsive layouts, keyboard focus styles and original category illustrations.

## Run locally
1. Install Node.js 20.19+ or 22.12+ and npm.
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local address printed in the terminal.
5. Run `npm run build` to create the production build. Run `npm run preview` to preview it.

## Technology and concepts
React, JavaScript, Vite, React Router and CSS. The source demonstrates JSX, components, props, useState, useEffect, Context API, controlled inputs, events, conditional rendering, keyed lists, functions, arrow functions, arrays, objects, map, filter, find, destructuring and spread syntax.

## API
The app fetches https://dummyjson.com/products?limit=0 in a useEffect. It classifies matching electronics by title. Illustrations represent categories and are not exact product photographs. Prices and descriptions are sample data. The cart is a local demonstration and does not process payments.

## Project structure
- `src/main.jsx` — routes, shared cart state and UI components
- `src/catalog.js` — categories, classification, fallback data and currency formatting
- `src/Artwork.jsx` — original SVG product illustrations
- `src/style.css` — responsive styling
- `report.html` — editable report source
- `report-assets/` — application screenshots
- `PUBLISHING.md` — GitHub, Vercel and Netlify instructions

## Submission
Publish the project to GitHub and deploy it using Vercel or Netlify. Add your repository and live URLs below after publishing. Edit the student information in report.html and regenerate the PDF using your browser's Print → Save as PDF. See PUBLISHING.md for full steps.

- GitHub repository — add your URL after publishing
- Live application — add your URL after deployment
