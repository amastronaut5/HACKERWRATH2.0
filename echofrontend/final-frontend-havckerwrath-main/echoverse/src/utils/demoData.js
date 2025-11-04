// Generate demo/sample data for testing and visualization

const DEMO_LOCATIONS = [
  { name: 'New York', lat: 40.7128, lng: -74.0060 },
  { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
  { name: 'Paris', lat: 48.8566, lng: 2.3522 },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
  { name: 'Rio de Janeiro', lat: -22.9068, lng: -43.1729 },
  { name: 'London', lat: 51.5074, lng: -0.1278 },
  { name: 'Dubai', lat: 25.2048, lng: 55.2708 },
  { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
  { name: 'Barcelona', lat: 41.3851, lng: 2.1734 },
  { name: 'San Francisco', lat: 37.7749, lng: -122.4194 },
];

export function generateDemoPhotos(count = 50) {
  const photos = [];
  const now = Date.now();
  
  for (let i = 0; i < count; i++) {
    const location = DEMO_LOCATIONS[Math.floor(Math.random() * DEMO_LOCATIONS.length)];
    const timestamp = now - Math.random() * 365 * 24 * 60 * 60 * 1000; // Last year
    const date = new Date(timestamp);
    
    photos.push({
      id: `photo-${i}`,
      name: `Memory ${i + 1}`,
      date,
      location: location.name,
      lat: location.lat + (Math.random() - 0.5) * 0.1,
      lng: location.lng + (Math.random() - 0.5) * 0.1,
      thumbnail: generateDemoThumbnail(i),
      width: 800,
      height: 600,
      faces: generateDemoFaces(Math.floor(Math.random() * 3) + 1),
    });
  }
  
  return photos;
}

function generateDemoFaces(count) {
  const faces = [];
  for (let i = 0; i < count; i++) {
    faces.push({
      id: `face-${Math.random().toString(36).substr(2, 9)}`,
      clusterId: `cluster-${Math.floor(Math.random() * 5)}`,
      x: Math.random() * 0.7 + 0.15,
      y: Math.random() * 0.7 + 0.15,
      width: 0.2 + Math.random() * 0.1,
      height: 0.2 + Math.random() * 0.1,
    });
  }
  return faces;
}

function generateDemoThumbnail(seed) {
  // Generate a simple gradient-based thumbnail
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 150;
  const ctx = canvas.getContext('2d');
  
  // Random gradient background
  const colors = [
    ['#ff6b6b', '#ee5a6f', '#c44569'],
    ['#4ecdc4', '#44a08d', '#087e8b'],
    ['#f38181', '#aa96da', '#fcbad3'],
    ['#a8edea', '#fed6e3', '#ff9aa2'],
    ['#ffd89b', '#19547b', '#ffd89b'],
  ];
  
  const colorSet = colors[seed % colors.length];
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, colorSet[0]);
  gradient.addColorStop(0.5, colorSet[1]);
  gradient.addColorStop(1, colorSet[2]);
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add some geometric shapes for visual interest
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.beginPath();
  ctx.arc(100, 75, 50, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.beginPath();
  ctx.arc(50, 50, 30, 0, Math.PI * 2);
  ctx.fill();
  
  return canvas.toDataURL('image/jpeg', 0.8);
}

export function generateDemoClusters(photos) {
  const clusterMap = new Map();
  
  photos.forEach(photo => {
    photo.faces?.forEach(face => {
      const clusterId = face.clusterId;
      if (!clusterMap.has(clusterId)) {
        clusterMap.set(clusterId, []);
      }
      clusterMap.get(clusterId).push(photo);
    });
  });
  
  const clusters = Array.from(clusterMap.entries()).map(([id, photos], idx) => {
    const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve'];
    return {
      id,
      name: names[idx % names.length],
      photoCount: photos.length,
      photos: photos.slice(0, 5), // Show first 5 photos
      color: generateClusterColor(idx),
    };
  });
  
  return clusters;
}

function generateClusterColor(idx) {
  const colors = [
    '#00d9ff', // cyan
    '#9d4edd', // purple
    '#ff006e', // pink
    '#00f5ff', // bright cyan
    '#c44569', // red
  ];
  return colors[idx % colors.length];
}

export function generateDemoLocations(photos) {
  const locationMap = new Map();
  
  photos.forEach(photo => {
    const location = photo.location;
    if (!locationMap.has(location)) {
      locationMap.set(location, []);
    }
    locationMap.get(location).push(photo);
  });
  
  const locations = Array.from(locationMap.entries()).map(([name, photos]) => {
    return {
      id: `loc-${name.replace(/\s/g, '-')}`,
      name,
      lat: photos[0].lat,
      lng: photos[0].lng,
      photoCount: photos.length,
      photos: photos.slice(0, 3),
    };
  });
  
  return locations;
}

export function createDemoGalaxy() {
  return generateDemoClusters(generateDemoPhotos());
}

export function createDemoGlobe() {
  return generateDemoLocations(generateDemoPhotos());
}