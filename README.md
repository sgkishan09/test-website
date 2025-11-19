# Generic Login Site

A minimal static login site with client-side validation and a mock login flow.

## Features
- Email/username + password inputs with HTML5 validation
- Client-side rules (email format, min lengths)
- Mock auth: accepts `demo` or `test@example.com` with password `Passw0rd!`
- Success shows a simple dashboard; failure shows inline error
- Lightweight browser tests (`tests/runner.html`)

## Run / View
- Open `index.html` in your browser (no build required)
- To run tests, open `tests/runner.html`

## Fixed Credentials (for demo)
- Identity: `demo` or `test@example.com`
- Password: `Passw0rd!`

## Notes
- This is a static mock; no backend calls are made.
- Styling is intentionally minimal and accessible by default.
