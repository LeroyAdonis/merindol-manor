# Merindol Manor - Deployment Checklist

Use this checklist before deploying to production.

## Pre-Deployment Tasks

### 1. Environment Variables ✓

Ensure all environment variables are set in your hosting platform:

```env
# Database (Required)
DATABASE_URL=postgresql://...neon.tech/neondb?sslmode=require

# Authentication (Required)
BETTER_AUTH_SECRET=<generate-strong-random-secret>
BETTER_AUTH_URL=https://your-domain.com

# Email (Optional but recommended)
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
SMTP_FROM=noreply@merindolmanor.com

# Admin
ADMIN_EMAIL=admin@merindolmanor.com
```

### 2. Database Setup ✓

- [ ] Neon Postgres database created
- [ ] Connection string tested
- [ ] Schema pushed: `npm run db:push`
- [ ] Data seeded: `npm run db:seed`
- [ ] Test queries working

### 3. Images & Assets ✓

- [ ] All hero images added to `public/images/`
- [ ] Room images added (4 per room)
- [ ] Activity images added
- [ ] Logo/favicon added
- [ ] Images optimized (WebP format, compressed)

### 4. Content Review ✓

- [ ] Room descriptions reviewed
- [ ] Contact information verified
- [ ] Phone number correct: +27 81 763 0798
- [ ] Email correct: info@merindolmanor.com
- [ ] Address correct: 40 Church Street, Riebeek West
- [ ] Booking URL working: https://book.nightsbridge.com/22916
- [ ] Social media links updated

### 5. Testing ✓

**Functionality:**
- [ ] All pages load without errors
- [ ] Navigation works on desktop and mobile
- [ ] Contact form submits successfully
- [ ] Booking form submits successfully
- [ ] Forms show success/error messages
- [ ] External booking link opens correctly
- [ ] Admin login works
- [ ] Admin dashboard loads

**Responsive Design:**
- [ ] Mobile (375px - 767px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (1024px+)
- [ ] Mobile menu works
- [ ] Images scale properly

**Performance:**
- [ ] Lighthouse score > 90
- [ ] Images lazy loading
- [ ] No console errors
- [ ] Fast page load times

**SEO:**
- [ ] Meta titles on all pages
- [ ] Meta descriptions on all pages
- [ ] Open Graph tags
- [ ] Sitemap generated
- [ ] Robots.txt configured

### 6. Security ✓

- [ ] HTTPS enabled
- [ ] Environment variables not in code
- [ ] Better Auth secret is strong
- [ ] Database connection uses SSL
- [ ] CORS configured properly
- [ ] Rate limiting considered

### 7. Email Configuration ✓

- [ ] SMTP credentials configured
- [ ] Test contact form email
- [ ] Test booking inquiry email
- [ ] Email templates look good
- [ ] Sender email verified

## Deployment Steps

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import from GitHub
   - Select repository

3. **Configure Project**
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Add Environment Variables**
   - Copy all from `.env.local`
   - Update `BETTER_AUTH_URL` to production domain

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Visit deployed URL

6. **Post-Deploy**
   - Test all functionality
   - Verify forms work
   - Check database connection
   - Test admin login

### Option 2: Netlify

Similar process:
1. Push to GitHub
2. Import to Netlify
3. Configure build settings
4. Add environment variables
5. Deploy

### Option 3: Custom Server (VPS)

```bash
# On your server
npm run build
npm run start

# With PM2 for process management
pm2 start npm --name "merindol-manor" -- start
pm2 save
pm2 startup
```

## Post-Deployment Verification

### Immediate Checks (First 30 Minutes)

- [ ] Visit homepage - loads correctly
- [ ] Check all navigation links
- [ ] Test contact form submission
- [ ] Verify email notifications arrive
- [ ] Test booking form
- [ ] Check mobile responsiveness
- [ ] Verify images load
- [ ] Test admin login
- [ ] Check external booking link

### First 24 Hours

- [ ] Monitor error logs
- [ ] Check form submissions in admin
- [ ] Verify email delivery
- [ ] Test from different devices
- [ ] Check performance metrics
- [ ] Review analytics setup

### First Week

- [ ] Gather user feedback
- [ ] Monitor database usage
- [ ] Check email deliverability
- [ ] Review any error reports
- [ ] Optimize if needed

## DNS Configuration

If using custom domain:

```
Type    Name    Value                       TTL
A       @       76.76.21.21                 3600
CNAME   www     your-app.vercel.app         3600
```

Update in Vercel:
- Add domain in project settings
- Verify DNS configuration
- Enable HTTPS

## Monitoring Setup

### Recommended Tools

1. **Vercel Analytics** (built-in)
   - Page views
   - Performance metrics
   - Error tracking

2. **Google Analytics**
   - Add tracking ID to environment variables
   - Implement in layout.tsx

3. **Sentry** (error tracking)
   - Catch runtime errors
   - Monitor performance

4. **Uptime Robot** (availability)
   - Monitor site uptime
   - Email alerts for downtime

## Backup Strategy

### Database Backups
- Neon provides automatic backups
- Consider additional backup solution
- Test restore procedure

### Code Backups
- Git repository (primary)
- GitHub (remote)
- Local backup

### Content Backups
- Export database monthly
- Backup uploaded images
- Document content changes

## Rollback Plan

If issues occur after deployment:

1. **Quick Fix Available**
   ```bash
   git revert <commit-hash>
   git push
   # Vercel auto-deploys
   ```

2. **Revert to Previous Deployment**
   - Go to Vercel dashboard
   - Find previous deployment
   - Click "Promote to Production"

3. **Emergency Rollback**
   - Keep previous version URL handy
   - Update DNS if needed
   - Investigate issue offline

## Performance Targets

- **Lighthouse Score**: > 90 (all categories)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## SEO Checklist

- [ ] Sitemap submitted to Google
- [ ] Google Search Console configured
- [ ] Meta descriptions < 160 characters
- [ ] Title tags < 60 characters
- [ ] Alt text on all images
- [ ] Structured data added
- [ ] Schema.org markup

## Final Pre-Launch Review

**Technical:**
- [ ] All tests passing
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Build succeeds
- [ ] Performance acceptable

**Content:**
- [ ] All copy proofread
- [ ] Contact info verified
- [ ] Links tested
- [ ] Images optimized
- [ ] CTAs working

**Legal:**
- [ ] Privacy policy added
- [ ] Terms of service added
- [ ] Cookie consent (if required)
- [ ] GDPR compliance (if applicable)

## Launch Day Tasks

1. **Morning of Launch**
   - [ ] Final content review
   - [ ] Test all forms
   - [ ] Verify contact details
   - [ ] Check mobile view

2. **Deploy to Production**
   - [ ] Deploy from main branch
   - [ ] Monitor build process
   - [ ] Verify deployment success

3. **Post-Launch (First Hour)**
   - [ ] Test live site thoroughly
   - [ ] Submit to Google
   - [ ] Announce on social media
   - [ ] Monitor for issues

4. **End of Day**
   - [ ] Review analytics
   - [ ] Check form submissions
   - [ ] Monitor error logs
   - [ ] Celebrate! 🎉

## Support & Maintenance

### Regular Updates
- Weekly: Review bookings and messages
- Monthly: Content updates
- Quarterly: Security updates
- Annually: Major feature additions

### Emergency Contacts
- Hosting: Vercel support
- Database: Neon support
- Email: SMTP provider
- Domain: DNS provider

---

**Ready to Deploy?** 
Check off all items above, then proceed with deployment! 🚀

Good luck with the launch of Merindol Manor! 🏡
