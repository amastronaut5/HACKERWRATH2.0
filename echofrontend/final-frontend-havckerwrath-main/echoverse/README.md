# 🌌 EchoVerse - Memory Galaxy Explorer

Transform your photo library into a beautiful, interactive 3D "memory galaxy" and "location globe," entirely on your device. No cloud uploads, no storage fees — everything runs locally using your file system and browser GPU.

## 🎯 Core Features

### 🔒 100% Local Processing
- **No cloud uploads**: All data stays on your device
- **Private metadata**: EXIF, faces, and locations extracted locally
- **GPU-accelerated**: Smooth 3D visualization powered by your GPU
- **Browser-based**: Progressive Web App (PWA) runs in any modern browser

### 🌟 Memory Galaxy
- **Face clustering**: Detect and group photos by detected people
- **Glowing clusters**: Beautiful 3D orb visualization of person clusters
- **Interactive nodes**: Click to explore people and their memories
- **Cosmic effects**: Twinkling stars, nebula clouds, particle effects

### 🌍 Location Globe
- **GPS extraction**: Automatically read GPS coordinates from photo EXIF
- **3D globe rendering**: Photos placed on an interactive 3D Earth
- **Location clustering**: Group photos by geographic proximity
- **Interactive markers**: Click to view photos from specific locations

### ⏱️ Timeline & Search
- **Year filtering**: Explore memories by year
- **Full-text search**: Find photos by name or location
- **Dynamic filtering**: Real-time updates to visualizations

