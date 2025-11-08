# Deployment Guide - EZZY Student Portal

This guide will walk you through deploying the EZZY Student Portal to GitHub and Netlify.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account
- Netlify account (free tier is sufficient)

## 🔧 Step 1: Prepare Your Project

The project is already configured with:
- ✅ `.gitignore` - Excludes unnecessary files
- ✅ `netlify.toml` - Netlify configuration
- ✅ `public/_redirects` - SPA routing support
- ✅ GitHub Actions workflow (optional)
- ✅ Updated `package.json` with project details
- ✅ SEO-optimized `index.html`

## 🚀 Step 2: Deploy to GitHub

### Initialize Git Repository (if not already done)

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: EZZY Student Portal"
```

### Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `ezzy-student-portal`
   - **Description**: "EZZY International Open University Student Portal"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README (we already have one)
5. Click "Create repository"

### Push to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ezzy-student-portal.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🌐 Step 3: Deploy to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended)

1. **Sign in to Netlify**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign in or create a free account

2. **Import from GitHub**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub account
   - Select your `ezzy-student-portal` repository

3. **Configure Build Settings**
   - Netlify will auto-detect settings from `netlify.toml`
   - Verify the settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

4. **Wait for Deployment**
   - Netlify will build and deploy your site
   - This usually takes 1-3 minutes
   - You'll get a random URL like `random-name-123456.netlify.app`

5. **Custom Domain (Optional)**
   - Go to "Site settings" → "Domain management"
   - Click "Add custom domain"
   - Follow the instructions to set up your domain

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize Netlify site
netlify init

# Deploy to production
netlify deploy --prod
```

## 🔄 Step 4: Continuous Deployment

Once connected to GitHub, Netlify will automatically:
- ✅ Deploy when you push to the `main` branch
- ✅ Create preview deployments for pull requests
- ✅ Show build logs and errors

### Making Updates

```bash
# Make your changes to the code

# Stage changes
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub (triggers automatic deployment)
git push origin main
```

## 🎨 Step 5: Configure Site Settings

### Update Site Name
1. Go to "Site settings" → "General"
2. Click "Change site name"
3. Enter a custom name like `ezzy-student-portal`
4. Your site will be available at `ezzy-student-portal.netlify.app`

### Environment Variables (if needed)
1. Go to "Site settings" → "Environment variables"
2. Add any required environment variables
3. Redeploy the site

## ✅ Verification Checklist

After deployment, verify:
- [ ] Site loads correctly at the Netlify URL
- [ ] Login page displays with logo and motto
- [ ] Can log in with demo credentials (UISVM1074 / password123)
- [ ] Dashboard loads after login
- [ ] Navigation works (sidebar, links)
- [ ] Responsive design works on mobile
- [ ] All images load correctly
- [ ] No console errors in browser DevTools

## 🐛 Troubleshooting

### Build Fails
- Check the build logs in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Try building locally: `npm run build`

### 404 Errors on Refresh
- Verify `public/_redirects` file exists
- Check `netlify.toml` redirect rules

### Images Not Loading
- Ensure images are in the `public/images/` folder
- Check image paths start with `/images/`

### Styling Issues
- Clear browser cache
- Check if Tailwind CSS is building correctly
- Verify `postcss.config.js` and `tailwind.config.js`

## 📊 Monitoring

### Netlify Analytics (Optional)
- Enable in "Site settings" → "Analytics"
- Track page views, unique visitors, bandwidth

### Performance
- Use Lighthouse in Chrome DevTools
- Check Core Web Vitals
- Optimize images if needed

## 🔒 Security

The deployment includes:
- ✅ Security headers (X-Frame-Options, XSS Protection)
- ✅ HTTPS by default
- ✅ Content Security Policy headers
- ✅ Cache control for assets

## 📱 Sharing Your Site

Once deployed, share your site:
- **URL**: `https://your-site-name.netlify.app`
- **QR Code**: Generate from Netlify dashboard
- **Social Media**: Use the site preview image

## 🎉 Success!

Your EZZY Student Portal is now live! 

**Next Steps:**
- Add a custom domain
- Set up form submissions (if needed)
- Configure serverless functions (if needed)
- Monitor site performance
- Gather user feedback

---

**Need Help?**
- Netlify Docs: https://docs.netlify.com
- GitHub Docs: https://docs.github.com
- Project Issues: Create an issue in your GitHub repository
