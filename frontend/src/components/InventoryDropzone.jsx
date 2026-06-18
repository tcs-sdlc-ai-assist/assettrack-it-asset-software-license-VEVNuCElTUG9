import React, { useState, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { UploadIcon } from './common/icons';

export function InventoryDropzone({ onUpload, loading = false, disabled = false }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && !loading) {
      setIsDragOver(true);
    }
  }, [disabled, loading]);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (disabled || loading) return;

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.name.toLowerCase().endsWith('.csv')) {
        setSelectedFile(file);
        onUpload(file);
      }
    }
  }, [disabled, loading, onUpload]);

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      onUpload(file);
    }
    e.target.value = '';
  }, [onUpload]);

  const handleClick = useCallback(() => {
    if (!disabled && !loading && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [disabled, loading]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }, [handleClick]);

  const isDisabled = disabled || loading;

  return (
    <div
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      aria-label="Upload CSV file"
      aria-disabled={isDisabled}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors duration-200 ${
        isDisabled
          ? 'cursor-not-allowed border-neutral-200 bg-neutral-50 opacity-50'
          : isDragOver
            ? 'border-primary-500 bg-primary-50 cursor-copy'
            : 'border-neutral-300 bg-white hover:border-primary-400 hover:bg-primary-50/50 cursor-pointer'
      } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`}
    >
      <UploadIcon
        className={`h-10 w-10 ${
          isDragOver ? 'text-primary-600' : 'text-neutral-400'
        } transition-colors duration-200`}
      />

      <p className="mt-3 text-sm font-medium text-neutral-700">
        Drag &amp; drop CSV file here
      </p>

      <p className="mt-1 text-xs text-neutral-500">
        or{' '}
        <span className="font-medium text-primary-600 underline">
          click to browse
        </span>
      </p>

      {selectedFile && (
        <p className="mt-3 text-sm text-neutral-600">
          Selected:{' '}
          <span className="font-medium text-neutral-800">
            {selectedFile.name}
          </span>
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
        disabled={isDisabled}
      />
    </div>
  );
}

InventoryDropzone.propTypes = {
  onUpload: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
};
