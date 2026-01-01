# Commands to Push to GitHub

Since your GitHub credentials are in Keychain, run these commands in your terminal:

```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"

# Step 1: Initialize git and commit (if not already done)
git init
git add .
git commit -m "Initial commit: Stars, Stripes & Swallys PWA"

# Step 2: Add remote (REPLACE YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/stars-stripes-swallys.git

# Step 3: Set branch to main
git branch -M main

# Step 4: Push to GitHub (Keychain will handle authentication)
git push -u origin main
```

**Important:** 
- Replace `YOUR_USERNAME` with your actual GitHub username
- Make sure you've created the repository on GitHub first at https://github.com/new
- Your Keychain credentials will be used automatically

---

## Quick Check: What's Your GitHub Username?

If you're not sure, you can find it by:
1. Going to https://github.com
2. Looking at the top right - your username is shown there
3. Or check your profile URL: https://github.com/YOUR_USERNAME

