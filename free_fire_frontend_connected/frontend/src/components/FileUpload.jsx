import React, { useState } from 'react';
import { Upload, X, FileImage } from 'lucide-react';
import clsx from 'clsx';

export const FileUpload = ({
  label,
  onChange,
  value,
  error,
  className = '',
  id
}) => {
  const [dragActive, setDragActive] = useState(false);
  const inputId = id || `file_upload_${Math.random().toString(36).substr(2, 9)}`;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file) => {
    if (!file) return;

    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      alert('Only image files are allowed.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (onChange) {
        // Return base64 representation of image
        onChange(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleClear = () => {
    if (onChange) {
      onChange('');
    }
  };

  return (
    <div className={clsx('w-full mb-4', className)}>
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-gaming-gray mb-1.5">
          {label}
        </label>
      )}
      
      {value ? (
        // Preview State
        <div className="relative border border-white/10 rounded-md overflow-hidden bg-gaming-black/80 flex items-center justify-center p-4 min-h-[160px]">
          <img
            src={value}
            alt="Upload preview"
            className="max-h-[140px] rounded-md object-contain border border-white/5 shadow-md"
          />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 transition-colors duration-200"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        // Drag and Drop Area
        <label
          htmlFor={inputId}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={clsx(
            'flex flex-col items-center justify-center border-2 border-dashed rounded-md cursor-pointer transition-all duration-300 min-h-[160px] p-6 text-center bg-gaming-black/50',
            dragActive 
              ? 'border-gaming-neonPurple bg-gaming-neonPurple/5' 
              : 'border-white/10 hover:border-gaming-neonPurple/50',
            error && 'border-red-500/80 bg-red-500/5'
          )}
        >
          <input
            id={inputId}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleChange}
          />
          <Upload size={28} className="text-gaming-gray mb-3" />
          <span className="text-sm font-semibold text-white mb-1">
            Drag & drop snapshot
          </span>
          <span className="text-xs text-gaming-gray">
            or click to browse from device (JPG, PNG)
          </span>
        </label>
      )}
      {error && (
        <p className="mt-1 text-xs text-red-500 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};

export default FileUpload;
