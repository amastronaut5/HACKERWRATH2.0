# 📚 EchoVerse Quick Reference

Fast lookup for common tasks and code patterns.

## Starting Development

```bash
npm install    # One time only
npm run dev    # Start dev server → http://localhost:5173
npm run build  # Create production build
npm run lint   # Check code quality
```

## Project Layout Cheat Sheet

```
src/
├── components/        # UI components (React)
│  ├── MemoryGalaxy   # 3D person clusters
│  ├── LocationGlobe  # 3D globe map
│  ├── Sidebar        # Left panel controls
│  ├── PhotoPanel     # Right detail panel
│  └── FileUploadButton
│
├── utils/            # Business logic
│  ├── exifExtractor  # Photo metadata extraction
│  ├── faceDetector   # Face detection (mock)
│  ├── clustering     # Location clustering algorithm
│  ├── demoData       # Sample data generator
│  ├── indexedDB      # Local database
│  └── EnhancedVisualEffects  # 3D effects
│
├── store/            # Global state (Zustand)
│  └── appStore
│
├── App.jsx           # Main component
├── App.css
├── index.css         # Tailwind imports
└── main.jsx          # React entry point
```

## State Management

### Accessing State
```javascript
import { useAppStore } from '@/store/appStore';

function MyComponent() {
  // Get specific state
  const photos = useAppStore((state) => state.photos);
  
  // Get action
  const setPhotos = useAppStore((state) => state.setPhotos);
  
  // Or get multiple at once
  const { photos, setPhotos, clusters } = useAppStore();
}
```

### Available State

```javascript
{
  currentView: 'galaxy' | 'globe',
  photos: Photo[],
  clusters: Cluster[],
  locations: Location[],
  selectedNode: Node | null,
  searchQuery: string,
  timelineYear: number | null,
  isLoadingPhotos: boolean,
}
```

## Key Type Definitions

### Photo
```javascript
{
  id: string,
  name: string,
  date: Date,
  location: string,
  lat: number,
  lng: number,
  thumbnail: string (data URL),
  width: number,
  height: number,
  faces: Face[],
}
```

### Cluster
```javascript
{
  id: string,
  name: string,
  photoCount: number,
  photos: Photo[],
  color: string (hex),
}
```

### Location
```javascript
{
  id: string,
  name: string,
  lat: number,
  lng: number,
  photoCount: number,
  photos: Photo[],
}
```

## Common Tasks

### Load and Process Photos

```javascript
import { extractExifData, generateThumbnail } from '@/utils/exifExtractor';
import { useAppStore } from '@/store/appStore';

async function handlePhotos(files) {
  const { setPhotos, setIsLoadingPhotos } = useAppStore();
  setIsLoadingPhotos(true);
  
  const processed = [];
  for (const file of files) {
    const exifData = await extractExifData(file);
    const thumbnail = await generateThumbnail(file);
    
    processed.push({
      id: `photo-${Math.random()}`,
      name: file.name,
      date: parseTimestamp(exifData.timestamp),
      lat: exifData.lat || 0,
      lng: exifData.lng || 0,
      thumbnail,
    });
  }
  
  setPhotos(processed);
  setIsLoadingPhotos(false);
}
```

### Create Location Clusters

```javascript
import { clusterByLocation } from '@/utils/clustering';
import { useAppStore } from '@/store/appStore';

function clusterPhotos(photos) {
  const { setLocations } = useAppStore();
  
  const clusters = clusterByLocation(photos, 0.05, 2);
  // epsilon = 0.05 (≈5.5 km)
  // minPoints = 2 (min photos per cluster)
  
  setLocations(clusters);
}
```

### Filter Photos

```javascript
import { 
  filterPhotosByYear, 
  filterPhotosByQuery,
  getYearsFromPhotos 
} from '@/utils/clustering';

// Get available years
const years = getYearsFromPhotos(photos);

// Filter by year
const photosByYear = filterPhotosByYear(photos, 2023);

// Filter by search
const searchResults = filterPhotosByQuery(photos, 'beach');

// Combine filters
const filtered = filterPhotosByQuery(
  filterPhotosByYear(photos, 2023),
  'vacation'
);
```

### Persist Data to IndexedDB

