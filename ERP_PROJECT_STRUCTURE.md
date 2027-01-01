# ERP Dashboard Project Structure

```text
amazon website/
├── erp.html
├── erp.css
├── erp.js
├── ERP_SCOPE.md
├── ERP_TECHNOLOGY.md
├── ERP_PROJECT_STRUCTURE.md
├── ERP_30_STEPS.md
├── school.html
├── school.css
├── school.js
├── index.html
├── styles.css
└── app.js
```

## Core ERP Files

### `erp.html`

Contains:

- Application shell
- Sidebar navigation
- Overview dashboard
- Finance module
- HR module
- Sales module
- Inventory module
- Reports module
- Record dialog
- Toast notifications

### `erp.css`

Contains:

- Enterprise color variables
- Sidebar and top-bar styling
- KPI cards
- Charts
- Tables
- Forms
- Dialogs
- Responsive breakpoints

### `erp.js`

Contains:

- Demo data
- Local-storage persistence
- Module navigation
- Dashboard calculations
- CRUD workflows
- Search
- CSV exports
- JSON export
- User feedback

## Supporting Documentation

- `ERP_SCOPE.md`: requirements and boundaries
- `ERP_TECHNOLOGY.md`: stack and constraints
- `ERP_PROJECT_STRUCTURE.md`: file responsibilities
- `ERP_30_STEPS.md`: full implementation roadmap

## Naming Conventions

- Lowercase file names for browser assets
- Uppercase Markdown files for project documentation
- Data collection names use plural nouns
- Module IDs match their navigation names

## Entry Point

Open `erp.html` through a static web server:

```powershell
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000/erp.html
```
