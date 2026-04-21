# Deployment Guide

## Submission Checklist
- [ ] Live URL (Vercel / Netlify / GitHub Pages)
- [ ] Public GitHub Repository with:
  - [ ] Clean code + clear folder structure
  - [ ] Meaningful commits
  - [ ] README.md (tech stack, setup instructions, design decisions, AI tools used)
- [ ] Email to: **medi@liat.ai** with live URL + GitHub repo link

---

## Deploying to Vercel (Recommended — Free)

### Step 1: Create a Vercel Account
1. Go to [https://vercel.com](https://vercel.com)
2. Sign up with your GitHub account (recommended)

### Step 2: Push Code to GitHub
1. Create a new **public** repository on [https://github.com](https://github.com)
2. Initialize git in the project folder:
   ```bash
   git init
   git add .
   git commit -m "feat: initial Mall of America sales deck"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 3: Deploy on Vercel
1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Vercel auto-detects Vite — settings will be pre-configured:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click "Deploy"
5. Vercel gives you a live URL like `https://your-project.vercel.app`

---

## Alternative: Netlify
1. Run `npm run build` locally
2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag-and-drop the `dist/` folder
4. Get an instant live link

---

## Notes
- Each push to your GitHub `main` branch auto-redeploys on Vercel
- The free tier is completely sufficient for this assignment
