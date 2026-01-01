#!/bin/bash

# Exact commands for jbal-sketch GitHub account
# Run these in your terminal

cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"

# Step 1: Initialize git and commit (if not already done)
git init
git add .
git commit -m "Initial commit: Stars, Stripes & Swallys PWA"

# Step 2: Add remote with your GitHub username
git remote add origin https://github.com/jbal-sketch/stars-stripes-swallys.git

# Step 3: Set branch to main
git branch -M main

# Step 4: Push to GitHub (Keychain will handle authentication)
git push -u origin main

echo ""
echo "✅ If successful, your repo will be at:"
echo "   https://github.com/jbal-sketch/stars-stripes-swallys"

