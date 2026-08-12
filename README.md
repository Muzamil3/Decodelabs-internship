# Karigar — Local Service Directory

Karigar ("skilled craftsperson" in Hindi/Urdu) is a directory web app for finding
verified local tradespeople and service providers — electricians, plumbers,
tutors, tailors, mechanics, painters, carpenters, and beauticians — in your
neighbourhood. Built as a Full Stack Development internship project: a
responsive frontend, a REST API backend, and a real SQLite database.

## What it does

- Browse and search local service providers by category, area, or name
- View a provider's profile: bio, rating, reviews, tags, contact options
- Filter results live with category chips and a search bar
- List your own service through a form (creates a new provider via the API)
- Delete a listing (full CRUD, backed by a real database)
- Send an enquiry to a provider directly from their profile

## Tech stack

| Layer     | Technology                                             |
|-----------|---------------------------------------------------------|
| Frontend  | Plain HTML5, CSS3 (Grid + Flexbox), vanilla JavaScript — no frameworks |
| Backend   | Node.js, Express                                       |
| Database  | SQLite, via Node's **built-in `node:sqlite` module** — no extra package, no native compilation, works out of the box on Windows/Mac/Linux |
| Fonts     | Fraunces (display), Work Sans (body), IBM Plex Mono (data/numbers) |
