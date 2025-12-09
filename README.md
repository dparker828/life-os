# Life OS

Your personal operating system for winning the week.

## Quick Deploy (5 minutes)

### Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `life-os`
3. Keep it private if you prefer
4. Click "Create repository"

### Step 2: Upload Files

1. Click "uploading an existing file" on the new repo page
2. Drag and drop ALL files from this folder
3. Click "Commit changes"

### Step 3: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your `life-os` repository
4. Click "Deploy" (default settings are fine)
5. Wait ~1 minute for deployment

### Step 4: Add to Your Phone

**iPhone:**
1. Open Safari and go to your Vercel URL (e.g., `life-os-xyz.vercel.app`)
2. Tap the Share button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

**Android:**
1. Open Chrome and go to your Vercel URL
2. Tap the three-dot menu
3. Tap "Add to Home screen"
4. Tap "Add"

## That's it!

The app will now appear on your home screen like a native app. Your progress saves automatically between sessions and resets each week/month.

---

## Adding App Icons (Optional)

To add custom icons, create two PNG files:
- `icon-192.png` (192x192 pixels)
- `icon-512.png` (512x512 pixels)

Place them in the `/public` folder and redeploy.

## Customizing

Edit `src/App.jsx` to customize:
- Daily themes and blocks
- Weekly wins
- Monthly rituals
- The rules

After changes, push to GitHub and Vercel will automatically redeploy.
