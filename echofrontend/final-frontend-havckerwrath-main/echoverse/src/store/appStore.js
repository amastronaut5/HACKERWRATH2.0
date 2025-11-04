import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // View state
  currentView: 'galaxy', // 'galaxy' or 'globe'
  
  // Photo and metadata
  photos: [],
  clusters: [],
  locations: [],
  
  // UI state
  selectedNode: null,
  searchQuery: '',
  timelineYear: null,
  isLoadingPhotos: false,
  
  // Actions
  setCurrentView: (view) => set({ currentView: view }),
  setPhotos: (photos) => set({ photos }),
  setClusters: (clusters) => set({ clusters }),
  setLocations: (locations) => set({ locations }),
  setSelectedNode: (node) => set({ selectedNode: node }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setTimelineYear: (year) => set({ timelineYear: year }),
  setIsLoadingPhotos: (loading) => set({ isLoadingPhotos: loading }),
  
  // Reset
  reset: () => set({
    photos: [],
    clusters: [],
    locations: [],
    selectedNode: null,
    searchQuery: '',
    timelineYear: null,
  }),
}));