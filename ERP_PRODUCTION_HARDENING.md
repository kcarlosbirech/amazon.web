# ERP Production Hardening

## Current Prototype Limitations

The ERP dashboard is a static browser application. It currently uses local storage and has no server-side authentication, authorization, database, API, or audit trail.

Do not deploy the prototype with real business or personal data until the following controls are implemented.

## 1. Authentication

- Add secure sign-in
- Use HTTPS
- Store sessions in secure, HTTP-only cookies
- Add password reset and account recovery
- Add multi-factor authentication for administrators
- Add session expiry and logout everywhere

## 2. Authorization

- Define roles: Administrator, Finance, HR, Sales, Inventory, and Viewer
- Enforce permissions on every API endpoint
- Hide inaccessible controls in the interface
- Never rely only on interface hiding for security
- Add server-side ownership and record-level checks

## 3. API and Data

- Replace local storage with authenticated server APIs
- Use a managed relational database
- Validate every request on the server
- Parameterize database queries
- Add database transactions
- Add constraints and indexes
- Add backups and restore testing

## 4. Input Security

- Validate fields, lengths, types, ranges, and allowed values
- Normalize and trim text
- Reject unexpected fields
- Escape output
- Prevent script injection in rendered values
- Apply upload limits if file import is introduced

## 5. File Import and Export

- Limit uploaded file size
- Validate file type and structure
- Parse files safely
- Scan untrusted imports
- Avoid formula execution in spreadsheet exports
- Apply authorization before exports
- Add audit entries for downloads

## 6. Security Headers

Configure hosting and the application server for:

- Content Security Policy
- HTTP Strict Transport Security
- X-Frame-Options or frame-ancestors
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy

## 7. Secrets and Configuration

- Keep secrets out of source control
- Use environment variables or a secret manager
- Rotate credentials
- Separate development, test, and production environments
- Never commit API keys or database passwords

## 8. Logging and Auditing

- Log authentication events
- Log create, update, delete, export, and permission changes
- Include actor, timestamp, record, and action
- Protect logs from modification
- Establish log retention and review procedures

## 9. Error Handling

- Return safe error messages to users
- Log detailed errors only on the server
- Never expose stack traces
- Add monitoring and alerts
- Add request identifiers for support

## 10. Availability

- Add health checks
- Use retries and timeouts for external calls
- Add database connection limits
- Configure backups
- Test recovery
- Use a monitored hosting environment

## 11. Testing

Add automated tests for:

- Authentication
- Authorization
- CRUD operations
- Input validation
- Calculations
- Exports
- Mobile layouts
- Error handling
- Session expiry

## 12. Deployment Gate

Production deployment requires:

- [ ] Authentication implemented
- [ ] Authorization enforced
- [ ] Server-side persistence implemented
- [ ] Backups configured
- [ ] Security headers configured
- [ ] Secrets managed securely
- [ ] Audit logging enabled
- [ ] Monitoring enabled
- [ ] Automated tests passing
- [ ] Incident-response contacts defined

## Immediate Next Action

Create a server API contract and authentication design before adding database-backed CRUD workflows.
