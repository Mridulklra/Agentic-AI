# 🚀 Vercel Deployment Guide

## Quick Deploy to Vercel

### Option 1: Import from GitHub (Recommended)

1. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project**
   - Click "Add New" → "Project"
   - Select "Import Git Repository"
   - Find: `AayushRathour/Drug-Repurposing-through-Agentic-AI`
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Other** (or leave blank)
   - Root Directory: `./` (leave as default)
   - Build Command: Leave empty (static site)
   - Output Directory: Leave empty
   - Install Command: Leave empty

4. **Environment Variables**
   - None required for this static prototype

5. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for deployment
   - Your site will be live at: `https://your-project-name.vercel.app`

### Option 2: Vercel CLI

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Navigate to project directory
cd "c:\All Programing\TechKalaA\Drug Suggestion  prototype"

# Login to Vercel
vercel login

# Deploy
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? `drug-repurposing-ai` (or your preferred name)
- In which directory is your code located? `./`
- Want to override settings? **N**

---

## ✅ What's Been Configured

### Clean URLs (No .html Extension)
- ✅ `vercel.json` configured with URL rewrites
- ✅ All HTML files updated to use clean paths
- ✅ Navigation links use `/input` instead of `/input.html`

**Examples:**
- `https://your-site.vercel.app/` → index.html
- `https://your-site.vercel.app/input` → input.html
- `https://your-site.vercel.app/processing` → processing.html
- `https://your-site.vercel.app/results` → results.html
- `https://your-site.vercel.app/admin` → admin.html

### Performance Optimizations
- ✅ CSS/JS files cached for 1 year (immutable)
- ✅ HTML files cached for 1 hour with revalidation
- ✅ Trailing slashes disabled

### Git Configuration
- ✅ `.gitignore` created (excludes node_modules, .env, etc.)
- ✅ Repository pushed to GitHub
- ✅ Ready for continuous deployment

---

## 🔄 Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- ✅ Deploy on every push to `main` branch
- ✅ Create preview deployments for pull requests
- ✅ Provide unique URLs for each deployment

**To update your live site:**
```bash
# Make changes to your files
git add .
git commit -m "Your commit message"
git push origin main
```

Vercel will automatically rebuild and deploy! 🎉

---

## 🌐 Custom Domain (Optional)

### Add Your Own Domain

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Domains"
3. Add your domain (e.g., `drugrepurpose.ai`)
4. Follow DNS configuration instructions
5. Wait for SSL certificate provisioning (~10 minutes)

**Supported Domain Providers:**
- GoDaddy, Namecheap, Cloudflare, etc.

---

## 🔍 Testing Your Deployment

After deployment, test these URLs:

- ✅ `https://your-site.vercel.app/` - Landing page
- ✅ `https://your-site.vercel.app/input` - Input form
- ✅ `https://your-site.vercel.app/processing` - Processing view
- ✅ `https://your-site.vercel.app/results` - Results dashboard
- ✅ `https://your-site.vercel.app/prototype-screens` - Demo gallery
- ✅ `https://your-site.vercel.app/admin` - Admin panel

**Test Workflow:**
1. Start at landing page
2. Click "Start Analysis"
3. Enter "Metformin" → "Standard Search"
4. Watch agents execute
5. View results with charts
6. Check admin panel

---

## 📊 Vercel Analytics (Optional)

Enable free analytics in your Vercel project:

1. Go to project settings
2. Click "Analytics" tab
3. Enable "Web Analytics"
4. View visitor stats, page views, and performance metrics

---

## 🐛 Troubleshooting

### Issue: 404 on clean URLs
**Solution:** Ensure `vercel.json` is in the root directory with `cleanUrls: true`

### Issue: Assets not loading
**Solution:** Check that CSS/JS paths use relative paths (`css/styles.css`, not `/css/styles.css`)

### Issue: Navigation breaks after deployment
**Solution:** All internal links should use clean URLs (`/input`, not `input.html`)

### Issue: Deployment fails
**Solution:** Check the Vercel build logs in dashboard for specific errors

---

## 📱 Mobile Testing

After deployment, test on actual devices:
- iOS Safari
- Android Chrome
- Desktop browsers (Chrome, Firefox, Safari, Edge)

---

## 🎯 Next Steps

1. ✅ **Deploy to Vercel** (follow Option 1 above)
2. ✅ **Test all pages** work with clean URLs
3. ✅ **Share your live URL** with team/judges
4. ⏭️ **Record demo video** (can use deployed site)
5. ⏭️ **Add custom domain** (optional)
6. ⏭️ **Enable analytics** (optional)

---

## 📞 Support

**Vercel Documentation:**
- [Deploying Static Sites](https://vercel.com/docs/concepts/deployments/overview)
- [Custom Domains](https://vercel.com/docs/concepts/projects/domains)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

**GitHub Repository:**
- [https://github.com/AayushRathour/Drug-Repurposing-through-Agentic-AI](https://github.com/AayushRathour/Drug-Repurposing-through-Agentic-AI)

---

## ✨ Your Site is Ready!

**Repository:** ✅ Pushed to GitHub  
**Configuration:** ✅ Vercel.json configured  
**Clean URLs:** ✅ All links updated  
**Ready to Deploy:** ✅ Just click "Import" in Vercel!

🎉 **Deploy now and share your live URL!**
