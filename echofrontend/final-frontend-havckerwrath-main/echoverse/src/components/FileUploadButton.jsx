import React, { useState } from 'react';
import { Upload, Folder } from 'lucide-react';
import { motion } from 'framer-motion';

export function FileUploadButton({ onFilesSelected, isLoading }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter(
      (file) => file.type.startsWith('image/')
    );

    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleFolderInput = async (e) => {
    const items = e.target.files;
    const files = Array.from(items).filter((file) => file.type.startsWith('image/'));

    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`${
        isDragging
          ? 'bg-cosmic-accent bg-opacity-20 border-cosmic-accent'
          : 'bg-cosmic-light bg-opacity-10 border-cosmic-accent border-opacity-20'
      } border-2 border-dashed rounded-lg p-8 transition-all cursor-pointer hover:border-opacity-50`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="text-center">
        <motion.div
          animate={{ y: isDragging ? -5 : 0 }}
          className="mb-4"
        >
          <Upload
            size={48}
            className="mx-auto text-cosmic-accent"
          />
        </motion.div>

        <h3 className="text-lg font-semibold text-white mb-2">
          {isLoading ? 'Processing...' : 'Upload Your Photos'}
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          Drag and drop photos here, or click to browse
        </p>

        <div className="flex flex-col gap-3">
          <label className="relative cursor-pointer inline-block">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              disabled={isLoading}
              className="hidden"
            />
            <span className="px-6 py-2 bg-cosmic-accent bg-opacity-20 border border-cosmic-accent rounded-lg text-cosmic-accent hover:bg-opacity-30 transition-all inline-block disabled:opacity-50">
              {isLoading ? 'Loading...' : 'Select Photos'}
            </span>
          </label>

          <label className="relative cursor-pointer inline-block">
            <input
              type="file"
              webkitdirectory="true"
              directory="true"
              onChange={handleFolderInput}
              disabled={isLoading}
              className="hidden"
            />
            <span className="px-6 py-2 bg-cosmic-purple bg-opacity-20 border border-cosmic-purple rounded-lg text-cosmic-purple hover:bg-opacity-30 transition-all inline-flex items-center gap-2 disabled:opacity-50">
              <Folder size={16} />
              {isLoading ? 'Loading...' : 'Select Folder'}
            </span>
          </label>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          ✓ All processing happens locally
        </p>
      </div>
    </motion.div>
  );
}