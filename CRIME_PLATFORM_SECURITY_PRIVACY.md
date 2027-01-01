# Crime Reporting Platform Security and Privacy

## Safety Principle

The platform must never create additional risk for reporters or victims. Emergency situations must be routed to local emergency services, and the interface must clearly state that the demonstration is not monitored.

## Threat Model

Protect against:

- Public disclosure of reporter identity
- Witness intimidation
- Unauthorized case access
- Evidence tampering
- Account takeover
- Cross-tenant case access
- Malicious uploads
- Stored script injection
- Excessive data collection
- Data retention violations
- Logging sensitive report content
- Abuse and spam

## Data Classification

### Restricted

- Reporter identity
- Victim identity
- Witness identity
- Address or precise location
- Evidence files
- Case notes
- Officer assignments
- Investigation status

### Confidential

- Report reference
- Incident summary
- Contact preference
- Evidence metadata

### Public

- Generic safety resources
- Public reporting instructions
- Non-identifying service announcements

## Anonymous Reporting

- Do not require login
- Do not collect unnecessary identity fields
- Use a random report reference
- Avoid browser fingerprint collection
- Provide a safe follow-up mechanism
- Explain the limits of anonymous communication
- Prevent anonymous users from enumerating reports

## Authorization

Server-side roles:

- Public reporter
- Intake officer
- Investigator
- Supervisor
- Evidence custodian
- Administrator
- Auditor

Rules:

- Reporters access only their own reports
- Anonymous report access requires a high-entropy reference
- Investigators access assigned cases
- Supervisors access approved jurisdiction records
- Evidence downloads require explicit authorization
- Auditors receive read-only access

## Evidence Security

- Private object storage
- Random object names
- Signed, short-lived downloads
- Malware scanning
- File type and signature validation
- Upload size limits
- Hashing for integrity
- Chain-of-custody records
- Immutable audit events
- Retention schedules

## Chain of Custody

Record:

- Evidence identifier
- Original filename
- File hash
- Upload actor
- Upload timestamp
- Storage location
- Download actor
- Transfer actor
- Custody timestamp
- Disposal or retention decision

## Privacy Controls

- Collect only necessary data
- Provide purpose and retention notice
- Separate restricted fields
- Mask identity in staff lists
- Restrict exports
- Support lawful deletion or retention
- Redact sensitive fields in logs
- Avoid exposing precise locations publicly

## Logging

Log security events, not sensitive report content:

- Authentication
- Failed access
- Case view
- Evidence download
- Status change
- Assignment change
- Export
- Role change
- Record deletion

## Session Security

- HTTPS
- Secure HTTP-only cookies
- SameSite protection
- CSRF protection
- Session expiry
- MFA for staff
- Device and session revocation
- Login throttling

## Input and Output Security

- Validate all fields server-side
- Reject unexpected fields
- Limit text sizes
- Escape rendered content
- Prevent script injection
- Parameterize database queries
- Validate report references
- Avoid detailed error messages

## Abuse Prevention

- Rate limit public submissions
- Detect repeated submissions
- Add bot protection
- Moderate attachments
- Prevent report enumeration
- Alert on unusual evidence downloads

## Incident Response

- Security contact
- Severity levels
- Containment procedure
- Evidence preservation
- Notification decision process
- User communication
- Post-incident review

## Local Demo Limitations

The current frontend stores report and case data in browser local storage. This is not secure for real reports.

Before real use:

- Remove sensitive demo data storage
- Implement backend authentication
- Implement role-based access
- Encrypt sensitive fields
- Add secure evidence storage
- Add audit logging
- Complete legal and privacy review

## Production Acceptance Checklist

- [ ] HTTPS enforced
- [ ] MFA required for staff
- [ ] Server authorization tested
- [ ] Anonymous access protected
- [ ] Evidence encrypted
- [ ] Evidence chain of custody implemented
- [ ] Malware scanning enabled
- [ ] Audit logs protected
- [ ] Retention policy approved
- [ ] Privacy notice approved
- [ ] Abuse controls implemented
- [ ] Incident response plan tested
