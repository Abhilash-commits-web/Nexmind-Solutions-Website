# Nexmind Solutions - Deployment Guide

## 🎯 RECOMMENDED: Vercel + Bluehost Domain

**Why this is the best option:**
- ✅ Keeps all Next.js features working (Server Actions, contact form)
- ✅ Free hosting (Vercel free tier supports commercial sites)
- ✅ Automatic SSL certificate
- ✅ Global CDN (fast worldwide)
- ✅ Automatic deployments from GitHub
- ✅ You still use your Bluehost domain name

---

## 📋 Complete Deployment Steps

### Phase 1: Deploy to Vercel (10 minutes)

#### Step 1: Prepare Your Code

```bash
# Make sure you're in the project directory
cd /Users/abhilashrajan/Developer/Nexmind-Solutions-Website

# Create .gitignore if needed
echo "node_modules/
.next/
.env.local
.env
.DS_Store" > .gitignore
```

#### Step 2: Push to GitHub

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Nexmind Solutions website ready for production"

# Create GitHub repo at: https://github.com/new
# Name it: nexmind-website

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/nexmind-website.git
git branch -M main
git push -u origin main
```

#### Step 3: Deploy to Vercel

**Method A: Via GitHub (Recommended)**

1. Go to https://vercel.com/signup
2. Sign up with your GitHub account
3. Click "New Project"
4. Import your `nexmind-website` repository
5. Vercel auto-detects Next.js - no config needed
6. Click "Deploy"
7. Wait 2-3 minutes for deployment

**Method B: Via CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts, then deploy to production:
vercel --prod
```

#### Step 4: Configure Environment Variables in Vercel

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add these variables:

```
NEXT_PUBLIC_SITE_URL = https://nexmind.ai
CONTACT_EMAIL = info@nexmind.co.in
SUPPORT_EMAIL = info@nexmind.co.in
```

When you're ready to connect a CRM:
```
CRM_API_URL = https://your-crm-api.com/endpoint
CRM_API_KEY = your_api_key_here
```

3. Redeploy after adding variables:
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Click "Redeploy"

---

### Phase 2: Point Bluehost Domain to Vercel (15 minutes)

#### Step 1: Add Domain in Vercel

1. In Vercel Dashboard → Settings → Domains
2. Click "Add Domain"
3. Enter your domain (e.g., `nexmind.ai`)
4. If you also want www, add `www.nexmind.ai`
5. Vercel will show DNS configuration instructions

#### Step 2: Configure DNS in Bluehost

**Login to Bluehost:**
- Go to https://my.bluehost.com
- Click "Domains" in the left sidebar

**Option A: Change Nameservers (Simplest - Recommended)**

1. Click "Manage" next to your domain
2. Click "Nameservers" tab
3. Select "Custom Nameservers"
4. Replace with Vercel nameservers:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
5. Click "Save Changes"

⚠️ **Note:** This will disable Bluehost email. If you need Bluehost email, use Option B.

**Option B: Add DNS Records (If You Need Bluehost Email)**

1. Click "Manage" next to your domain
2. Click "DNS" or "Advanced DNS"
3. Add these records:

**For apex domain (nexmind.ai):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: Automatic
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: Automatic
```

4. **Important:** Delete conflicting records:
   - Remove old A records pointing to Bluehost IP
   - Remove old CNAME for www
   - Keep MX records (for email)

5. Click "Save Changes"

#### Step 3: Verify Domain in Vercel

1. Back in Vercel → Domains
2. Click "Verify" next to your domain
3. If DNS is correct, it will verify (may take a few minutes)

#### Step 4: Wait for DNS Propagation

- DNS changes take 5 minutes to 48 hours (usually 1-2 hours)
- Check propagation: https://www.whatsmydns.net/#A/nexmind.ai
- Once propagated, Vercel auto-provisions SSL certificate

---

### Phase 3: Test Your Live Site

1. **Visit your domain:**
   - https://nexmind.ai
   - https://www.nexmind.ai

2. **Test all pages:**
   - Homepage: https://nexmind.ai
   - Pricing: https://nexmind.ai/pricing
   - Contact: https://nexmind.ai/contact
   - About: https://nexmind.ai/about
   - Solutions: https://nexmind.ai/solutions/saas
   - Resources: https://nexmind.ai/resources
   - Integrations: https://nexmind.ai/integrations

3. **Test contact form:**
   - Fill out form at /contact
   - Check browser console for submission logs
   - Verify success/error messages display

4. **Check SEO files:**
   - https://nexmind.ai/robots.txt
   - https://nexmind.ai/sitemap.xml

5. **Verify SSL:**
   - Look for padlock icon in browser
   - Should say "Connection is secure"

---

### Phase 4: Post-Deployment Tasks

#### 1. Submit Sitemap to Google

1. Go to https://search.google.com/search-console
2. Add property: https://nexmind.ai
3. Verify ownership (DNS TXT record or HTML file)
4. Submit sitemap: https://nexmind.ai/sitemap.xml

#### 2. Set Up Analytics (Optional)

**Google Analytics:**
1. Create GA4 property: https://analytics.google.com
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to Vercel environment variables:
   ```
   NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX
   ```
4. Add tracking code to `app/layout.tsx`:

```typescript
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <Script id="google-analytics">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  )
}
```

#### 3. Connect CRM for Contact Form

In `app/actions/contact.ts`, replace the TODO section:

```typescript
// Replace lines 32-47 with your actual CRM integration