```javascript
import { 
  savePhotos, 
  loadPhotos,
  saveClusters,
  loadClusters 
} from '@/utils/indexedDB';

// Save
async function save() {
  await savePhotos(photoList);
  await saveClusters(clusterList);
}

// Load
async function load() {
  const photos = await loadPhotos();
  const clusters = await loadClusters();
}
```

## Component Patterns

### Using Hooks in Components

```javascript
import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/appStore';

export function MyComponent() {
  const [localState, setLocalState] = useState(null);
  const ref = useRef(null);
  
  const { photos, setPhotos } = useAppStore();
  
  useEffect(() => {
    // Component initialization
    return () => {
      // Cleanup
    };
  }, [photos]); // Re-run when photos change
  
  return <div>{/* JSX */}</div>;
}
```

### Three.js Component Template

```javascript
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function My3DComponent({ data }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Setup scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    containerRef.current.appendChild(renderer.domElement);
    
    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    }
    animate();
    
    // Cleanup
    return () => {
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [data]);
  
  return <div ref={containerRef} className="w-full h-full" />;
}
```

## Styling Patterns

### Glassmorphism
```jsx
<div className="bg-cosmic-dark bg-opacity-90 backdrop-blur-2xl border border-cosmic-accent border-opacity-20">
  Content
</div>
```

### Gradient Text
```jsx
<h1 className="bg-gradient-to-r from-cosmic-accent to-cosmic-purple bg-clip-text text-transparent">
  Text
</h1>
```

### Interactive Button
```jsx
<button className="px-4 py-2 bg-cosmic-accent bg-opacity-20 border border-cosmic-accent rounded-lg text-cosmic-accent hover:bg-opacity-30 transition-all disabled:opacity-50">
  Click me
</button>
```

### Animated Element
```jsx
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  className="..."
>
  Content
</motion.div>
```

## Debugging

### Console Logging
```javascript
// Check app state
import { useAppStore } from '@/store/appStore';
console.log(useAppStore.getState());

// Watch state changes
useAppStore.subscribe(
  state => state.photos,
  photos => console.log('Photos updated:', photos)
);
```

### Browser DevTools

1. **F12** - Open DevTools
2. **Console tab** - View errors and logs
3. **React Devtools** - Inspect component tree
4. **Performance tab** - Profile rendering
5. **Application tab** - Check IndexedDB storage

### WebGL Issues

```javascript
// Check WebGL support
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
console.log('WebGL available:', !!gl);
console.log('WebGL version:', gl?.getParameter(gl.VERSION));
```

## Common Mistakes to Avoid

❌ **Don't:** Access app state outside of React components
```javascript
// This won't work
const { photos } = useAppStore();
```

✅ **Do:** Use hooks inside React components
```javascript
function MyComponent() {
  const { photos } = useAppStore();
  return <div>{photos.length}</div>;
}
```

---

❌ **Don't:** Mutate state directly
```javascript
photos[0].name = 'changed';  // Wrong!
```

✅ **Do:** Use setters
```javascript
setPhotos([...photos].map((p, i) => 
  i === 0 ? { ...p, name: 'changed' } : p
));
```

---

❌ **Don't:** Add event listeners without cleanup
```javascript
window.addEventListener('resize', handler);
// No cleanup → memory leak
```

✅ **Do:** Clean up in useEffect
```javascript
useEffect(() => {
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);
```

## File Size Targets

- Main bundle: < 500KB gzipped
- Thumbnails: 15-30KB each
- IndexedDB: ~50-100MB max

Check sizes:
```bash
npm run build
# Look for "dist/assets/index-*.js" size
```

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| WebGL | ✅ | ✅ | ✅ | ✅ |
| IndexedDB | ✅ | ✅ | ✅ | ✅ |
| File API | ✅ | ✅ | ✅ | ✅ |
| Service Worker | ✅ | ✅ | ✅ | ✅ |
| PWA Install | ✅ | ⚠️ | ✅ | ✅ |

## Quick Deploy

```bash
# Build
npm run build

# Deploy to Vercel (one command)
vercel

# Or to GitHub Pages
npx gh-pages -d dist

# Or local testing
npm run preview
```

---

**Pro Tips:**
- Use `npm run dev` with VS Code DevTools for best DX
- Keep components under 200 lines for readability
- Test with demo data before loading real photos
- Check browser console regularly during development
- Profile performance with DevTools Performance tab