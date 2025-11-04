import React from 'react';
import { Globe, Users, Search, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export function Sidebar({
  currentView,
  onViewChange,
  searchQuery,
  onSearchChange,
  years,
  selectedYear,
  onYearChange,
  isLoading,
  photoCount,
}) {
  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 bg-gradient-to-b from-cosmic-dark via-cosmic-light to-cosmic-dark bg-opacity-90 backdrop-blur-2xl border-r border-cosmic-accent border-opacity-20 flex flex-col overflow-y-auto"
    >
      {/* Header */}
      <div className="p-6 border-b border-cosmic-accent border-opacity-10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cosmic-accent to-cosmic-purple bg-clip-text text-transparent">
          EchoVerse
        </h1>
        <p className="text-xs text-gray-400 mt-1">Memory Galaxy Explorer</p>
      </div>

      {/* Stats */}
      {photoCount > 0 && (
        <div className="px-6 py-4 border-b border-cosmic-accent border-opacity-10">
          <div className="text-sm text-gray-300">
            <p className="flex justify-between mb-2">
              <span>Photos:</span>
              <span className="text-cosmic-accent font-semibold">{photoCount}</span>
            </p>
          </div>
        </div>
      )}

      {/* View Toggle */}
      <div className="p-6 border-b border-cosmic-accent border-opacity-10">
        <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-3">View Mode</h2>
        <div className="space-y-2">
          <button
            onClick={() => onViewChange('galaxy')}
            className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              currentView === 'galaxy'
                ? 'bg-cosmic-accent bg-opacity-20 border border-cosmic-accent text-cosmic-accent'
                : 'text-gray-400 hover:text-cosmic-accent'
            }`}
          >
            <Users size={16} />
            <span className="text-sm">Memory Galaxy</span>
          </button>
          <button
            onClick={() => onViewChange('globe')}
            className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              currentView === 'globe'
                ? 'bg-cosmic-accent bg-opacity-20 border border-cosmic-accent text-cosmic-accent'
                : 'text-gray-400 hover:text-cosmic-accent'
            }`}
          >
            <Globe size={16} />
            <span className="text-sm">Location Globe</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-6 border-b border-cosmic-accent border-opacity-10">
        <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-3">Search</h2>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-cosmic-light bg-opacity-50 border border-cosmic-accent border-opacity-20 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-accent"
          />
        </div>
      </div>

      {/* Timeline */}
      {years.length > 0 && (
        <div className="p-6 border-b border-cosmic-accent border-opacity-10">
          <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
            <Calendar size={14} />
            Timeline
          </h2>
          <div className="space-y-1">
            <button
              onClick={() => onYearChange(null)}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
                selectedYear === null
                  ? 'bg-cosmic-accent bg-opacity-20 text-cosmic-accent'
                  : 'text-gray-400 hover:text-cosmic-accent'
              }`}
            >
              All Years
            </button>
            {years.map((year) => (
              <button
                key={year}
                onClick={() => onYearChange(year)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-all ${
                  selectedYear === year
                    ? 'bg-cosmic-accent bg-opacity-20 text-cosmic-accent'
                    : 'text-gray-400 hover:text-cosmic-accent'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="p-6 border-b border-cosmic-accent border-opacity-10">
          <div className="flex items-center gap-2 text-cosmic-accent">
            <div className="w-4 h-4 border-2 border-cosmic-accent border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Processing photos...</span>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto p-6 border-t border-cosmic-accent border-opacity-10">
        <p className="text-xs text-gray-500 text-center">
          🔒 All data stays local. No cloud uploads.
        </p>
      </div>
    </motion.div>
  );
}