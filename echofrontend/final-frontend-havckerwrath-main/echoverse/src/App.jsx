import React, { useState, useEffect } from 'react';
import { useAppStore } from './store/appStore';
import { Sidebar } from './components/Sidebar';
import { PhotoPanel } from './components/PhotoPanel';
import { FileUploadButton } from './components/FileUploadButton';
import { MemoryGalaxy } from './components/MemoryGalaxy';
import { LocationGlobe } from './components/LocationGlobe';
import {
  generateDemoPhotos,
  generateDemoClusters,
  generateDemoLocations,
} from './utils/demoData';
import {
  clusterByLocation,
  getYearsFromPhotos,
  filterPhotosByYear,
  filterPhotosByQuery,
} from './utils/clustering';
import { extractExifData, parseTimestamp, generateThumbnail } from './utils/exifExtractor';
import './App.css';

function App() {
  const [showUpload, setShowUpload] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  // Store
  const {
    currentView,
    photos,
    clusters,
    locations,
    selectedNode,
    searchQuery,
    timelineYear,
    isLoadingPhotos,
    setCurrentView,
    setPhotos,
    setClusters,
    setLocations,
    setSelectedNode,
    setSearchQuery,
    setTimelineYear,
    setIsLoadingPhotos,
    reset,
  } = useAppStore();

  // Filtered photos based on search and year
  const filteredPhotos = React.useMemo(() => {
    let result = photos;
    result = filterPhotosByQuery(result, searchQuery);
    result = filterPhotosByYear(result, timelineYear);
    return result;
  }, [photos, searchQuery, timelineYear]);

  // Get years from photos
  const years = React.useMemo(() => {
    return getYearsFromPhotos(photos);
  }, [photos]);

  // Load and process files
  const handleFilesSelected = async (files) => {
    setIsLoadingPhotos(true);
    try {
      const processedPhotos = [];

      for (const file of files) {
        try {
          const exifData = await extractExifData(file);
          const thumbnail = await generateThumbnail(file);

          processedPhotos.push({
            id: `photo-${Math.random().toString(36).substr(2, 9)}`,
            name: file.name,
            date: exifData.timestamp
              ? parseTimestamp(exifData.timestamp)
              : new Date(),
            location: 'Unknown',
            lat: exifData.lat || 0,
            lng: exifData.lng || 0,
            thumbnail,
            file,
          });
        } catch (err) {
          console.error('Error processing file:', file.name, err);
        }
      }

      setPhotos(processedPhotos);
      setShowUpload(false);

      // Cluster by location
      if (processedPhotos.length > 0) {
        const locationClusters = clusterByLocation(processedPhotos, 0.05, 1);
        setLocations(locationClusters);

        // Generate face clusters (mock for now)
        const faceClusters = generateDemoClusters(processedPhotos);
        setClusters(faceClusters);
      }
    } catch (err) {
      console.error('Error loading photos:', err);
    } finally {
      setIsLoadingPhotos(false);
    }
  };

  const handleLoadDemo = () => {
    setIsLoadingPhotos(true);
    setTimeout(() => {
      const demoPhotos = generateDemoPhotos(50);
      setPhotos(demoPhotos);
      setClusters(generateDemoClusters(demoPhotos));
      setLocations(generateDemoLocations(demoPhotos));
      setShowUpload(false);
      setDemoMode(true);
      setIsLoadingPhotos(false);
    }, 500);
  };

  const handleReset = () => {
    reset();
    setShowUpload(true);
    setDemoMode(false);
  };

  return (
    <div className="w-full h-screen bg-cosmic-dark flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        years={years}
        selectedYear={timelineYear}
        onYearChange={setTimelineYear}
        isLoading={isLoadingPhotos}
        photoCount={photos.length}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {showUpload ? (
          // Upload Screen
          <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
            <div className="max-w-2xl w-full">
              <div className="mb-8 text-center">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-cosmic-accent via-cosmic-purple to-cosmic-pink bg-clip-text text-transparent mb-2">
                  EchoVerse
                </h1>
                <p className="text-gray-400 text-lg">
                  Transform your photo library into an interactive 3D memory space
                </p>
              </div>

              <FileUploadButton
                onFilesSelected={handleFilesSelected}
                isLoading={isLoadingPhotos}
              />

              <div className="mt-8 flex gap-4 justify-center">
                <button
                  onClick={handleLoadDemo}
                  disabled={isLoadingPhotos}
                  className="px-6 py-3 bg-cosmic-purple bg-opacity-20 border border-cosmic-purple rounded-lg text-cosmic-purple hover:bg-opacity-30 transition-all disabled:opacity-50"
                >
                  📸 Load Demo Data
                </button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 text-center text-sm text-gray-400">
                <div>
                  <p className="text-cosmic-accent mb-2">🔒</p>
                  <p>100% Local Processing</p>
                </div>
                <div>
                  <p className="text-cosmic-accent mb-2">🚀</p>
                  <p>GPU-Accelerated</p>
                </div>
                <div>
                  <p className="text-cosmic-accent mb-2">⚡</p>
                  <p>No Cloud Uploads</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Visualization Screen
          <>
            {currentView === 'galaxy' ? (
              <MemoryGalaxy
                clusters={clusters}
                onNodeClick={setSelectedNode}
                selectedClusterId={selectedNode?.id}
              />
            ) : (
              <LocationGlobe
                locations={locations}
                onNodeClick={setSelectedNode}
                selectedLocationId={selectedNode?.id}
              />
            )}

            {/* Top Action Bar */}
            <div className="absolute top-4 left-72 right-96 flex gap-3 z-50">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-cosmic-dark bg-opacity-50 border border-cosmic-accent border-opacity-20 rounded-lg text-sm text-cosmic-accent hover:bg-opacity-70 transition-all backdrop-blur"
              >
                ← Back
              </button>
            </div>
          </>
        )}
      </main>

      {/* Photo Panel */}
      <PhotoPanel
        selectedNode={selectedNode}
        onClose={() => setSelectedNode(null)}
        currentView={currentView}
      />
    </div>
  );
}

export default App;
