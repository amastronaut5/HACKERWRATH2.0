import React, { useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export function FlyThroughButton({ onStart, onStop, onReset, isRunning, disabled }) {
  const [showHint, setShowHint] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-2 items-center"
    >
      {showHint && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-xs text-cosmic-accent mr-2 animate-pulse"
          onAnimationComplete={() => {
            setTimeout(() => setShowHint(false), 3000);
          }}
        >
          ✨ Explore memories
        </motion.span>
      )}

      <button
        onClick={isRunning ? onStop : onStart}
        disabled={disabled}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
          isRunning
            ? 'bg-cosmic-pink bg-opacity-20 border border-cosmic-pink text-cosmic-pink hover:bg-opacity-30'
            : 'bg-cosmic-accent bg-opacity-20 border border-cosmic-accent text-cosmic-accent hover:bg-opacity-30'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {isRunning ? (
          <>
            <Pause size={16} />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play size={16} />
            <span>Fly Through</span>
          </>
        )}
      </button>

      {isRunning && (
        <button
          onClick={onReset}
          className="p-2 rounded-lg bg-cosmic-purple bg-opacity-20 border border-cosmic-purple text-cosmic-purple hover:bg-opacity-30 transition-all"
          title="Reset flight"
        >
          <RotateCcw size={16} />
        </button>
      )}
    </motion.div>
  );
}