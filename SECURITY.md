# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in Gym Schedule Manager, please **do not** create a public GitHub issue. Instead:

1. Email: Create a private security advisory on GitHub
2. Include details about the vulnerability
3. Allow time for a patch before public disclosure

## Security Best Practices

### Environment Variables
- **Never commit `.env` files** - use `.env.example` instead
- Store database passwords securely
- Use strong passwords in production (NOT `postgres:postgres`)
- Rotate credentials regularly

### Database
- Change default PostgreSQL password before production
- Use prepared statements (already implemented)
- Enable SSL for remote connections
- Regular backups

### Docker
- Use specific versions (not `latest`)
- Scan images for vulnerabilities: `docker scan IMAGE_ID`
- Don't run containers as root unnecessarily
- Limit resource usage

### API Security
- Implement rate limiting for production
- Add authentication/authorization before public deployment
- Validate all user inputs
- Use HTTPS in production
- Add CORS restrictions for production

### Frontend
- Keep React and dependencies updated
- Sanitize user input
- Don't expose sensitive info in browser console
- Use Content Security Policy headers

## Dependencies

- Check for security updates: `npm audit`
- Fix vulnerabilities: `npm audit fix`
- Update regularly: `npm update`

## Deployment Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Set `NODE_ENV=production`
- [ ] Use strong database password
- [ ] Enable HTTPS
- [ ] Set up firewall rules
- [ ] Configure backup strategy
- [ ] Enable logging and monitoring
- [ ] Review CORS settings
- [ ] Implement rate limiting
- [ ] Add authentication if needed
- [ ] Review environment variables
- [ ] Test with `npm audit`

## Vulnerability Disclosure

We take security seriously. If you report a vulnerability responsibly:

1. We will acknowledge receipt within 48 hours
2. We'll work on a fix and provide timeline
3. We'll credit you for the discovery (if desired)
4. We'll work with you on public disclosure

## Contact

Security concerns: Create a private security advisory on GitHub

---

Stay safe! 🔒
