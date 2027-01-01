# Event Platform Payment Provider Integration

## Recommended Provider Model

Use a hosted checkout or payment-element provider. Do not collect raw card details in the Evently frontend.

Recommended flow:

1. User reviews an order.
2. Frontend creates an order through the backend.
3. Backend creates a provider checkout session or payment intent.
4. Provider securely collects payment information.
5. Provider redirects or confirms through a secure frontend callback.
6. Provider sends a signed webhook to the backend.
7. Backend validates the webhook and marks the order paid.
8. Backend creates tickets and sends confirmation.

## Required Backend Services

- Order creation
- Payment-session creation
- Signed webhook receiver
- Payment status reconciliation
- Refund processing
- Ticket creation
- Receipt generation
- Audit logging

## Frontend Responsibilities

- Display event, ticket type, quantity, fees, taxes, and total
- Create an order
- Redirect to hosted payment
- Display success or failure
- Never store card number, security code, or raw payment data

## Backend Responsibilities

- Calculate totals from server-side event and ticket data
- Create provider payment sessions
- Validate webhook signatures
- Enforce idempotency
- Prevent inventory overselling
- Create tickets only after confirmed payment
- Process refunds
- Log audit events

## Webhook Security

- Verify provider signatures
- Reject replayed events
- Process events idempotently
- Use provider event identifiers as unique keys
- Reconcile payment state with the provider
- Log and alert on verification failures

## Example API Contract

Create an order:

```http
POST /api/v1/orders
Authorization: Bearer SESSION
Content-Type: application/json

{
  "eventId": "EVT-101",
  "ticketType": "General admission",
  "quantity": 2,
  "attendee": {
    "name": "Alex Morgan",
    "email": "alex@example.com"
  }
}
```

Create checkout:

```http
POST /api/v1/orders/{orderId}/checkout
Authorization: Bearer SESSION
```

Expected response:

```json
{
  "checkoutUrl": "https://payment-provider.example/checkout/SESSION"
}
```

Webhook:

```http
POST /api/v1/payments/webhooks
Provider-Signature: SIGNATURE
Content-Type: application/json
```

## Required Provider Configuration

- Publishable key in frontend only
- Secret key in server-side secret manager
- Webhook signing secret
- Success URL
- Cancel URL
- Currency
- Refund permissions
- Statement descriptor
- Test and production accounts

## Pricing Rules

Calculate server-side:

- Ticket subtotal
- Service fee
- Tax
- Discount
- Final total

Never trust the frontend total.

## Inventory and Concurrency

Before payment:

1. Validate event status.
2. Validate ticket type.
3. Validate quantity.
4. Reserve inventory.
5. Set reservation expiry.

After payment:

1. Convert reservation to sale.
2. Create tickets.
3. Send confirmation.

If payment expires or fails, release inventory.

## Refunds

- Validate refund permission
- Calculate refundable amount
- Submit refund to provider
- Listen for provider refund events
- Update order and ticket states
- Send refund confirmation

## Demo Mode

The current static demo:

- Does not collect real card data
- Does not call a live payment provider
- Stores booking records in browser local storage
- Must not be used for real purchases

## Production Acceptance Criteria

- [ ] Hosted checkout or payment element integrated
- [ ] Raw card data not received by frontend
- [ ] Provider secrets server-side
- [ ] Webhook signatures verified
- [ ] Idempotency implemented
- [ ] Inventory concurrency handled
- [ ] Refund workflow implemented
- [ ] Test and production modes separated
- [ ] Payment failures monitored
- [ ] Reconciliation completed
