# 🚀 EchoVerse Setup & Development Guide

Complete guide to getting EchoVerse up and running, customizing it, and deploying to production.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Development Setup](#development-setup)
3. [Building for Production](#building-for-production)
4. [Customization](#customization)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

## Quick Start

### 1. Prerequisites

Ensure you have:
- **Node.js**: v16 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js (verify: `npm --version`)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (with WebGL support)
- **Disk Space**: ~500MB for node_modules

### 2. Installation

```bash
# Navigate to project
cd echoverse

# Install dependencies (one-time)
npm install

# Start development server
npm run dev
```

Output should show:
```
  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

### 3. Open in Browser

Visit `http://localhost:5173` in your browser. You should see:
- EchoVerse title screen
- Upload options
- "Load Demo Data" button

### 4. Try Demo

Click **"Load Demo Data"** to populate with 50 sample photos and start exploring immediately.

## Development Setup

### Project Structure

```
echoverse/
├── src/
│   ├── components/     # React components
│   ├── utils/          # Utility functions & algorithms
│   ├── store/          # Zustand state management
│   ├── App.jsx         # Main application
│   └── index.css       # Global styles (Tailwind)
├── public/
│   ├── manifest.json   # PWA configuration
│   └── sw.js          # Service Worker
├── vite.config.js      # Build configuration
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Dependencies
```

### Key Components

#### 1. **MemoryGalaxy.jsx**
3D visualization of face clusters as glowing orbs
- Uses Three.js for rendering
- Includes fly-through animation
- Click to select clusters

**Customization:**
- Edit colors in the `colors` object (lines 63-68)
- Adjust cluster radius and positioning (lines 85-88)
- Modify animation speeds (lines 158-169)

#### 2. **LocationGlobe.jsx**
3D globe with location markers
- Renders Earth using Three.js
- GPS coordinates mapped to sphere surface
- Particle animations around markers

**Customization:**
- Change globe color (line 51)
- Adjust marker size (line 85)
- Modify grid/wireframe appearance (lines 56-61)

#### 3. **Sidebar.jsx**
Left control panel with filters and toggles

**Customization:**
- Add new view modes
- Extend search capabilities
- Add more filter options

#### 4. **PhotoPanel.jsx**
Right detail panel showing selected content

**Customization:**
- Add more metadata display
- Include photo editing tools
- Add export options

### State Management (Zustand)

The app uses Zustand for state. Edit `src/store/appStore.js`:

```javascript
// Add new state
const useAppStore = create((set) => ({
  myNewState: [],
  setMyNewState: (value) => set({ myNewState: value }),
}));
```

Access in components:
```javascript
const myState = useAppStore((state) => state.myNewState);
```

### Styling with Tailwind

Global styles in `src/index.css`, component styles in JSX:

```jsx
// Example
<div className="px-6 py-4 bg-cosmic-dark border-cosmic-accent">
  Content
</div>
```

Custom colors defined in `tailwind.config.js`:
```javascript
colors: {
  cosmic: {
    dark: '#0a0e27',
    light: '#1a1f3a',
    accent: '#00d9ff',
    purple: '#9d4edd',
    pink: '#ff006e',
  },
}
```

## Building for Production

### Create Optimized Build

```bash
npm run build
```

This creates a `dist/` folder with:
- Minified JavaScript
- Optimized assets
- Production-ready PWA files

Output structure:
```
dist/
├── index.html          # Main HTML file
├── manifest.json       # PWA manifest (copied)
├── sw.js              # Service worker (copied)
├── assets/
│   ├── index-*.js     # Bundled JavaScript
│   └── index-*.css    # Bundled CSS
└── vite.svg           # Icons/assets
```

### Preview Production Build

```bash
npm run preview
```

Then visit `http://localhost:4173` to test the production build locally.

## Customization

### 1. Change Color Scheme

Edit `tailwind.config.js`:

```javascript
colors: {
  cosmic: {
    dark: '#0a0e27',      // Change background
    accent: '#00d9ff',    // Change accent color
    purple: '#9d4edd',    // Change secondary
    pink: '#ff006e',      // Change tertiary
  },
}
```

### 2. Modify Clustering

Edit `src/utils/clustering.js`:

```javascript
// Change clustering sensitivity
clusterByLocation(photos, epsilon = 0.1, minPoints = 3)
//                                ^^^           ^
//                        Distance (degrees)  Min photos
```

**Values:**
- `epsilon`: Clustering radius in degrees (~1° ≈ 111 km)
- `minPoints`: Minimum photos to form a cluster

### 3. Customize Visualizations

**Galaxy animations** - `src/components/MemoryGalaxy.jsx`:
```javascript
// Adjust node movement speed
node.vx = (Math.random() - 0.5) * 0.02;  // Change 0.02
node.vy = (Math.random() - 0.5) * 0.02;
```

**Fly-through duration** - `src/utils/EnhancedVisualEffects.js`:
```javascript
export function createFlyThroughAnimation(nodes, duration = 15) {
  // Change 15 to desired seconds
}
```

### 4. Add New Features

Example: Add photo rating

```javascript
// 1. Add to store (appStore.js)
ratings: {},
setRating: (photoId, rating) => set((state) => ({
  ratings: { ...state.ratings, [photoId]: rating }
}))

// 2. Use in component
const { ratings, setRating } = useAppStore();

// 3. Display in PhotoPanel
<div className="flex gap-1">
  {[1,2,3,4,5].map(star => (
    <button 
      key={star}
      onClick={() => setRating(photo.id, star)}
      className={ratings[photo.id] >= star ? 'text-cosmic-accent' : 'text-gray-600'}
    >
      ⭐
    </button>
  ))}
</div>
```

### 5. Enable Real Face Detection

Replace mock detection in `src/utils/faceDetector.js`:

```javascript
import * as tf from '@tensorflow/tfjs';
import * as facemesh from '@tensorflow-models/facemesh';

let model;

export async function initializeFaceDetector() {
  model = await facemesh.load();
  return {
    detect: async (canvas) => {
      return await model.estimateFaces(canvas);
    }
  };
}
```

## Deployment

### Option 1: Vercel (Recommended)

Easiest option for static PWA hosting:

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Push to production
vercel --prod
```

### Option 2: GitHub Pages

```bash
# 1. Update vite.config.js
export default {
  base: '/echoverse/',  // Your repo name
}

# 2. Build
npm run build

# 3. Push dist/ to gh-pages branch
npx gh-pages -d dist
```

### Option 3: Netlify

```bash
# 1. Build
npm run build

# 2. Drag and drop dist/ folder to Netlify
# Or connect GitHub for automatic deployments
```

### Option 4: Self-hosted

```bash
# 1. Build
npm run build

# 2. Copy dist/ to your web server
# 3. Serve with any static file server:
# nginx, Apache, or Node.js HTTP server
```

### PWA Installation

After deployment, users can:
1. Visit your site
2. Click "Install" button (browser-dependent)
3. App installs like native app
4. Offline access with cached assets

## Troubleshooting

### "Module not found" errors

```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### Build fails

```bash
# Check for syntax errors
npm run lint

# Clear Vite cache
rm -r dist .vite
npm run build
```

### 3D visualization not appearing

1. Check browser console (F12)
2. Verify WebGL support: https://www.khronos.org/webgl/wiki/Getting_Started
3. Try different browser
4. Disable hardware acceleration if needed

### Photos not loading from folder

- Use "Select Photos" instead of "Select Folder" (browser limitation)
- Ensure images are standard formats (JPG, PNG, WebP)
- Check browser file access permissions
- Try Chrome/Edge for best compatibility

### Slow performance

1. Reduce photo count in initial test
2. Check `src/utils/demoData.js` thumbnail generation
3. Close other browser tabs
4. Check GPU drivers are updated
5. Profile in DevTools (F12 > Performance tab)

### Service Worker not updating

```bash
# Clear service worker cache
# In DevTools > Application > Service Workers
# Unregister all, then reload page
```

### EXIF data not extracted

Some photos lack EXIF data:
```javascript
// Add fallback in exifExtractor.js
const parseTimestamp = (timestamp) => {
  if (!timestamp) return new Date();  // Fallback to now
  // ... rest of parsing
}
```

## Performance Tips

1. **Lazy load thumbnails**: Use Intersection Observer
2. **Optimize images**: Compress before upload
3. **Limit initial photos**: Test with 50-100 first
4. **Clear IndexedDB**: For testing fresh starts
5. **Monitor bundle size**: `npm run build` shows size

## Next Steps

1. ✅ Try demo data first
2. ✅ Load your own photos
3. ✅ Customize colors/settings
4. ✅ Deploy to production
5. ✅ Add new features as needed

## Additional Resources

- **Three.js Docs**: https://threejs.org/docs/
- **React Docs**: https://react.dev/
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Zustand Docs**: https://github.com/pmndrs/zustand
- **Vite Docs**: https://vitejs.dev/guide/

---

**Need help?** Check the main README.md for more information!