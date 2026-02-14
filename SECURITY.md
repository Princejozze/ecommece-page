# Security Checklist

## Pre-Deployment

### Authentication & Authorization
- [ ] Change default admin password immediately after first deployment
- [ ] Verify NEXTAUTH_SECRET is a strong, randomly generated value
- [ ] Ensure password hashing uses bcrypt with appropriate rounds (10+)
- [ ] Implement rate limiting on login attempts
- [ ] Add CAPTCHA to registration form (optional but recommended)
- [ ] Verify JWT tokens expire appropriately
- [ ] Implement refresh token rotation

### API Security
- [ ] All API routes validate input with Zod schemas
- [ ] Admin routes check user role before allowing access
- [ ] Implement rate limiting on all API endpoints
- [ ] Add CORS configuration for production
- [ ] Sanitize all user inputs to prevent XSS
- [ ] Use parameterized queries (Prisma handles this)
- [ ] Implement CSRF protection for state-changing operations

### Database Security
- [ ] Database connection uses SSL/TLS
- [ ] Database credentials stored in environment variables only
- [ ] Implement connection pooling limits
- [ ] Regular database backups configured
- [ ] Database user has minimum required permissions
- [ ] Sensitive data encrypted at rest (if applicable)

### Environment Variables
- [ ] All secrets in environment variables, never in code
- [ ] `.env` files in `.gitignore`
- [ ] Production environment variables set in Cloudflare
- [ ] No default/example values in production
- [ ] Regular rotation of API keys and secrets

### Headers & HTTPS
- [ ] Force HTTPS in production
- [ ] Set security headers:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` configured appropriately
- [ ] Content Security Policy (CSP) configured
- [ ] HSTS enabled with appropriate max-age

### Payment Security
- [ ] Never store credit card numbers
- [ ] Use Stripe's client-side tokenization
- [ ] Verify webhook signatures
- [ ] Log all payment transactions
- [ ] Implement fraud detection (Stripe Radar)
- [ ] PCI DSS compliance maintained

### File Uploads (if implemented)
- [ ] Validate file types and sizes
- [ ] Scan uploads for malware
- [ ] Store files in Cloudflare R2, not on server
- [ ] Generate random filenames
- [ ] Implement upload rate limiting

### Monitoring & Logging
- [ ] Log authentication attempts
- [ ] Log admin actions
- [ ] Monitor for suspicious activity
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Regular security audit logs review
- [ ] Alert on multiple failed login attempts

### Dependencies
- [ ] Run `npm audit` regularly
- [ ] Keep dependencies up to date
- [ ] Review dependency licenses
- [ ] Use lock files (package-lock.json)
- [ ] Avoid dependencies with known vulnerabilities

### Code Security
- [ ] No sensitive data in client-side code
- [ ] No API keys in frontend
- [ ] Implement proper error handling (don't expose stack traces)
- [ ] Validate all user inputs on both client and server
- [ ] Use TypeScript for type safety
- [ ] Regular code reviews

## Post-Deployment

### Regular Maintenance
- [ ] Weekly dependency updates
- [ ] Monthly security audits
- [ ] Quarterly penetration testing
- [ ] Regular backup testing
- [ ] Monitor security advisories

### Incident Response
- [ ] Document incident response plan
- [ ] Have rollback procedures ready
- [ ] Maintain contact list for security issues
- [ ] Regular disaster recovery drills

### Compliance
- [ ] GDPR compliance (if applicable)
- [ ] Privacy policy published
- [ ] Terms of service published
- [ ] Cookie consent implemented
- [ ] Data retention policies defined

## Testing

### Security Testing
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention
- [ ] Test CSRF protection
- [ ] Test authentication bypass attempts
- [ ] Test authorization bypass attempts
- [ ] Test rate limiting
- [ ] Test file upload security
- [ ] Test payment flow security

### Automated Testing
- [ ] Set up automated security scanning
- [ ] Configure dependency vulnerability scanning
- [ ] Implement CI/CD security checks

## Emergency Contacts

- **Cloudflare Support**: [support link]
- **Database Provider**: [support link]
- **Payment Provider**: [Stripe support]
- **Security Team**: [your team contact]

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/security-headers)
- [Cloudflare Security](https://developers.cloudflare.com/fundamentals/basic-tasks/protect-your-origin-server/)
- [Stripe Security](https://stripe.com/docs/security)
