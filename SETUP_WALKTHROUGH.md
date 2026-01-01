# Setup Walkthrough: Stars, Stripes & Swallys

Follow these 5 steps to get your app running locally.

---

## Step 1: Install Dependencies

**What you're doing:** Installing all the Node.js packages the app needs (Next.js, React, Supabase, etc.)

**Commands to run:**

```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
npm install
```

**What to expect:**
- This will take 1-2 minutes
- You'll see a lot of package names scrolling by
- At the end, you should see something like:
  ```
  added 500+ packages, and audited 501 packages in 45s
  ```

**If you get errors:**
- Make sure you have Node.js installed (version 18 or higher)
- Check with: `node --version`
- If not installed, download from [nodejs.org](https://nodejs.org/)

---

## Step 2: Set Up Supabase

**What you're doing:** Creating a free database and authentication service for your app.

### 2a. Create a Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" or "Sign up"
3. Sign up with GitHub (easiest) or email
4. Create a new organization (if prompted)

### 2b. Create a New Project

1. Click "New Project"
2. Fill in:
   - **Name:** `stars-stripes-swallys` (or any name you like)
   - **Database Password:** Create a strong password (save it somewhere safe!)
   - **Region:** Choose closest to you (e.g., `US East` for US users)
3. Click "Create new project"
4. Wait 2-3 minutes for the project to initialize

### 2c. Run the Database Setup SQL

1. In your Supabase project dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `lib/supabase-setup.sql` from this project
4. Copy **ALL** the contents (Cmd+A, then Cmd+C)
5. Paste it into the SQL Editor in Supabase
6. Click **"Run"** (or press Cmd+Enter)
7. You should see: `Success. No rows returned` or similar success message

**What this does:**
- Creates 4 database tables (profiles, pubs, convoy_posts, safety_acknowledgments)
- Sets up security rules
- Inserts 20 initial pub locations (10 in Boston, 10 in Miami)

### 2d. Get Your API Keys

1. In Supabase dashboard, click **"Settings"** (gear icon) in left sidebar
2. Click **"API"** under Project Settings
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public key** (a long string starting with `eyJ...`)

**Keep this tab open** - you'll need these in the next step!

---

## Step 3: Create Environment Variables File

**What you're doing:** Telling the app where to find your Supabase database.

### 3a. Create the `.env.local` file

In your project root directory, create a new file called `.env.local`

**Quick way to do this:**
```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
touch .env.local
```

### 3b. Add Your Supabase Credentials

Open `.env.local` in your editor and paste this template:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Now replace the placeholders:**
1. Copy your **Project URL** from Supabase (Step 2d)
2. Paste it after `NEXT_PUBLIC_SUPABASE_URL=`
3. Copy your **anon public key** from Supabase
4. Paste it after `NEXT_PUBLIC_SUPABASE_ANON_KEY=`

**Example of what it should look like:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.abcdefghijklmnopqrstuvwxyz1234567890
```

**Important:** 
- No quotes around the values
- No spaces around the `=` sign
- Save the file!

---

## Step 4: Generate PWA Icons

**What you're doing:** Creating the app icons that appear when users install the PWA on their phones.

### Option A: Quick Placeholder Icons (For Testing)

If you just want to test the app quickly, you can create simple colored squares:

**Using ImageMagick (if installed):**
```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup/public"
convert -size 192x192 xc:#004B91 icon-192.png
convert -size 512x512 xc:#004B91 icon-512.png
```

**Or using any image editor:**
1. Create a 192x192 pixel image, fill with color #004B91 (Scottish Navy Blue)
2. Save as `public/icon-192.png`
3. Create a 512x512 pixel image, fill with color #004B91
4. Save as `public/icon-512.png`

### Option B: Proper Icons (For Production)

1. Design or find an app logo/icon
2. Use an online tool:
   - [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)
3. Export as:
   - `public/icon-192.png` (192x192 pixels)
   - `public/icon-512.png` (512x512 pixels)

**Note:** The app will work without these icons, but PWA installation won't work properly. You can add them later if needed for testing.

---

## Step 5: Run the Development Server

**What you're doing:** Starting the local development server so you can see and test your app.

### 5a. Start the Server

```bash
cd "/Users/janetbalneaves/Documents/Cursor Projects/Scotland World Cup"
npm run dev
```

**What to expect:**
- You'll see output like:
  ```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Ready in 2.5s
  ```
- The server is now running!

### 5b. Open in Browser

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see the login screen!

### 5c. Test the App

1. **Sign up:**
   - Enter your email address
   - Click "Send Magic Link"
   - Check your email for the magic link
   - Click the link to log in

2. **Set your username:**
   - You'll be prompted to create a username
   - Choose something unique (letters, numbers, underscores only)

3. **Acknowledge safety warning:**
   - Read the safety disclaimer
   - Click "I Understand"

4. **Explore the app:**
   - Try the three tabs: Swally Map, The Convoy, Kit Bag
   - Create a convoy post
   - Check out the pubs

### 5d. Stop the Server

When you're done testing:
- Press `Ctrl+C` in the terminal to stop the server

---

## Troubleshooting

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` folder and `package-lock.json`, then run `npm install`

### Supabase connection errors
- Double-check your `.env.local` file has the correct values
- Make sure there are no extra spaces or quotes
- Restart the dev server after changing `.env.local`

### Database errors
- Go back to Supabase SQL Editor
- Make sure you ran the entire `supabase-setup.sql` file
- Check that all tables were created (go to Table Editor in Supabase)

### Port 3000 already in use
- Stop any other Next.js apps running
- Or change the port: `npm run dev -- -p 3001`

---

## Next Steps After Setup

Once everything is working:

1. **Customize the Spotify playlist link** in `components/KitBag.tsx`
2. **Add more pubs** via Supabase Table Editor or create an admin interface
3. **Deploy to Vercel** (see README.md for instructions)
4. **Test PWA installation** on a mobile device

---

## Quick Reference Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for code issues
npm run lint
```

---

**You're all set!** 🎉 The app should now be running at http://localhost:3000

