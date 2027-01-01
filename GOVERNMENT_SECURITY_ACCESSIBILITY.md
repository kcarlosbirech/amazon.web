# Government Portal Security and Accessibility

## Accessibility Requirements

- Use semantic headings and landmarks
- Provide a skip-to-content link
- Associate every input with a visible label
- Keep visible keyboard focus
- Avoid relying on color alone
- Provide accessible status and error messages
- Support screen readers
- Maintain sufficient color contrast
- Support reduced motion
- Keep forms usable at 200% zoom
- Avoid keyboard traps
- Provide alternative text for meaningful images

## Security Requirements

- Use HTTPS for every environment
- Authenticate users with secure server-side sessions
- Never store passwords or sensitive citizen data in local storage
- Enforce role-based permissions on the server
- Validate every server request
- Escape all rendered user content
- Use parameterized database queries
- Add CSRF protection
- Set secure, HTTP-only, SameSite cookies
- Limit upload size and file types
- Scan uploaded files
- Add rate limiting
- Log security events
- Protect audit logs
- Encrypt sensitive data at rest
- Add data retention and deletion procedures
- Use a managed secret store

## Current Demo Limitations

The current portal is a front-end demonstration. It uses browser local storage for applications, drafts, messages, saved services, notifications, and alert preferences.

Do not enter real personal, identity, health, financial, or government information in the demo.

## Browser Storage Rules

Before production:

- Remove citizen data from local storage
- Move applications and messages to an authenticated server
- Encrypt sensitive fields
- Apply tenant and identity authorization
- Expire sessions
- Restrict staff access

## Upload Controls

The demo accepts PDF, JPG, and PNG files up to 5 MB. Production must additionally:

- Validate MIME type and file signature
- Generate safe server-side filenames
- Store uploads outside the public web root
- Scan for malware
- Restrict download authorization
- Remove temporary files

## Session Controls

- Secure cookies
- Session expiry
- Idle timeout
- Session rotation after sign-in
- Logout from all sessions
- MFA for staff
- Account lockout and throttling

## Audit Events

Log:

- Sign-in and sign-out
- Application submission
- Status changes
- Staff decisions
- Message exchanges
- Upload and download
- Export
- Account changes
- Failed access attempts

## Acceptance Checklist

- [ ] Automated accessibility scan passes
- [ ] Keyboard-only workflows pass
- [ ] Screen-reader labels verified
- [ ] Contrast verified
- [ ] Security headers configured
- [ ] Authentication implemented
- [ ] Authorization tested
- [ ] Upload security tested
- [ ] Audit logging enabled
- [ ] Privacy notice approved
- [ ] Incident-response process documented
