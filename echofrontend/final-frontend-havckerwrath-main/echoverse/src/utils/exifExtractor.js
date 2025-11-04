import EXIF from 'exif-js';

export async function extractExifData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        EXIF.getData(file, function() {
          const data = {
            timestamp: EXIF.getTag(this, 'DateTime'),
            latitude: EXIF.getTag(this, 'GPSLatitude'),
            longitude: EXIF.getTag(this, 'GPSLongitude'),
            model: EXIF.getTag(this, 'Model'),
          };
          
          // Convert GPS coordinates to decimal format
          if (data.latitude && data.longitude) {
            data.lat = dmsToDecimal(data.latitude);
            data.lng = dmsToDecimal(data.longitude);
          }
          
          resolve(data);
        });
      } catch (err) {
        resolve({}); // Return empty object if EXIF extraction fails
      }
    };
    
    reader.readAsArrayBuffer(file);
  });
}

function dmsToDecimal(dms) {
  if (!Array.isArray(dms) || dms.length === 0) return null;
  
  const degrees = dms[0];
  const minutes = dms[1] || 0;
  const seconds = dms[2] || 0;
  
  return degrees + minutes / 60 + seconds / 3600;
}

export function parseTimestamp(timestamp) {
  if (!timestamp) return null;
  
  try {
    const parts = timestamp.split(/[: ]/);
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1;
    const day = parseInt(parts[2]);
    const hour = parseInt(parts[3]) || 0;
    const minute = parseInt(parts[4]) || 0;
    const second = parseInt(parts[5]) || 0;
    
    return new Date(year, month, day, hour, minute, second);
  } catch {
    return null;
  }
}

export function generateThumbnail(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 200;
        let width = img.width;
        let height = img.height;
        
        if (width > height) {
          if (width > maxSize) {
            height = Math.round(height * maxSize / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round(width * maxSize / height);
            height = maxSize;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = e.target.result;
    };
    
    reader.readAsDataURL(file);
  });
}