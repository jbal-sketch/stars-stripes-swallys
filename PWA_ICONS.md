# PWA Icons Setup

To make the PWA installable, you need to create two icon files:

## Required Icons

1. **icon-192.png** - 192x192 pixels
2. **icon-512.png** - 512x512 pixels

## Quick Generation Options

### Option 1: Online Tools
- Use [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
- Use [RealFaviconGenerator](https://realfavicongenerator.net/)

### Option 2: Image Editor
1. Create a square image with your app logo/branding
2. Export as PNG at 192x192 and 512x512
3. Place both files in the `public/` directory

### Option 3: Placeholder (Development)
For development/testing, you can create simple colored squares:
- Use a tool like ImageMagick: `convert -size 192x192 xc:#004B91 icon-192.png`
- Or use any image editor to create simple placeholder icons

## Icon Design Tips

- Use the Scottish Navy Blue (#004B91) as background
- Add Beer Gold (#FFD700) accents
- Include app branding/logo if available
- Keep design simple and recognizable at small sizes
- Ensure icons are square and centered

## Testing

After adding icons, test PWA installation:
1. Build the app: `npm run build`
2. Serve it: `npm start`
3. Open in mobile browser or Chrome DevTools (mobile mode)
4. Look for "Add to Home Screen" prompt

