# Creating PWA Icons from Your Logo

Since you have the Scotland World Cup logo/emblem, here's how to create the two required icon files:

## Quick Method: Using Online Tools

### Option 1: PWA Asset Generator (Recommended)
1. Go to: https://github.com/onderceylan/pwa-asset-generator
2. Or use the online version: https://www.pwabuilder.com/imageGenerator
3. Upload your logo image
4. It will automatically generate all required sizes including 192x192 and 512x512
5. Download the generated icons

### Option 2: Manual Resize in Image Editor

1. **Open your logo image** in any image editor:
   - Preview (built into macOS)
   - Photoshop
   - GIMP (free)
   - Online: https://www.iloveimg.com/resize-image

2. **Create icon-192.png:**
   - Resize image to exactly **192x192 pixels**
   - Make sure it's square (crop if needed)
   - Save as PNG format
   - Name it: `icon-192.png`
   - Place in: `public/icon-192.png`

3. **Create icon-512.png:**
   - Resize the same image to exactly **512x512 pixels**
   - Make sure it's square (crop if needed)
   - Save as PNG format
   - Name it: `icon-512.png`
   - Place in: `public/icon-512.png`

## Using Preview (macOS Built-in)

1. Open your logo image in Preview
2. Go to **Tools → Adjust Size**
3. Set dimensions to **192 x 192 pixels** (make sure "Scale proportionally" is checked)
4. If the image isn't square, you may need to crop it first:
   - Go to **Tools → Rectangular Selection**
   - Select a square area
   - Go to **Tools → Crop**
5. Save as PNG: **File → Export → Format: PNG**
6. Name it `icon-192.png` and save to `public/` folder
7. Repeat for 512x512 version

## Design Tips

- **Keep it simple**: Icons should be recognizable at small sizes
- **Square format**: Both icons must be square (same width and height)
- **High contrast**: Make sure details are visible on dark backgrounds
- **Center the design**: Important elements should be in the center
- **Test it**: After creating, check how it looks on your phone's home screen

## Quick Test

After creating the icons, you can test them by:
1. Building the app: `npm run build`
2. Opening in a mobile browser
3. Looking for the "Add to Home Screen" prompt

---

**Note:** The app will work without these icons, but PWA installation won't work properly until they're added. You can always add them later!

