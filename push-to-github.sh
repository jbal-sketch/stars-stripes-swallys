#!/bin/bash

# Script to push to GitHub
# Replace YOUR_USERNAME with your actual GitHub username before running

echo "🚀 Setting up Git and pushing to GitHub..."
echo ""

# Step 1: Initialize git (if not already done)
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Stars, Stripes & Swallys PWA"
    echo "✅ Git initialized and committed"
else
    echo "✅ Git repository already initialized"
fi

# Step 2: Add remote (REPLACE YOUR_USERNAME with your GitHub username)
echo ""
echo "Adding GitHub remote..."
echo "⚠️  Make sure to replace YOUR_USERNAME with your actual GitHub username!"
echo ""
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required!"
    exit 1
fi

# Check if remote already exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "Remote 'origin' already exists. Removing it..."
    git remote remove origin
fi

git remote add origin "https://github.com/${GITHUB_USERNAME}/stars-stripes-swallys.git"
echo "✅ Remote added: https://github.com/${GITHUB_USERNAME}/stars-stripes-swallys.git"

# Step 3: Rename branch to main
echo ""
echo "Setting branch to main..."
git branch -M main
echo "✅ Branch set to main"

# Step 4: Push to GitHub
echo ""
echo "Pushing to GitHub..."
echo "You may be prompted for your GitHub username and password/token"
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "View your repository at: https://github.com/${GITHUB_USERNAME}/stars-stripes-swallys"
else
    echo ""
    echo "❌ Push failed. Common issues:"
    echo "   - Repository doesn't exist on GitHub (create it first at github.com/new)"
    echo "   - Authentication failed (use Personal Access Token instead of password)"
    echo "   - Network issues"
fi

