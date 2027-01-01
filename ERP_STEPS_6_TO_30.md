# ERP Dashboard: Steps 6–30

## 6. Add responsive navigation

- Collapse the sidebar below the tablet breakpoint.
- Use a menu button to open and close the sidebar.
- Close the sidebar after module selection.
- Keep the primary content visible without horizontal page overflow.

## 7. Create the overview page

- Add a business overview heading.
- Add the reporting period selector.
- Add a quick-add transaction action.
- Display cross-module KPI cards and activity panels.

## 8. Define demo data

Use realistic records for:

- Finance transactions
- Employees
- Sales orders
- Products

Each collection should use stable, unique identifiers.

## 9. Add local persistence

- Serialize the complete ERP dataset to JSON.
- Save changes in `localStorage`.
- Restore saved data on page load.
- Fall back to demo data when saved data is missing or invalid.

## 10. Build KPI cards

Calculate and display:

- Total revenue
- Operating expenses
- Net profit
- Inventory value

## 11. Add KPI visualizations

- Add compact sparkline indicators.
- Use consistent positive and negative colors.
- Keep labels understandable without tooltips.

## 12. Build the financial chart

- Display monthly revenue, expenses, and profit.
- Use a grouped bar chart.
- Add a legend and month labels.

## 13. Add department activity

- Show record counts for finance, HR, sales, and inventory.
- Use a donut chart or equivalent accessible summary.
- Keep the numeric total visible.

## 14. Show recent transactions

- Sort by date.
- Show description, account, date, type, and amount.
- Link to the finance module.

## 15. Show inventory alerts

- Identify products with stock at or below ten units.
- Display product name, SKU, category, and remaining quantity.
- Link to the inventory module.

## 16. Build the finance module

Create summary cards and a transaction table containing:

- Date
- Description
- Account
- Type
- Amount
- Status

## 17. Add finance CRUD

Implement create, edit, and delete workflows for transactions. Confirm deletion and update dashboard totals after saving.

## 18. Build the HR module

Create employee summary cards and a directory containing:

- Name
- Department
- Role
- Salary
- Employment status

## 19. Add HR CRUD

Implement create, edit, and delete workflows for employees. Validate salary and status before saving.

## 20. Build the sales module

Create sales summaries and an order table containing:

- Order identifier
- Customer
- Date
- Item count
- Total
- Status

## 21. Add sales CRUD

Implement create, edit, and delete workflows for sales orders. Exclude cancelled orders from selected revenue totals.

## 22. Build the inventory module

Create inventory summaries and a product table containing:

- Product name
- SKU
- Category
- Stock
- Unit cost
- Inventory value
- Stock status

## 23. Add inventory CRUD

Implement create, edit, and delete workflows for products. Recalculate stock value after each change.

## 24. Implement search

- Add module-level search fields.
- Filter by relevant text fields.
- Route global search to the most likely matching module.
- Preserve a clear all/reset path.

## 25. Add record validation

Validate:

- Required text fields
- Numeric values
- Date fields
- Allowed status values
- Positive inventory quantities
- Positive or zero monetary values

Display clear feedback instead of silently rejecting invalid input.

## 26. Build reports

Provide CSV exports for:

- Finance
- Human resources
- Sales
- Inventory

Escape commas, quotes, and line breaks in exported fields.

## 27. Add data import and export

- Export the complete dataset as JSON.
- If import is added, validate the top-level structure and required collections.
- Never overwrite current data until validation succeeds.
- Clearly identify demo data versus imported data.

## 28. Add feedback and confirmations

- Show success and error toast messages.
- Confirm destructive actions.
- Keep dialog focus within the active form.
- Restore focus after closing dialogs.

## 29. Perform quality checks

Test:

- Navigation
- CRUD workflows
- Search
- Dashboard calculations
- Local-storage persistence
- Import and export
- Mobile layouts
- Keyboard navigation
- Dialog behavior
- JavaScript syntax
- HTML structure
- Horizontal table overflow

## 30. Deploy and iterate

- Run from a static server.
- Host on a static hosting provider when ready.
- Review analytics and user feedback.
- Add authentication, role-based authorization, server APIs, database persistence, audit logs, automated tests, backup, and monitoring before production use.