// Example: HubSpot
const response = await fetch('https://api.hubapi.com/contacts/v1/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.CRM_API_KEY}`,
  },
  body: JSON.stringify({
    properties: [
      { property: 'firstname', value: data.name },
      { property: 'email', value: data.email },
      { property: 'company', value: data.company },
      { property: 'jobtitle', value: data.role },
    ],
  }),
})

if (!response.ok) throw new Error('CRM submission failed')
```

#### 4. Security Audit

1. Check security headers: https://securityheaders.com/?q=nexmind.ai
   - Should score A or A+

2. Check SSL: https://www.ssllabs.com/ssltest/analyze.html?d=nexmind.ai
   - Should score A or A+

3. Run Lighthouse audit in Chrome DevTools:
   - Performance: 90+
   - SEO: 95+
   - Accessibility: 90+
   - Best Practices: 95+

---

## 🔄 Ongoing Maintenance

### Automatic Deployments

Once connected to GitHub, Vercel auto-deploys:
- ✅ Every `git push` to main branch = production deployment
- ✅ Pull requests get preview URLs
- ✅ Rollback to previous version anytime

### Making Updates

```bash
# Make changes locally
# Test: npm run dev

# Commit and push
git add .
git commit -m "Update pricing page"
git push

# Vercel auto-deploys in 2-3 minutes
```

### Monitoring

- **Vercel Dashboard:** Monitor deployments, errors, analytics
- **Google Search Console:** Monitor SEO, indexing
- **Google Analytics:** Monitor traffic, conversions

---

## 🆘 Troubleshooting

### Domain Not Working

**Problem:** Domain shows Bluehost parking page
**Solution:**
- Check DNS propagation: https://www.whatsmydns.net
- Wait up to 48 hours
- Verify DNS records in Bluehost match Vercel instructions

### SSL Certificate Error

**Problem:** "Not Secure" warning
**Solution:**
- Vercel auto-provisions SSL after DNS verification
- Wait for DNS to fully propagate
- Check Vercel → Domains → SSL status

### Contact Form Not Working

**Problem:** Form shows error message
**Solution:**
- Check browser console for errors
- Verify environment variables in Vercel
- Check `app/actions/contact.ts` server logs in Vercel dashboard

### 404 on Subpages

**Problem:** /pricing shows 404
**Solution:**
- This shouldn't happen with Vercel
- Check deployment build logs
- Verify all pages built successfully

---

## 💰 Cost Breakdown

**Vercel Hosting:** $0/month (free tier)
- 100GB bandwidth
- Unlimited sites
- Automatic SSL
- Global CDN

**Bluehost Domain:** ~$15/year (your existing cost)

**Total Monthly Cost:** $0 hosting + $1.25/month domain = **$1.25/month**

---

## ✅ Success Checklist

- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel successfully
- [ ] Domain added in Vercel
- [ ] DNS configured in Bluehost
- [ ] SSL certificate verified (padlock icon)
- [ ] All pages load correctly
- [ ] Contact form tested
- [ ] robots.txt accessible
- [ ] sitemap.xml accessible
- [ ] Google Search Console configured
- [ ] Analytics installed (optional)
- [ ] Security headers verified
- [ ] Lighthouse audit passed

---

**You're Live! 🎉**

Visit your site: https://nexmind.ai
