import React from 'react';
import { X, MapPin, Calendar, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function PhotoPanel({ selectedNode, onClose, currentView }) {
  return (
    <AnimatePresence>
      {selectedNode && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          className="w-80 bg-gradient-to-b from-cosmic-light via-cosmic-dark to-cosmic-light bg-opacity-95 backdrop-blur-2xl border-l border-cosmic-accent border-opacity-20 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 border-b border-cosmic-accent border-opacity-10 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-cosmic-accent">
              {currentView === 'galaxy' ? 'Person' : 'Location'}
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-cosmic-accent hover:bg-opacity-20 rounded transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Title */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{selectedNode.name}</h3>
              <p className="text-sm text-gray-400">{selectedNode.photoCount} memories</p>
            </div>

            {/* Info */}
            <div className="space-y-2">
              {currentView === 'galaxy' && (
                <div className="flex items-center gap-3 text-gray-300">
                  <Users size={16} className="text-cosmic-accent" />
                  <span className="text-sm">Face cluster</span>
                </div>
              )}
              {currentView === 'globe' && (
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin size={16} className="text-cosmic-accent" />
                  <span className="text-sm">{selectedNode.name}</span>
                </div>
              )}
            </div>

            {/* Photos Grid */}
            {selectedNode.photos && selectedNode.photos.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                  Sample Photos
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedNode.photos.slice(0, 4).map((photo, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="aspect-square rounded-lg overflow-hidden border border-cosmic-accent border-opacity-20 hover:border-opacity-50 transition-all cursor-pointer group"
                    >
                      <img
                        src={photo.thumbnail || photo.image}
                        alt={`Memory ${idx}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Metadata */}
            {selectedNode.photos && selectedNode.photos.length > 0 && selectedNode.photos[0].date && (
              <div className="pt-4 border-t border-cosmic-accent border-opacity-10">
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <Calendar size={16} className="text-cosmic-accent" />
                  <span>
                    {selectedNode.photos[0].date instanceof Date
                      ? selectedNode.photos[0].date.toLocaleDateString()
                      : selectedNode.photos[0].date}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Color Indicator */}
          {selectedNode.color && (
            <div className="px-4 pb-4">
              <div
                className="w-full h-1 rounded-full"
                style={{ backgroundColor: selectedNode.color }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}