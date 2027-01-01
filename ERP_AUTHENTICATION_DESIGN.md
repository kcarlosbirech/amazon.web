# ERP Authentication and Authorization Design

## Goals

- Authenticate users securely
- Restrict access by role
- Protect server APIs
- Prevent session theft
- Support administrator and department workflows
- Preserve a clear audit trail

## Recommended Architecture

- HTTPS-only application
- Central identity provider or authenticated application backend
- Secure HTTP-only session cookies
- SameSite and CSRF protection
- Server-side authorization checks
- Database-backed users and role assignments

Do not store passwords or session tokens in browser local storage.

## Proposed Roles

### Administrator

- Access all modules
- Manage users and roles
- Export data
- Review audit logs
- Perform configuration changes

### Finance

- Read and manage finance records
- Export finance reports
- Cannot manage HR or inventory records

### HR

- Read and manage employee records
- Cannot access finance or inventory records
- Restricted employee data visibility

### Sales

- Read and manage sales orders
- Cannot access HR or inventory management

### Inventory

- Read and manage products
- Cannot access finance or HR records

### Viewer

- Read permitted dashboards and reports
- Cannot create, edit, delete, or export sensitive data

## Authentication Flow

1. User opens the sign-in page.
2. User submits email and password.
3. Server validates input and checks rate limits.
4. Server verifies the password using Argon2id or another approved password-hashing algorithm.
5. Server creates a short-lived, server-managed session.
6. Server issues a secure session cookie.
7. User is redirected to the permitted landing page.
8. Session expiry or logout removes the server session.

## Password Policy

- Require a minimum length of 12 characters
- Reject known breached passwords
- Do not require frequent arbitrary rotation
- Require MFA for administrators
- Use secure account recovery
- Lock or throttle repeated failures
- Never log passwords

## Session Policy

- Use secure, HTTP-only cookies
- Set `SameSite=Lax` or stricter
- Rotate session identifiers after sign-in
- Expire idle sessions
- Set absolute session limits
- Revoke sessions after password change
- Provide session revocation from account settings

## CSRF Protection

- Require CSRF tokens for state-changing requests
- Validate origin and referer where appropriate
- Use secure cookies
- Never accept state changes through simple cross-site requests

## API Authorization

For every request:

1. Verify an authenticated session.
2. Verify the requested organization or tenant.
3. Verify the required role or permission.
4. Verify access to the specific record.
5. Validate input.
6. Execute the operation.
7. Write an audit record.

The interface may hide controls, but the server must enforce permissions.

## MFA

Recommended for administrators and sensitive roles:

- TOTP authenticator application
- Recovery codes
- Secure re-authentication for sensitive changes

## Account Lifecycle

- User creation
- Email verification
- Temporary credentials or secure invitation
- Password setup
- Role assignment
- Suspension
- Deactivation
- Session revocation
- Audit retention

## Security Events

Log and alert on:

- Failed sign-ins
- Account lockouts
- Password changes
- Role changes
- MFA changes
- Administrator sign-ins
- Export requests
- Bulk deletes
- Session revocation

## Production Acceptance Criteria

- [ ] HTTPS enforced
- [ ] Passwords securely hashed
- [ ] Sessions stored securely
- [ ] MFA available for administrators
- [ ] Role permissions enforced server-side
- [ ] CSRF protection enabled
- [ ] Account recovery protected
- [ ] Audit events recorded
- [ ] Session expiry tested
- [ ] Authorization tests pass
