# Static Export to Bluehost - Alternative Method

⚠️ **WARNING:** This method disables Server Actions and dynamic features.

## Changes Required for Static Export

### 1. Update next.config.js

Add to next.config.js:
```javascript
const nextConfig = {
  output: 'export',  // Enable static export
  images: {
    unoptimized: true,  // Required for static export
  },
  // ... rest of config
}
```

### 2. Replace Contact Form

The current Server Action won't work in static export. Options:

**Option A: Use Formspree (Free)**
1. Sign up at https://formspree.io
2. Create a form, get endpoint
3. Update ContactForm.tsx:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)

  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  if (response.ok) {
    setSubmitStatus('success')
    // Reset form
  } else {
    setSubmitStatus('error')
  }
  setIsSubmitting(false)
}
```

**Option B: Use Netlify Forms**
**Option C: Use Google Forms embed**
**Option D: Use mailto link**

### 3. Build Static Site

```bash
npm run build
```

This creates an `out/` folder with static files.

### 4. Upload to Bluehost

1. Login to Bluehost cPanel
2. Go to File Manager
3. Navigate to public_html (or your domain folder)
4. Delete existing files
5. Upload contents of `out/` folder
6. Make sure index.html is in root

### 5. Configure .htaccess (for routing)

Create .htaccess in public_html:
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /$1.html [L]
```

## Limitations of Static Export

❌ No Server Actions (contact form breaks)
❌ No API routes
❌ No dynamic robots.txt/sitemap (becomes static)
❌ No Image Optimization
❌ No ISR (Incremental Static Regeneration)
❌ No middleware

## Recommendation

**Use Vercel + Bluehost domain instead** (see main deployment guide)
