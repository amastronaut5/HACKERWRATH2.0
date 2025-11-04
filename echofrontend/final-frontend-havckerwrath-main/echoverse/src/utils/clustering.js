// DBSCAN clustering for GPS coordinates
export function clusterByLocation(photos, epsilon = 0.05, minPoints = 2) {
  const clusters = [];
  const visited = new Set();
  
  photos.forEach((photo, idx) => {
    if (visited.has(idx) || !photo.lat || !photo.lng) return;
    
    const neighbors = findNeighbors(photos, idx, epsilon);
    
    if (neighbors.length < minPoints) return;
    
    const cluster = {
      id: `location-${clusters.length}`,
      center: {
        lat: photo.lat,
        lng: photo.lng,
      },
      photos: [],
      bounds: {},
    };
    
    expandCluster(photos, neighbors, cluster, visited, epsilon, minPoints);
    
    if (cluster.photos.length > 0) {
      cluster.center = calculateClusterCenter(cluster.photos);
      clusters.push(cluster);
    }
  });
  
  return clusters;
}

function findNeighbors(photos, idx, epsilon) {
  const photo = photos[idx];
  const neighbors = [idx];
  
  photos.forEach((other, otherIdx) => {
    if (otherIdx === idx || !other.lat || !other.lng) return;
    
    const distance = haversineDistance(photo.lat, photo.lng, other.lat, other.lng);
    if (distance <= epsilon) {
      neighbors.push(otherIdx);
    }
  });
  
  return neighbors;
}

function expandCluster(photos, neighbors, cluster, visited, epsilon, minPoints) {
  neighbors.forEach((idx) => {
    if (visited.has(idx)) return;
    visited.add(idx);
    
    cluster.photos.push(photos[idx]);
    
    const newNeighbors = findNeighbors(photos, idx, epsilon);
    if (newNeighbors.length >= minPoints) {
      expandCluster(photos, newNeighbors, cluster, visited, epsilon, minPoints);
    }
  });
}

function calculateClusterCenter(photos) {
  const sum = photos.reduce((acc, photo) => {
    if (photo.lat && photo.lng) {
      return {
        lat: acc.lat + photo.lat,
        lng: acc.lng + photo.lng,
      };
    }
    return acc;
  }, { lat: 0, lng: 0 });
  
  return {
    lat: sum.lat / photos.length,
    lng: sum.lng / photos.length,
  };
}

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function getYearsFromPhotos(photos) {
  const years = new Set();
  photos.forEach(photo => {
    if (photo.date) {
      years.add(photo.date.getFullYear());
    }
  });
  return Array.from(years).sort((a, b) => b - a);
}

export function filterPhotosByYear(photos, year) {
  if (!year) return photos;
  return photos.filter(photo => {
    if (!photo.date) return false;
    return photo.date.getFullYear() === year;
  });
}

export function filterPhotosByQuery(photos, query) {
  if (!query) return photos;
  
  const lowerQuery = query.toLowerCase();
  return photos.filter(photo => {
    const name = photo.name?.toLowerCase() || '';
    const location = photo.location?.toLowerCase() || '';
    return name.includes(lowerQuery) || location.includes(lowerQuery);
  });
}