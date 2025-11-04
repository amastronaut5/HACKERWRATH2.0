// IndexedDB utilities for local data persistence

const DB_NAME = 'EchoVerse';
const DB_VERSION = 1;
const STORES = {
  photos: 'photos',
  clusters: 'clusters',
  locations: 'locations',
  metadata: 'metadata',
};

let db = null;

export async function initializeDB() {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      // Create stores if they don't exist
      Object.values(STORES).forEach((storeName) => {
        if (!database.objectStoreNames.contains(storeName)) {
          database.createObjectStore(storeName, { keyPath: 'id' });
        }
      });
    };
  });
}

export async function savePhotos(photos) {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.photos], 'readwrite');
    const store = transaction.objectStore(STORES.photos);

    // Clear existing
    store.clear();

    // Add all photos
    photos.forEach((photo) => {
      store.add({
        ...photo,
        id: photo.id,
      });
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadPhotos() {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.photos], 'readonly');
    const store = transaction.objectStore(STORES.photos);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveClusters(clusters) {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.clusters], 'readwrite');
    const store = transaction.objectStore(STORES.clusters);

    store.clear();

    clusters.forEach((cluster) => {
      store.add({
        ...cluster,
        id: cluster.id,
      });
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadClusters() {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.clusters], 'readonly');
    const store = transaction.objectStore(STORES.clusters);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveLocations(locations) {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.locations], 'readwrite');
    const store = transaction.objectStore(STORES.locations);

    store.clear();

    locations.forEach((location) => {
      store.add({
        ...location,
        id: location.id,
      });
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadLocations() {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.locations], 'readonly');
    const store = transaction.objectStore(STORES.locations);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMetadata(key, value) {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.metadata], 'readwrite');
    const store = transaction.objectStore(STORES.metadata);

    store.put({
      id: key,
      value,
      timestamp: Date.now(),
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function loadMetadata(key) {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORES.metadata], 'readonly');
    const store = transaction.objectStore(STORES.metadata);
    const request = store.get(key);

    request.onsuccess = () => {
      resolve(request.result?.value || null);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function clearAllData() {
  const database = await initializeDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(Object.values(STORES), 'readwrite');

    Object.values(STORES).forEach((storeName) => {
      transaction.objectStore(storeName).clear();
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function getDBStats() {
  const database = await initializeDB();
  const stats = {};

  return new Promise((resolve, reject) => {
    let completed = 0;

    Object.values(STORES).forEach((storeName) => {
      const transaction = database.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const countRequest = store.count();

      countRequest.onsuccess = () => {
        stats[storeName] = countRequest.result;
        completed++;
        if (completed === Object.values(STORES).length) {
          resolve(stats);
        }
      };
    });
  });
}