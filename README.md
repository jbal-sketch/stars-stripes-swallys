# Stars, Stripes & Swallys

A Progressive Web App (PWA) for Scottish football fans (The Tartan Army) traveling from Boston to Miami for the 2026 World Cup.

## Features

- 🗺️ **Swally Map**: Find pubs in Boston and Miami with Tartan Ratings
- 🚗 **The Convoy**: Lift share board to organize car-shares for the 1,500-mile journey
- 🎒 **Kit Bag**: Utilities including Spotify playlist and app information
- 🔐 **Authentication**: Secure login via Supabase Auth (Magic Link)
- 📱 **PWA**: Installable on mobile devices via browser

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database & Auth**: Supabase
- **Deployment**: Vercel

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `lib/supabase-setup.sql`
3. Copy your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Generate PWA Icons

You'll need to create two icon files:
- `public/icon-192.png` (192x192 pixels)
- `public/icon-512.png` (512x512 pixels)

These should be your app logo/icons for the PWA installation.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your environment variables in Vercel project settings
4. Deploy!

## Database Schema

The app uses the following Supabase tables:
- `profiles`: User profiles with usernames
- `pubs`: Pub locations with ratings
- `convoy_posts`: Lift share posts
- `safety_acknowledgments`: Tracks safety warning acceptance

## Safety Features

- Safety disclaimer modal on first app load
- Phone numbers stored securely but never displayed
- WhatsApp deep links for communication (no in-app chat)

## License

This is a fan-made community tool. Use at your own risk.

