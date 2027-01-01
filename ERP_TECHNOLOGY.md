# ERP Dashboard Technology Stack

## Front-End

- Semantic HTML5
- CSS3
- Vanilla JavaScript

## Browser Features

- `localStorage` for prototype persistence
- `dialog` for record forms
- `Blob` and object URLs for CSV and JSON exports
- `fetch` is not required in the initial version

## Styling Approach

- Responsive layout using CSS Grid and Flexbox
- Shared CSS variables for colors and typography
- Mobile-first considerations with desktop-focused enterprise layouts
- Native controls with custom styling

## Data Model

The browser application uses JavaScript arrays of objects:

- `transactions`
- `employees`
- `orders`
- `products`

The complete dataset is serialized to JSON in local storage.

## Browser Support

Target current versions of:

- Microsoft Edge
- Google Chrome
- Mozilla Firefox
- Safari

## Constraints

- No build tool or package installation required
- No server-side framework in the initial version
- No external UI framework
- No external chart library
- No real authentication or database

## Development Server

Use a local static server during development:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/erp.html`.

## Production Considerations

Before production deployment:

- Replace local storage with an authenticated API and database
- Add role-based authorization
- Move sensitive processing to the server
- Add automated tests
- Add audit logging
- Use HTTPS
- Add backup and recovery procedures

## Decision

The initial implementation uses a static HTML/CSS/JavaScript architecture with browser-local persistence.
