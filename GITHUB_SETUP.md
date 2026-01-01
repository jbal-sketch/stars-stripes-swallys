# Setting Up GitHub Repository

## Quick Setup Script

Run this command in your terminal:

```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
bash setup-github.sh
```

Or follow the manual steps below.

---

## Manual Setup Steps

### 1. Initialize Git and Commit

Open your terminal and run:

```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Stars, Stripes & Swallys PWA"
```

### 2. Create GitHub Repository

1. **Go to GitHub:**
   - Visit: https://github.com/new
   - Or click the "+" icon in the top right → "New repository"

2. **Repository Settings:**
   - **Repository name:** `stars-stripes-swallys` (or your preferred name)
   - **Description:** "PWA for Scottish football fans traveling to the 2026 World Cup"
   - **Visibility:** Choose Public or Private
   - **Important:** DO NOT check any boxes (no README, .gitignore, or license)
   - Click **"Create repository"**

### 3. Connect and Push

After creating the repository, GitHub will show you commands. Run these:

```bash
# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stars-stripes-swallys.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You may be prompted for your GitHub username and password/token.

---

## Important Notes

### Files NOT Committed (Protected by .gitignore)

These files are automatically excluded for security:
- `.env.local` - Contains your Supabase credentials (NEVER commit this!)
- `node_modules/` - Dependencies (too large, regenerated with `npm install`)
- `.next/` - Build files
- `.DS_Store` - macOS system files

### After Pushing to GitHub

1. **Add Environment Variables to Vercel:**
   When you deploy to Vercel, add your Supabase credentials in the Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. **Update README:**
   Consider adding setup instructions and screenshots to the README.md

3. **Add License:**
   If you want, add a LICENSE file (MIT, Apache, etc.)

---

## Troubleshooting

### "Permission denied" errors
- Make sure you're authenticated with GitHub
- You may need to use a Personal Access Token instead of password

### "Repository already exists"
- The remote might already be set
- Check with: `git remote -v`
- Remove and re-add if needed: `git remote remove origin`

### "Authentication failed"
- Use GitHub Personal Access Token instead of password
- Generate one at: https://github.com/settings/tokens

---

**Your code is ready to be pushed to GitHub!** 🎉

