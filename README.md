# Nexus Store — Game Store Front End

A small game store front end built with plain HTML, CSS and JavaScript: a demo sign-up and login flow, then a browsable games catalogue.

## Features

- index.html redirects automatically based on whether a session exists
- Sign-up and login screens with form validation, stored in localStorage
- Games catalogue with search, category filters and a detail modal showing price and rating
- Session-aware header with the signed-in user's name and a logout button
- Per-game background colour fallback when a cover image is missing
- Responsive layout

## Tech

- HTML5
- CSS3, split into base.css, auth.css and games.css
- Vanilla JavaScript (ES6+)
- localStorage for the demo auth and session

## Project structure

index.html — redirects to the catalogue or the login page
login.html, signup.html, auth.js, auth.css — the auth flow
games.html, games.js, games.css — catalogue, search, filters, detail modal
data.js — the game catalogue (demo prices and descriptions)
jpg files — game cover images

## Run locally

Open index.html in a browser. There is nothing to install or build.

## Notes

- The auth is demo-only: users and sessions live in the browser's localStorage, with no backend.
- Prices, ratings and descriptions are placeholders.

## Author

Bola Wageh — https://github.com/BOolbOol-ui
