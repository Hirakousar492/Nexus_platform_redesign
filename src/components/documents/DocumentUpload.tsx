import React, { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle, Loader } from 'lucide-react';

interface DocumentUploadProps {
  onFileSelect?: (file: File) => void;
  onUpload?: (files: File[]) => void;
}

export const DocumentUpload: React.FC<DocumentUploadProps> = ({
  onFileSelect,
  onUpload,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<number, number>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    const documentFiles = files.filter((f) =>
      ['application/pdf', 'application/msword', 'text/plain', 
       'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
       'application/vnd.ms-excel',
       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ].includes(f.type) ||
      f.name.endsWith('.pdf') ||
      f.name.endsWith('.doc') ||
      f.name.endsWith('.docx') ||
      f.name.endsWith('.xls') ||
      f.name.endsWith('.xlsx')
    );

    setSelectedFiles([...selectedFiles, ...documentFiles]);
    documentFiles.forEach((f) => onFileSelect?.(f));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles([...selectedFiles, ...files]);
    files.forEach((f) => onFileSelect?.(f));
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleUpload = async () => {
    if (selectedFiles.length > 0) {
      setUploading(true);
      
      // Simulate upload progress
      for (let i = 0; i < selectedFiles.length; i++) {
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 20));
          setUploadProgress(prev => ({ ...prev, [i]: progress }));
        }
      }

      setTimeout(() => {
        onUpload?.(selectedFiles);
        setSelectedFiles([]);
        setUploadProgress({});
        setUploading(false);
      }, 500);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
    const newProgress = { ...uploadProgress };
    delete newProgress[index];
    setUploadProgress(newProgress);
  };

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.pdf')) return '📄';
    if (fileName.endsWith('.doc') || fileName.endsWith('.docx')) return '📝';
    if (fileName.endsWith('.xls') || fileName.endsWith('.xlsx')) return '📊';
    return '📁';
  };

  return (
    <div className="space-y-6">
      {/* Drag & Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer 
          transition-all duration-300 group
          ${dragActive
            ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]'
            : 'border-slate-300 bg-slate-50/50 hover:border-indigo-400 hover:bg-indigo-50/30'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          onChange={handleChange}
          accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
          className="hidden"
        />
        
        <div className="relative">
          <div className={`
            w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br flex items-center justify-center
            transition-all duration-300 group-hover:scale-110
            ${dragActive
              ? 'from-indigo-500 to-purple-600 scale-110'
              : 'from-indigo-100 to-purple-100 group-hover:from-indigo-500 group-hover:to-purple-600'
            }
          `}>
            <Upload size={32} className={`
              transition-all duration-300
              ${dragActive ? 'text-white' : 'text-indigo-600 group-hover:text-white'}
            `} />
          </div>
          
          <p className="text-lg font-semibold text-slate-900 mb-2">
            {dragActive ? 'Drop files here' : 'Drag & drop files here'}
          </p>
          <p className="text-sm text-slate-600 mb-2">
            or <span className="text-indigo-600 font-medium hover:text-indigo-700">browse files</span>
          </p>
          <p className="text-xs text-slate-500">
            Supported formats: PDF, DOC, DOCX, XLS, XLSX, TXT
          </p>
        </div>
      </div>

      {/* Selected Files List */}
      {selectedFiles.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                <File size={18} className="text-indigo-600" />
                Selected Files ({selectedFiles.length})
              </h4>
              {!uploading && (
                <button
                  onClick={() => setSelectedFiles([])}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
          
          <div className="divide-y divide-slate-200">
            {selectedFiles.map((file, idx) => (
              <div key={idx} className="p-4 hover:bg-slate-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{getFileIcon(file.name)}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {file.name}
                        </p>
                        {uploadProgress[idx] === 100 && (
                          <CheckCircle size={14} className="text-emerald-600" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {uploading && uploadProgress[idx] !== undefined && (
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-200 rounded-full h-1.5">
                          <div 
                            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress[idx] || 0}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-600 min-w-[40px]">
                          {uploadProgress[idx] || 0}%
                        </span>
                      </div>
                    )}
                    
                    {!uploading && (
                      <button
                        onClick={() => removeFile(idx)}
                        className="p-1.5 hover:bg-red-100 rounded-lg transition group"
                      >
                        <X size={16} className="text-slate-400 group-hover:text-red-600" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upload Button */}
          <div className="px-5 py-4 bg-slate-50 border-t border-slate-200">
            <button
              onClick={handleUpload}
              disabled={uploading}
              className={`
                w-full px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2
                transition-all duration-300
                ${uploading
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                }
              `}
            >
              {uploading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Upload {selectedFiles.length} {selectedFiles.length === 1 ? 'File' : 'Files'}
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-start gap-3">
          <AlertCircle size={18} className="text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-blue-900 mb-1">Pro Tips</p>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Drag multiple files at once for batch upload</li>
              <li>• Supported files: PDF, DOC, DOCX, XLS, XLSX, TXT</li>
              <li>• Maximum file size: 100MB per file</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};