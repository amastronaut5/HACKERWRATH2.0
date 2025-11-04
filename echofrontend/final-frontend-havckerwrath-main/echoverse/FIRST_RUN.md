# 🎮 First Run - EchoVerse Interactive Guide

Welcome! This guide will walk you through EchoVerse in 5 minutes.

## Step 1: Installation (1 minute)

```bash
# Navigate to project folder
cd echoverse

# Install dependencies (required once)
npm install

# Start the app
npm run dev
```

**Wait for:**
```
➜  Local:   http://localhost:5173/
```

**Open browser:** http://localhost:5173

You should see the EchoVerse title screen. ✨

## Step 2: Explore with Demo Data (2 minutes)

On the landing page, click **"Load Demo Data"** button.

The app will:
1. Generate 50 sample photos
2. Extract mock EXIF data
3. Create location clusters
4. Create face clusters
5. Load the gallery view

**Wait for loading to complete** (you'll see a spinner).

## Step 3: Explore Memory Galaxy (1 minute)

You're now viewing **Memory Galaxy** - clusters of faces as glowing orbs.

### What you see:
- **Blue/purple glowing spheres** = Person clusters
- **Sparkling stars** = Background
- **Colored clouds** = Nebula effects
- **Animated button at bottom** = "Fly Through" control

### What to try:
1. **Hover your mouse** - Watch clusters glow
2. **Click a sphere** - Right panel shows photos from that person
3. **Rotate camera** - Move your mouse around
4. **Click "Fly Through"** - Smooth animated tour through all clusters

### Understanding the visualization:
```
Each glowing orb = A group of photos with detected faces
Larger orbs = More photos in that group
Color = Different person cluster
```

## Step 4: Switch to Location Globe (1 minute)

Click **"Location Globe"** button in the left sidebar.

Now you're viewing **Location Globe** - your photos placed on a 3D Earth.

### What you see:
- **3D rotating globe** = Earth
- **Red markers with particles** = Photo locations
- **Blue wireframe** = Geographic grid
- **"Fly Through" button** = Tour all locations

### What to try:
1. **Click red markers** - See photos from that location
2. **Watch globe rotate** - It slowly spins
3. **Particles around markers** - Animated effects
4. **"Fly Through"** - Tour all photo locations

### Understanding the visualization:
```
Each red marker = A cluster of photos from nearby locations
The closer photos are geographically, the more clustered they appear
Color intensity shows cluster density
```

## Step 5: Use Filters & Search (1 minute)

In the left **Sidebar**, try these controls:

### Search Bar
```
Type: "beach"
Watch: Gallery updates to show photos matching "beach"
```

### Timeline (Year Filter)
```
Click: A specific year
Watch: Photos from only that year display
Click: "All Years" to reset
```

### View Toggle
```
Click: "Memory Galaxy" ↔ "Location Globe"
Watch: 3D scene switches between person and location views
```

## Step 6: Load Your Own Photos

### Option A: Select Photos (Easiest)
1. Click **← Back** button (top left)
2. Click **"Select Photos"**
3. Choose individual photo files (JPG, PNG, WebP)
4. Wait for processing
5. Explore your memories!

### Option B: Select Folder (Bulk Import)
1. Click **← Back** button
2. Click **"Select Folder"**
3. Choose a folder with photos
4. Wait for processing
5. Explore!

### ⚠️ Note:
- All processing happens locally (no internet required)
- EXIF data (timestamps, GPS) extracted on your device
- Photos not uploaded anywhere
- No tracking or analytics

## Step 7: Keyboard & Mouse Controls

### Mouse
- **Click**: Select cluster/location
- **Drag**: Rotate camera (in 3D views)
- **Scroll**: Zoom in/out

### Keyboard
- **Tab**: Navigate buttons
- **Enter**: Activate button
- **Escape**: Close panels

### Sidebar Buttons
- **← Back**: Return to upload screen
- **Play/Pause**: Start/stop fly-through animation
- **Reset**: Restart fly-through from beginning

## Understanding the Data Flow

```
Your Photos (JPG/PNG)
    ↓
Extract EXIF
(timestamp, GPS)
    ↓
Detect Faces
(local ML)
    ↓
Cluster by Location
(DBSCAN)
    ↓
Create 3D Visualizations
(Three.js)
    ↓
Memory Galaxy 🌌 + Location Globe 🌍
```

**All steps happen on your device. Nothing leaves your computer.**

## What's Happening Behind the Scenes?

### Memory Galaxy
- Analyzes faces in photos (currently mock, ready for real ML)
- Groups similar faces into clusters
- Each cluster = one person/character
- Renders as glowing sphere in 3D space
- Position/color chosen for visual interest

### Location Globe
- Reads GPS coordinates from EXIF data
- Maps coordinates to 3D sphere (Earth)
- Groups nearby locations using DBSCAN algorithm
- Renders as red markers on globe
- Particles animate around clusters

### Caching & Persistence
- Photo metadata stored in IndexedDB (browser database)
- Clustering results cached for fast reload
- All data stays on your device
- No cookies or tracking

## Common Questions

### Q: Where are my photos stored?
**A:** Only thumbnails and metadata in browser's IndexedDB. Original photos stay on your computer. Nothing uploaded!

### Q: Can I use this offline?
**A:** Yes! After loading photos once, app works offline via Service Worker.

### Q: How do I clear my data?
**A:** Browser DevTools > Application > IndexedDB > Clear All. Or refresh in incognito mode.

### Q: Why no faces detected?
**A:** Demo uses mock face detection. Real detection requires ML.js or TensorFlow.js setup.

### Q: Can I customize colors?
**A:** Yes! Edit `tailwind.config.js` in the project.

### Q: How do I deploy this?
**A:** See `DEPLOYMENT_CHECKLIST.md` for Vercel, GitHub Pages, Netlify, etc.

## Troubleshooting First Run

### "Cannot read property 'appendChild' of null"
- Browser window needs to be larger
- Try refreshing the page
- Check DevTools console for more errors

### "WebGL not supported"
- Check browser compatibility (Chrome, Firefox, Safari, Edge)
- Update graphics drivers
- Try a different browser

### "Photos not loading"
- Ensure images are JPG/PNG/WebP
- Try fewer photos first (10 instead of 100)
- Check browser file size limits

### "Clustering failed"
- This is expected with mock demo data
- Real clustering works better with real photos
- Check console (F12) for errors

### "App very slow"
- This is normal with 100+ photos initially
- Try with 20-30 photos for testing
- Close other browser tabs
- Update GPU drivers

## Next Steps

1. ✅ Explore demo data
2. ✅ Load your own photos (optional)
3. ✅ Try different views and filters
4. ✅ Try fly-through animation
5. ✅ Customize (see SETUP_GUIDE.md)
6. ✅ Deploy (see DEPLOYMENT_CHECKLIST.md)

## Tips for Best Experience

🎯 **Performance:**
- Start with 50-100 photos
- Use recent browser version
- Close other apps
- Use dedicated GPU (laptop > phone for now)

🎯 **Results:**
- Photos with GPS metadata work best
- Multiple photos per location create better clusters
- Multiple people in photos improve face clustering
- Varied photo collection shows visualization best

🎯 **Exploring:**
- Fly-through takes ~20 seconds
- Click slowly to see transitions
- Try switching views during fly-through
- Combine filters for focused exploration

## Video Tour (5 minutes)

Can't read this quickly? Here's what happens:

1. **Landing** - Upload or demo data
2. **Galaxy** - Glowing face clusters, fly-through animation
3. **Globe** - 3D Earth with photo markers, geographic tour
4. **Filters** - Search by name, filter by year
5. **Details** - Right panel shows selected photos

## Keyboard Shortcuts (Future)

These may be added in future versions:

| Key | Action |
|-----|--------|
| `G` | Galaxy view |
| `B` | Globe view |
| `F` | Fly-through |
| `S` | Search focus |
| `L` | Toggle sidebar |
| `?` | Help |

## Customization Quick Ideas

Want to make it yours?

### Change Colors
Edit `tailwind.config.js`:
```javascript
cosmic: {
  accent: '#FF0000',  // Change to your color
}
```

### Change Animation Speed
Edit `src/components/MemoryGalaxy.jsx`:
```javascript
createFlyThroughAnimation(nodes, 10)  // 10 seconds instead of 20
```

### Add Photo Limit
Edit `src/utils/demoData.js`:
```javascript
generateDemoPhotos(25)  // 25 instead of 50
```

## Need Help?

- **Technical issues?** Check `README.md`
- **Setup questions?** See `SETUP_GUIDE.md`
- **Code examples?** Visit `QUICK_REFERENCE.md`
- **Deploying?** Use `DEPLOYMENT_CHECKLIST.md`

## You're Ready! 🚀

Go explore your memories in 3D!

Start with:
```bash
npm run dev
```

Then click **"Load Demo Data"** to begin.

---

**Questions?** The app should work offline after first load. Enjoy your memory galaxy! ✨🌌🌍