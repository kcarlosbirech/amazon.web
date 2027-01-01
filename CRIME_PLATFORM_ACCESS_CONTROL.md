# Crime Platform Advanced Access Control

## Security Objective

Enforce least-privilege access for public reports, investigations, evidence, analytics, and administrative operations.

## Core Roles

### Public Reporter

- Submit reports
- View only their own report
- Use an anonymous reference when permitted
- Receive authorized follow-up messages

### Intake Officer

- View submitted reports
- Validate and route reports
- Assign initial priority
- Cannot view unrestricted evidence

### Investigator

- View assigned cases
- Update assigned case status
- Add case notes
- Request evidence access
- Cannot modify role or system settings

### Evidence Custodian

- Register evidence
- Maintain custody history
- Approve evidence transfer
- Cannot change case decisions

### Supervisor

- View cases within jurisdiction
- Reassign cases
- Approve sensitive access
- Close or reopen cases
- Review audit logs

### Administrator

- Manage staff accounts
- Assign roles
- Configure jurisdiction
- Manage retention settings
- Cannot silently access case content without audit

### Auditor

- Read-only access to audit events
- Read-only access to compliance reports
- No case modification

## Permission Matrix

| Permission | Reporter | Intake | Investigator | Custodian | Supervisor | Admin | Auditor |
|---|---:|---:|---:|---:|---:|---:|---:|
| Submit report | Yes | Yes | Yes | Yes | Yes | Yes | No |
| View own report | Yes | — | — | — | — | — | — |
| View intake queue | — | Yes | Limited | — | Yes | — | — |
| View assigned case | — | — | Yes | — | Yes | — | — |
| Update case | — | Limited | Assigned | — | Yes | — | — |
| Register evidence | — | — | Request | Yes | Yes | — | — |
| Download evidence | — | — | Authorized | Authorized | Authorized | — | — |
| Assign roles | — | — | — | — | — | Yes | — |
| View audit logs | — | — | — | — | Limited | Yes | Yes |

## Server-Side Enforcement

The frontend may hide controls, but every API must enforce:

1. Authentication
2. Active account status
3. Role and permission
4. Jurisdiction
5. Case assignment
6. Evidence authorization
7. Record-level access
8. Action audit

## Record-Level Rules

### Cases

- Investigator access requires assignment or supervisor approval
- Case list queries must include jurisdiction and assignment filters
- Case exports require supervisor authorization
- Sensitive fields require field-level permission

### Evidence

- Evidence access requires case permission
- Downloads require signed, short-lived URLs
- Custody changes require custodian or supervisor permission
- Evidence deletion requires legal approval

### Reports

- Anonymous access requires a high-entropy reference
- Public tracking must not reveal report contents
- Reporter identity must remain masked from unapproved staff

## Authentication

- MFA required for staff
- Passwordless or strong-password sign-in
- Secure HTTP-only sessions
- Session expiry and revocation
- Device confirmation for sensitive access
- Step-up authentication for exports and evidence downloads

## Authorization Events

Audit:

- Permission denied
- Case view
- Case assignment
- Case status change
- Evidence view
- Evidence download
- Evidence transfer
- Export
- Role change
- Report deletion
- Supervisor override

## Jurisdiction Isolation

- Organization and jurisdiction ID on every record
- Query filters include jurisdiction
- Cross-jurisdiction access requires explicit approval
- Never trust jurisdiction supplied only by the browser

## Sensitive Field Masking

Mask or restrict:

- Reporter identity
- Victim identity
- Witness identity
- Precise location
- Contact details
- Evidence filenames
- Investigative notes

## Break-Glass Access

For emergency access:

- Require supervisor approval
- Require reason
- Use short-lived elevation
- Generate urgent audit event
- Notify security and compliance

## Production Acceptance Criteria

- [ ] MFA enabled for staff
- [ ] Roles and permissions configured
- [ ] Case assignment enforced
- [ ] Jurisdiction isolation tested
- [ ] Evidence authorization tested
- [ ] Anonymous tracking enumeration prevented
- [ ] Sensitive fields masked
- [ ] Audit logs protected
- [ ] Step-up authentication enabled
- [ ] Break-glass access tested
