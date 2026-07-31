import React, { useState, useCallback, useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { FileIcon } from './icons/FileIcon';

interface FileUploadProps {
  id: string;
  label: string;
  description: string;
  acceptedFileTypes: string;
  multiple?: boolean;
  onFilesChange: (files: File[]) => void;
  files: File[];
}

export const FileUpload: React.FC<FileUploadProps> = ({
  id,
  label,
  description,
  acceptedFileTypes,
  multiple = false,
  onFilesChange,
  files,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((fileList: FileList | null) => {
    if (fileList) {
      const newFiles = Array.from(fileList);
      
      if (!multiple) {
        onFilesChange(newFiles);
      } else {
        // Append logic: Filter out duplicates based on name and size
        const uniqueNewFiles = newFiles.filter(nf => 
            !files.some(cf => cf.name === nf.name && cf.size === nf.size)
        );
        onFilesChange([...files, ...uniqueNewFiles]);
      }
    }
  }, [onFilesChange, files, multiple]);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };
  
  const handleClear = () => {
    onFilesChange([]);
    if(inputRef.current) {
        inputRef.current.value = "";
    }
  }

  const handleRemoveFile = (indexToRemove: number) => {
      const updatedFiles = files.filter((_, index) => index !== indexToRemove);
      onFilesChange(updatedFiles);
  }

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <label
        htmlFor={id}
        className={`relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 
          ${isDragging ? 'border-ocean-blue bg-ocean-light/20' : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click o arrastra</span> para subir</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="file"
          className="hidden"
          accept={acceptedFileTypes}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>
      {files.length > 0 && (
        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Seleccionados: {files.length}</h4>
             <button onClick={handleClear} className="text-xs text-red-500 hover:text-red-700 font-medium">Limpiar Todo</button>
          </div>
          <ul className="max-h-32 overflow-y-auto space-y-2 pr-2">
            {files.map((file, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-2 rounded-md group">
                <FileIcon className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0" />
                <span className="truncate flex-grow" title={file.name}>{file.name}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 pl-2 mr-2">{Math.round(file.size / 1024)} KB</span>
                <button 
                    onClick={(e) => { e.preventDefault(); handleRemoveFile(index); }}
                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Eliminar archivo"
                >
                    &times;
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};