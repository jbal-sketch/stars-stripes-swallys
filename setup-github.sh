#!/bin/bash

# Script to initialize git and prepare for GitHub
# Run this in your terminal: bash setup-github.sh

echo "🚀 Setting up Git repository..."

# Initialize git
git init

# Add all files (except those in .gitignore)
git add .

# Create initial commit
git commit -m "Initial commit: Stars, Stripes & Swallys PWA

- Next.js 14 with App Router
- Supabase integration for auth and database
- Three main tabs: Swally Map, Convoy Board, Kit Bag
- PWA configuration with manifest and icons
- Mobile-first design with dark theme
- WhatsApp deep link integration for convoy posts"

echo ""
echo "✅ Git repository initialized and committed!"
echo ""
echo "Next steps to create GitHub repository:"
echo ""
echo "1. Go to https://github.com/new"
echo "2. Repository name: stars-stripes-swallys (or your preferred name)"
echo "3. Choose Public or Private"
echo "4. DO NOT initialize with README, .gitignore, or license"
echo "5. Click 'Create repository'"
echo ""
echo "6. Then run these commands (GitHub will show them after creating the repo):"
echo "   git remote add origin https://github.com/YOUR_USERNAME/stars-stripes-swallys.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""

