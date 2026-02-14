# Deployment Guide - Cloudflare Pages

This guide will help you deploy the Marine Design & Smart IoT Commerce Platform to Cloudflare Pages.

## Prerequisites

- Cloudflare account
- GitHub repository (for automatic deployments)
- PostgreSQL database (Neon, Supabase, or similar)
- Stripe account (for payments)

## Step 1: Database Setup

### Option A: Neon (Recommended)

1. Go to [neon.tech](https://neon.tech) and create an account
2. Create a new project
3. Copy the connection string
4. Add to your `.env`:
```
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
```

### Option B: Supabase

1. Go to [supabase.com](https://supabase.com) and create a project
2. Get the connection string from Settings → Database
3. Add to `.env`

## Step 2: Initialize Database

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database
npx prisma db seed
```

## Step 3: Environment Variables

Create a `.env.production` file with:

```bash
# Database
DATABASE_URL="your-production-database-url"

# NextAuth
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="https://your-domain.pages.dev"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudflare R2 (for images)
CLOUDFLARE_R2_ACCOUNT_ID="your-account-id"
CLOUDFLARE_R2_ACCESS_KEY_ID="your-access-key"
CLOUDFLARE_R2_SECRET_ACCESS_KEY="your-secret-key"
CLOUDFLARE_R2_BUCKET_NAME="marine-platform-images"

# Email
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"
```

## Step 4: Cloudflare Pages Setup

### Via GitHub (Recommended)

1. Push your code to GitHub
2. Go to Cloudflare Dashboard → Pages
3. Click "Create a project"
4. Connect your GitHub repository
5. Configure build settings:
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
   - **Root directory**: `/`

6. Add environment variables from `.env.production`

7. Click "Save and Deploy"

### Via Wrangler CLI

1. Install Wrangler:
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Build the project:
```bash
npm run build
```

4. Deploy:
```bash
npx @cloudflare/next-on-pages
wrangler pages deploy .vercel/output/static
```

## Step 5: Configure Custom Domain

1. Go to your Cloudflare Pages project
2. Click "Custom domains"
3. Add your domain
4. Update DNS records as instructed

## Step 6: Set Up Stripe Webhooks

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-domain.com/api/payment/webhook`
3. Select events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
4. Copy webhook secret to environment variables

## Step 7: Configure Cloudflare R2 (Image Storage)

1. Go to Cloudflare Dashboard → R2
2. Create a bucket: `marine-platform-images`
3. Create API token with R2 permissions
4. Add credentials to environment variables

## Step 8: Test Deployment

1. Visit your deployed site
2. Test key features:
   - Landing page loads
   - User registration
   - Login
   - Browse products
   - Admin dashboard (login as admin)

## Admin Access

Default admin credentials (change immediately):
- Email: `admin@marinedesign.com`
- Password: `admin123`

## Troubleshooting

### Build Fails

- Check that all dependencies are in `package.json`
- Ensure environment variables are set
- Review build logs in Cloudflare dashboard

### Database Connection Issues

- Verify DATABASE_URL is correct
- Check if database allows connections from Cloudflare IPs
- Ensure SSL mode is enabled

### Authentication Not Working

- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear cookies and try again

## Performance Optimization

1. **Enable Caching**:
   - Static assets are automatically cached by Cloudflare CDN
   - Configure cache rules in Cloudflare dashboard

2. **Image Optimization**:
   - Use Next.js Image component
   - Store images in Cloudflare R2
   - Enable automatic WebP conversion

3. **Database Optimization**:
   - Add indexes to frequently queried fields
   - Use connection pooling
   - Consider read replicas for high traffic

## Security Checklist

- [ ] Change default admin password
- [ ] Enable HTTPS only
- [ ] Set up rate limiting
- [ ] Configure CORS properly
- [ ] Enable Cloudflare WAF
- [ ] Set up security headers
- [ ] Regular security audits

## Monitoring

1. **Cloudflare Analytics**:
   - Monitor traffic and performance
   - Set up alerts for errors

2. **Database Monitoring**:
   - Monitor query performance
   - Set up alerts for connection issues

3. **Error Tracking**:
   - Consider integrating Sentry or similar
   - Monitor API errors

## Backup Strategy

1. **Database Backups**:
   - Enable automatic backups in Neon/Supabase
   - Test restore procedures

2. **Code Backups**:
   - GitHub repository serves as backup
   - Tag releases for easy rollback

## Support

For deployment issues:
- Cloudflare Docs: https://developers.cloudflare.com/pages/
- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://www.prisma.io/docs

## Next Steps

After successful deployment:
1. Set up monitoring and alerts
2. Configure email templates
3. Add more products
4. Customize branding
5. Set up analytics (Google Analytics, etc.)
6. Configure backup procedures
7. Plan scaling strategy
