# Government Portal Production Backend Design

## Recommended Architecture

- HTTPS web application
- Authenticated API
- Relational database
- Object storage for uploads
- Background workers
- Managed email service
- Audit and monitoring system
- Secret manager

## Technology Options

- Node.js with Express or NestJS
- Python with Django or FastAPI
- PostgreSQL database
- Redis for sessions and queues
- S3-compatible object storage
- Managed identity provider or application authentication

## Core Domains

- Citizen identity
- Staff identity
- Applications
- Application statuses
- Documents
- Messages
- Notifications
- Staff assignments
- Decisions
- Audit events

## Core Tables

### citizens

- `id`
- `email`
- `name`
- `status`
- `created_at`

### staff_users

- `id`
- `email`
- `name`
- `role`
- `status`

### applications

- `id`
- `reference`
- `citizen_id`
- `service_id`
- `status`
- `submitted_at`
- `updated_at`

### application_status_history

- `id`
- `application_id`
- `status`
- `message`
- `actor_id`
- `timestamp`

### documents

- `id`
- `application_id`
- `object_key`
- `original_name`
- `mime_type`
- `size`
- `scan_status`
- `uploaded_at`

### messages

- `id`
- `application_id`
- `sender_id`
- `sender_type`
- `body`
- `read_at`
- `created_at`

### notifications

- `id`
- `citizen_id`
- `application_id`
- `title`
- `body`
- `read_at`

### audit_events

- `id`
- `actor_id`
- `action`
- `entity_type`
- `entity_id`
- `metadata`
- `timestamp`

## API Endpoints

### Public Services

- `GET /api/v1/services`
- `GET /api/v1/services/{id}`

### Citizen Applications

- `POST /api/v1/applications`
- `GET /api/v1/applications`
- `GET /api/v1/applications/{reference}`
- `PATCH /api/v1/applications/{reference}/draft`
- `POST /api/v1/applications/{reference}/submit`

### Documents

- `POST /api/v1/applications/{reference}/documents`
- `GET /api/v1/documents/{id}`
- `DELETE /api/v1/documents/{id}`

### Tracking

- `GET /api/v1/applications/{reference}/status`

### Messages

- `GET /api/v1/applications/{reference}/messages`
- `POST /api/v1/applications/{reference}/messages`
- `PATCH /api/v1/messages/{id}/read`

### Staff Review

- `GET /api/v1/staff/applications`
- `POST /api/v1/staff/applications/{reference}/assign`
- `POST /api/v1/staff/applications/{reference}/decision`
- `POST /api/v1/staff/applications/{reference}/request-information`

## Authentication

- Citizen sign-in
- Staff sign-in
- Secure server-side sessions
- MFA for staff
- Password reset
- Account lockout
- Session expiry
- Logout everywhere

## Authorization

Server-side permissions:

- Citizen may access only their applications
- Staff may access only assigned or permitted applications
- Approvers may make decisions
- Auditors may read audit logs
- Administrators may manage roles

Never trust a citizen or staff role supplied by the browser.

## Application Submission Flow

1. Citizen selects a service.
2. Server validates eligibility and required fields.
3. Citizen saves a draft.
4. Citizen uploads supporting documents.
5. Server scans documents.
6. Citizen submits application.
7. Server creates a unique reference.
8. Status history records submission.
9. Notification is queued.
10. Staff receives the application in the review queue.

## Status Tracking

Allowed transitions must be defined server-side:

- Submitted
- Under review
- Additional information
- Approved
- Declined

Every transition must create a status-history record.

## File Upload Flow

1. Request a signed upload URL.
2. Upload directly to private object storage.
3. Verify file type and signature.
4. Scan for malware.
5. Store metadata in the database.
6. Link document to application.
7. Restrict downloads by authorization.

## Notification Flow

- Queue status notifications
- Send email securely
- Store in-app notifications
- Record delivery status
- Retry failed delivery
- Prevent notification leakage

## Audit Logging

Log:

- Sign-in
- Application creation
- Submission
- Status changes
- Staff decisions
- Message sending
- Document upload/download
- Export
- Role changes

## Error Handling

- Safe public error messages
- Structured API errors
- Request identifiers
- Server-side detailed logs
- No stack traces to users

## Data Protection

- Encrypt sensitive fields
- Encrypt backups
- Apply least privilege
- Separate staff and citizen access
- Define retention periods
- Support deletion and export requests
- Record consent

## Deployment

- Separate development, test, staging, and production
- Database migrations
- Health checks
- Monitoring
- Backups
- Restore tests
- Rollback procedure
- Incident-response plan

## Immediate Implementation Order

1. Authentication
2. Database schema
3. Citizen application API
4. Document storage
5. Tracking API
6. Staff review API
7. Messaging
8. Notifications
9. Audit logging
10. Production deployment
