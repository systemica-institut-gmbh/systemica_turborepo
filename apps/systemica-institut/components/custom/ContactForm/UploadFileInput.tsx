'use client';

import Image from 'next/image';
import uploadIcon from '@/public/images/icons/upload.png';
import { Dispatch, SetStateAction, useRef, useState } from 'react';

const UploadFileInput = ({
  setFiles,
  files,
}: {
  setFiles: Dispatch<SetStateAction<File[]>>;
  files: File[];
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const removeFile = (indexToRemove: number) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  const addFiles = (newFiles: FileList) => {
    setFiles([...files, ...Array.from(newFiles)]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const fileUploadChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    addFiles(e.target.files);
  };

  return (
    <div className='mt-4'>
      <input
        type='file'
        name='file-upload'
        multiple
        onChange={fileUploadChangeHandler}
        ref={fileInputRef}
        hidden
      />
      <div
        className={`w-full h-40 rounded-sm border-2 border-dashed ${
          isDragging
            ? 'border-[#1e9091] bg-[#1e909108]'
            : 'border-[#219293]'
        } flex flex-col justify-center items-center gap-2 cursor-pointer`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {!files.length ? (
          <>
            <span>
              <Image
                src={uploadIcon}
                alt='upload icon'
                className='w-5'
              />
            </span>
            <span className='text-sm text-[#219293]'>
              Datei hineinziehen oder Datei auswählen
            </span>
          </>
        ) : (
          <div className='w-full h-full overflow-y-auto px-4 py-2'>
            <div className='text-sm text-[#219293] mb-2'>
              {files.length} Datei(en) ausgewählt:
            </div>
            {files.map((file, index) => (
              <div
                key={index}
                className='text-sm text-[#219293] flex items-center justify-between hover:bg-gray-200 py-1 px-2 rounded'
                onClick={(e) => e.stopPropagation()}
              >
                <span className='truncate flex-1'>{file.name}</span>
                <button
                  onClick={() => removeFile(index)}
                  className='ml-2 text-lg text-red-500 hover:text-red-700'
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadFileInput;
