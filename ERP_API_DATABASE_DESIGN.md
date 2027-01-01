# ERP API and Database Design

## API Style

Use a versioned JSON REST API:

```text
/api/v1/transactions
/api/v1/employees
/api/v1/orders
/api/v1/products
/api/v1/reports
```

## General API Conventions

- HTTPS only
- JSON request and response bodies
- Pagination for list endpoints
- Stable record IDs
- ISO 8601 dates
- Decimal values for money
- Server-generated timestamps
- Consistent error objects

Example list query:

```text
GET /api/v1/products?search=laptop&page=1&page_size=25&sort=name
```

Example error:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields are invalid.",
    "fields": {
      "stock": "Stock must be zero or greater."
    }
  }
}
```

## Core Tables

### organizations

- `id`
- `name`
- `status`
- `created_at`
- `updated_at`

### users

- `id`
- `organization_id`
- `email`
- `password_hash`
- `name`
- `status`
- `created_at`
- `updated_at`

### roles

- `id`
- `name`
- `description`

### user_roles

- `user_id`
- `role_id`

### transactions

- `id`
- `organization_id`
- `date`
- `description`
- `account`
- `type`
- `amount`
- `status`
- `created_by`
- `created_at`
- `updated_at`

### employees

- `id`
- `organization_id`
- `name`
- `department`
- `role`
- `salary`
- `status`
- `created_by`
- `created_at`
- `updated_at`

### sales_orders

- `id`
- `organization_id`
- `customer`
- `order_date`
- `item_count`
- `total`
- `status`
- `created_by`
- `created_at`
- `updated_at`

### products

- `id`
- `organization_id`
- `name`
- `sku`
- `category`
- `stock`
- `unit_cost`
- `created_by`
- `created_at`
- `updated_at`

### audit_events

- `id`
- `organization_id`
- `actor_id`
- `action`
- `entity_type`
- `entity_id`
- `timestamp`
- `metadata`

## Relationships

- One organization has many users
- One organization has many transactions, employees, orders, and products
- Users can have multiple roles
- Records belong to exactly one organization
- Audit events reference the actor and affected entity

## Tenant Isolation

Every tenant-owned query must include the authenticated organization ID.

Never accept an organization ID only from a request body or query string for a privileged tenant switch.

## Finance Endpoints

- `GET /api/v1/transactions`
- `POST /api/v1/transactions`
- `GET /api/v1/transactions/{id}`
- `PATCH /api/v1/transactions/{id}`
- `DELETE /api/v1/transactions/{id}`

## HR Endpoints

- `GET /api/v1/employees`
- `POST /api/v1/employees`
- `GET /api/v1/employees/{id}`
- `PATCH /api/v1/employees/{id}`
- `DELETE /api/v1/employees/{id}`

## Sales Endpoints

- `GET /api/v1/orders`
- `POST /api/v1/orders`
- `GET /api/v1/orders/{id}`
- `PATCH /api/v1/orders/{id}`
- `DELETE /api/v1/orders/{id}`

## Inventory Endpoints

- `GET /api/v1/products`
- `POST /api/v1/products`
- `GET /api/v1/products/{id}`
- `PATCH /api/v1/products/{id}`
- `DELETE /api/v1/products/{id}`

## Reports Endpoints

- `GET /api/v1/reports/finance`
- `GET /api/v1/reports/hr`
- `GET /api/v1/reports/sales`
- `GET /api/v1/reports/inventory`

## Validation

- Required fields
- String lengths
- Enum values
- Positive or zero numeric values
- Valid dates
- Unique SKU within an organization
- Unique email within an organization
- Valid foreign keys

## Transactions and Concurrency

- Use database transactions for multi-row writes
- Use optimistic concurrency with version numbers or updated timestamps
- Return conflicts when a record changes before update
- Use row locks for stock-sensitive operations

## Indexes

Recommended indexes:

- Organization ID on every tenant-owned table
- Transaction date
- Employee department
- Order date and customer
- Product SKU
- Audit timestamp
- Composite organization plus search fields

## Backup and Recovery

- Automated daily backups
- Point-in-time recovery
- Encrypted backups
- Quarterly restore tests
- Documented recovery time and recovery point objectives

## Next Step

Implement authentication first, then a versioned API with server-side authorization and database-backed CRUD.
