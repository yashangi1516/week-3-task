# Week 3 — Integrating JavaScript for Interactive User Experience

## Project: Wanderly Interactive Travel Website

This project builds on the responsive Wanderly webpage and adds plain JavaScript interactions without using a framework or external JavaScript library.

## Project files
- `index.html` — semantic webpage and interactive controls.
- `style.css` — responsive styling, interaction states, and animation styles.
- `script.js` — DOM manipulation, event listeners, validation, and UI updates.
- `Documentation.pdf` — technical explanation, implementation choices, testing, and challenges.

## Run locally
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or open it directly in a browser.
4. Internet access is needed for externally hosted images and Google Fonts.

## JavaScript features
1. Mobile navigation menu — click event toggles the menu and updates `aria-expanded`.
2. Destination category filters — filter buttons show matching destination cards and update the visible count.
3. Favorites — heart buttons toggle saved state and update the saved-destination count.
4. Contact form validation — checks name, email, and message, displays field-level errors, and shows a success message for valid input.
5. Scroll reveal — IntersectionObserver adds a CSS class as sections enter the viewport.
6. Dynamic footer year — JavaScript inserts the current year.

## Important note
The contact form demonstrates front-end validation and feedback only. It does not send or store enquiries on a server because no backend service is connected.
