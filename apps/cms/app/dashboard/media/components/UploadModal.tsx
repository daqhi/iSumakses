'use client';

import React, { useCallback, useRef, useState } from 'react';
import NextImage from 'next/image';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onUpload?: (files: File[]) => Promise<void>;
}

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

interface FileEntry {
  file: File;
  preview: string;
  status: UploadStatus;
  progress: number;
  error?: string;
}

export default function UploadModal({ open, onClose, onUpload }: UploadModalProps) {
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [dragging, setDragging] = useState(false);
  const [globalStatus, setGlobalStatus] = useState<UploadStatus>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((incoming: File[]) => {
    const entries: FileEntry[] = incoming.map((file) => ({
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
      status: 'idle',
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...entries]);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = Array.from(e.dataTransfer.files).filter((f) =>
        f.type.startsWith('image/')
      );
      if (dropped.length) addFiles(dropped);
    },
    [addFiles]
  );

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length) addFiles(selected);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  };

  const handleUpload = async () => {
    if (!files.length || !onUpload) return;
    setGlobalStatus('uploading');

    // Simulate per-file progress
    const updated = files.map((f) => ({ ...f, status: 'uploading' as UploadStatus, progress: 0 }));
    setFiles(updated);

    // Animate progress bars
    const interval = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.status === 'uploading' && f.progress < 90
            ? { ...f, progress: f.progress + Math.random() * 15 }
            : f
        )
      );
    }, 150);

    try {
      await onUpload(files.map((f) => f.file));
      clearInterval(interval);
      setFiles((prev) => prev.map((f) => ({ ...f, status: 'success', progress: 100 })));
      setGlobalStatus('success');
      setTimeout(() => {
        handleClose();
      }, 1200);
    } catch (err: unknown) {
      clearInterval(interval);
      setFiles((prev) =>
        prev.map((f) => ({ ...f, status: 'error', error: (err as Error)?.message ?? 'Upload failed' }))
      );
      setGlobalStatus('error');
    }
  };

  const handleClose = () => {
    files.forEach((f) => URL.revokeObjectURL(f.preview));
    setFiles([]);
    setGlobalStatus('idle');
    onClose();
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Upload media"
      >
        <div
          className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Upload Media</h2>
              <p className="text-xs text-gray-400 mt-0.5">JPEG, PNG, GIF, WebP · Max 10 MB each</p>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Drop zone */}
          <div className="px-6 pt-5">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={`
                relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 cursor-pointer transition-all duration-200
                ${dragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50'
                }
              `}
            >
              <div className={`rounded-full p-3 transition-colors ${dragging ? 'bg-blue-100' : 'bg-white shadow-sm'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors ${dragging ? 'text-blue-500' : 'text-gray-400'}`} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700">
                  {dragging ? 'Drop files here' : 'Drag & drop or click to browse'}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">Select one or more image files</p>
              </div>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept="image/*,video/*"
                className="hidden"
                onChange={handleFileInput}
              />
            </div>
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className="px-6 mt-4 flex-1 overflow-y-auto space-y-2" style={{ maxHeight: '260px' }}>
              {files.map((entry, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-2.5"
                >
                  {/* Thumbnail */}
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                    {entry.preview ? (
                      <div className="relative w-full h-full">
                        <NextImage src={entry.preview} alt={entry.file.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 truncate">{entry.file.name}</p>
                    <p className="text-xs text-gray-400">{formatBytes(entry.file.size)}</p>

                    {/* Progress bar */}
                    {entry.status === 'uploading' && (
                      <div className="mt-1.5 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full transition-all duration-200"
                          style={{ width: `${entry.progress}%` }}
                        />
                      </div>
                    )}
                    {entry.status === 'error' && (
                      <p className="text-xs text-red-500 mt-0.5">{entry.error}</p>
                    )}
                  </div>

                  {/* Status / remove */}
                  <div className="flex-shrink-0">
                    {entry.status === 'success' && (
                      <div className="rounded-full bg-green-100 p-1">
                        <svg className="h-3.5 w-3.5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    {entry.status === 'error' && (
                      <div className="rounded-full bg-red-100 p-1">
                        <svg className="h-3.5 w-3.5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                    {(entry.status === 'idle') && (
                      <button
                        onClick={() => removeFile(i)}
                        className="rounded-full p-1 text-gray-300 hover:bg-gray-200 hover:text-gray-500 transition-colors"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="px-6 py-4 mt-4 border-t border-gray-100 flex items-center justify-between gap-3">
            <span className="text-xs text-gray-400">
              {files.length > 0 ? `${files.length} file${files.length !== 1 ? 's' : ''} selected` : 'No files selected'}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleClose}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={!files.length || globalStatus === 'uploading' || globalStatus === 'success'}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {globalStatus === 'uploading' ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Uploading…
                  </>
                ) : globalStatus === 'success' ? (
                  <>
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Done
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    Upload
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}