### ✨ Immersive Experience
- **Fly-through animation**: Smooth camera traversal through your memories
- **Glassmorphic UI**: Modern dark theme with blurred panels
- **Responsive design**: Works on desktop, tablet, and mobile
- **Smooth transitions**: Framer Motion animations throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Modern browser with WebGL support (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone and navigate
cd echoverse

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 📖 Usage

### 1. Load Photos
- Click **"Select Photos"** to upload individual image files
- Click **"Select Folder"** to import an entire directory
- Or try **"Load Demo Data"** to explore with sample photos

### 2. Explore Memories
- **Galaxy View**: See clusters of detected people
  - Each glowing sphere = a person cluster
  - Click a sphere to see their photos
  - "Fly Through" button animates through all clusters
  
- **Globe View**: See photos on a 3D Earth
  - Red markers = location clusters
  - Click a marker to see photos from that place
  - "Fly Through" button tours all locations

### 3. Filter & Search
- Use the **Timeline** to filter by year
- Use the **Search** bar to find photos by name or location
- Right panel shows selected person/location with thumbnails

### 4. Navigation
- **Memory Galaxy / Location Globe**: Toggle between views
- **Fly Through**: Start an animated camera tour
- **Back**: Return to upload screen

## 🛠️ Tech Stack

**Frontend:**
- React 18 - UI framework
- Three.js - 3D visualization
- TailwindCSS - Styling
- Zustand - State management
- Framer Motion - Animations
- Lucide React - Icons

**Data Processing:**
- EXIF.js - Extract EXIF metadata
- IndexedDB - Local data caching
- JavaScript/WebAssembly - Local clustering algorithms

**Build & Deployment:**
- Vite - Fast build tool
- PWA - Progressive Web App capabilities
- Service Worker - Offline support

## 📁 Project Structure

```
echoverse/
├── public/
│   ├── manifest.json          # PWA manifest
│   └── sw.js                  # Service worker
├── src/
│   ├── components/
│   │   ├── MemoryGalaxy.jsx   # 3D galaxy visualization
│   │   ├── LocationGlobe.jsx  # 3D globe visualization
│   │   ├── Sidebar.jsx        # Left control panel
│   │   ├── PhotoPanel.jsx     # Right detail panel
│   │   ├── FlyThroughButton.jsx # Animation control
│   │   └── FileUploadButton.jsx # File input
│   ├── utils/
│   │   ├── exifExtractor.js   # EXIF metadata extraction
│   │   ├── faceDetector.js    # Face detection & clustering
│   │   ├── clustering.js      # Location clustering (DBSCAN)
│   │   ├── demoData.js        # Sample data generation
│   │   ├── indexedDB.js       # Local data persistence
│   │   └── EnhancedVisualEffects.js # 3D effects
│   ├── store/
│   │   └── appStore.js        # Zustand state management
│   ├── App.jsx                # Main app component
│   ├── App.css                # Global styles
│   ├── index.css              # Tailwind imports
│   └── main.jsx               # React entry point
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies
```

## 🎨 Features Explained

### EXIF Extraction
Automatically reads:
- **Timestamp**: When photo was taken (organized by year)
- **GPS coordinates**: Latitude & longitude (organized by location)
- **Camera model**: Metadata about the device
- **Thumbnail generation**: Lightweight 200x150px previews

### Face Detection & Clustering
- Analyzes faces in photos (mock implementation ready for ML.js)
- Groups similar faces into people clusters
- Each cluster becomes a glowing orb in the galaxy
- Click to see all photos of that person

### Location Clustering
- Uses DBSCAN algorithm to group nearby GPS coordinates
- Creates geographic clusters (cities, neighborhoods)
- Places markers on 3D globe
- Configurable distance thresholds

### Data Persistence
- IndexedDB caching for fast reload
- Stores photos, clusters, locations, metadata
- Automatic cache updates
- Optional localStorage for preferences

## ⚙️ Configuration

### Clustering Parameters
Edit `src/utils/clustering.js`:
```javascript
clusterByLocation(photos, epsilon = 0.05, minPoints = 2)
// epsilon: Clustering radius in degrees (~5.5 km)
// minPoints: Minimum photos per cluster
```

### Animation Speed
Edit `src/components/MemoryGalaxy.jsx` and `LocationGlobe.jsx`:
- Node animation speeds
- Fly-through duration (currently 20 seconds)
- Rotation speeds

### Visual Effects
Edit `src/components/EnhancedVisualEffects.js`:
- Particle counts
- Glow intensities
- Color palettes
- Animation timings

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Customization Ideas

1. **Improve Face Detection**: Integrate TensorFlow.js FaceNet for real face clustering
2. **Add AI Stories**: Use local GPT models (GPT4All) to generate memory captions
3. **Advanced Clustering**: Implement hierarchical clustering for better grouping
4. **Export Features**: Download photos, metadata, or visualizations
5. **Theme Customization**: User-selectable color schemes
6. **Photo Editing**: Basic filters and annotations
7. **Multi-device Sync**: P2P sync between devices (via WebRTC)

## 📊 Performance Optimizations

✅ **Implemented:**
- Lazy-loaded thumbnails (not full resolution)
- IndexedDB caching for metadata
- GPU-accelerated Three.js rendering
- Efficient geometry instancing for particles
- Optimized raycasting for click detection

⏳ **Future Optimizations:**
- Web Workers for EXIF extraction
- Incremental photo scanning
- Virtual scrolling for large photo lists
- Compression for stored metadata
- Service Worker precaching

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome 90+ | ✅ Full | Recommended for best performance |
| Firefox 88+ | ✅ Full | Excellent WebGL support |
| Safari 14+ | ✅ Full | Mobile Safari supported |
| Edge 90+ | ✅ Full | Chromium-based, full support |

## 📱 PWA Features

- **Install to home screen**: Add as app to mobile/desktop
- **Offline support**: Works without internet connection
- **Fast loading**: Service Worker caching
- **Native feel**: Fullscreen mode, custom theme color

To install:
1. Open in browser
2. Click "Install" or "Add to Home Screen"
3. Launch like a native app

## 🔐 Privacy & Security

- ✅ No data sent to servers
- ✅ All processing happens locally
- ✅ EXIF data never uploaded
- ✅ Face embeddings computed on-device
- ✅ Photos stored only in browser's IndexedDB
- ✅ Clear data anytime in settings

## 🐛 Troubleshooting

### "Cannot access file system"
- Some browsers restrict file access for security
- Use Chrome/Edge for best compatibility
- Use "Select Folder" instead of drag-and-drop

### "3D visualization not rendering"
- Check browser WebGL support: https://www.khronos.org/webgl/wiki/Getting_Started
- Try updating graphics drivers
- Disable browser extensions

### "Slow performance with many photos"
- Reduce thumbnail generation threshold in demoData.js
- Limit initial photo count for testing
- Close other browser tabs
- Clear IndexedDB cache

### "EXIF data not extracting"
- Some JPEGs don't have embedded EXIF
- Photos from certain sources may lack GPS
- Check browser console for errors

## 📝 Future Roadmap

- [ ] TensorFlow.js face recognition
- [ ] GPT4All AI story generation
- [ ] Electron desktop app
- [ ] Multi-photo selection & actions
- [ ] Advanced photo editing
- [ ] Custom clustering parameters UI
- [ ] Timeline slider visualization
- [ ] Geofencing for location names
- [ ] Cloud sync (optional)
- [ ] Export to various formats

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Better face detection algorithms
- Performance optimizations
- UI/UX enhancements
- Mobile responsiveness
- Documentation improvements
- Testing coverage

## 📄 License

MIT License - Feel free to use for personal or commercial projects

## 🙏 Acknowledgments

- **Three.js** for incredible 3D capabilities
- **React** for modern UI patterns
- **TailwindCSS** for beautiful styling
- **Zustand** for elegant state management
- **Framer Motion** for smooth animations

## 📧 Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review code comments in components
3. Check browser console for errors
4. Create an issue with details

---

**Made with 💜 for privacy-preserving memory exploration**

Transform your memories into a cosmic journey! 🚀✨
