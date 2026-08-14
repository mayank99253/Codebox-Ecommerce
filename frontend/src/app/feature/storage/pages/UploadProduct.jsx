import React, { useRef, useState } from 'react';
import {
  Upload,
  FileArchive,
  FolderUp,
  CheckCircle2,
  AlertCircle,
  X,
  RotateCcw,
  ArrowRight,
  FileText,
  ArrowLeft
} from 'lucide-react';
import { useStorage } from '../hook/useStorage'
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductLoader from '../../../components/loaders/ProductLoader';

export default function UploadProduct({
  maxSizeMB = 300,
}) {

  const { handleSellerUpload } = useStorage()
  const { uploadKeyError } = useSelector((s) => s.storage)
  const { productId } = useParams()
  const navigate = useNavigate()

  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [validationError, setValidationError] = useState('');
  const [mode, setMode] = useState('zip'); // 'zip' | 'folder'
  const [progress, setProgress] = useState(0);

  const [localStatus, setLocalStatus] = useState('idle');


  const zipInputRef = useRef(null);
  const folderInputRef = useRef(null);

  // Format bytes to readable string
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Calculate total size
  const totalSizeBytes = selectedFiles.reduce((acc, file) => acc + file.size, 0);

  // Process & Validate Files
  const handleFiles = (fileList) => {
    setValidationError('');
    const filesArray = Array.from(fileList);

    if (filesArray.length === 0) return;

    // Check total size limit
    const totalMB = filesArray.reduce((acc, file) => acc + file.size, 0) / (1024 * 1024);
    if (totalMB > maxSizeMB) {
      setValidationError(`Total package size exceeds the ${maxSizeMB}MB limit (${totalMB.toFixed(1)}MB selected).`);
      return;
    }

    // Validate type if in zip mode (drag and drop)
    if (filesArray.length > 1) {
      setValidationError('Select a single .zip file. Multiple files are not supported.');
      return;
    }
    const file = filesArray[0];
    const isZip = file.name.toLowerCase().endsWith('.zip')
      || file.type === 'application/zip'
      || file.type === 'application/x-zip-compressed';
    if (!isZip) {
      setValidationError('Select a single .zip file.');
      return;
    }

    setSelectedFiles(filesArray);
  };

  // Drag and Drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const triggerSelect = () => {
    if (localStatus === 'uploading') return;
    if (mode === 'zip') {
      zipInputRef.current?.click();
    } else {
      folderInputRef.current?.click();
    }
  };

  const handleClearSelection = (e) => {
    e.stopPropagation();
    setSelectedFiles([]);
    setValidationError('');
    if (zipInputRef.current) zipInputRef.current.value = '';
    if (folderInputRef.current) folderInputRef.current.value = '';
  };

  const handleStartUpload = async () => {
    if (selectedFiles.length > 0) {
      setLocalStatus('uploading');
      setProgress(0);
      try {
        await handleSellerUpload(productId, selectedFiles[0], setProgress);
        setLocalStatus('success');
        setTimeout(() => {
          navigate(`/dashboard/products`);
        }, 2000);
      } catch (err) {
        setLocalStatus('error');
      }
    }
  };

  // Determine current active state
  const isError = localStatus === 'error' || Boolean(validationError);
  const isSuccess = localStatus === 'success';
  const isUploading = localStatus === 'uploading';
  const hasFiles = selectedFiles.length > 0;


  return (
    <div className="w-full max-w-xl mx-auto font-sans text-neutral-200">
      {/* Hidden File Inputs */}
      <input
        ref={zipInputRef}
        type="file"
        accept=".zip,application/zip,application/x-zip-compressed"
        onChange={handleFileInputChange}
        className="hidden"
      />
      <input
        ref={folderInputRef}
        type="file"
        webkitdirectory=""
        directory=""
        multiple
        onChange={handleFileInputChange}
        className="hidden"
      />
      {!isUploading && (
        <button
          type="button"
          onClick={() => navigate('/dashboard/products')}
          className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-amber-400 mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
      )}
      <div className="bg-[#16120e] rounded-xl border border-amber-900/20 p-6 shadow-2xl backdrop-blur-sm">
        {/* Mode Selector Tabs (Visible during idle/selection) */}
        {!isUploading && !isSuccess && (
          <div className="flex items-center gap-2 mb-4 p-1 bg-[#0c0906] rounded-lg border border-amber-900/20">
            <button
              type="button"
              onClick={() => { setMode('zip'); setSelectedFiles([]); setValidationError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-semibold transition-all ${mode === 'zip'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/30'
                }`}
            >
              <FileArchive className="w-4 h-4" />
              .ZIP File
            </button>
          </div>
        )}

        {/* Drag & Drop Main Zone */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={!hasFiles && !isUploading && !isSuccess ? triggerSelect : undefined}
          role={!hasFiles && !isUploading && !isSuccess ? 'button' : undefined}
          tabIndex={!hasFiles && !isUploading && !isSuccess ? 0 : undefined}
          onKeyDown={(e) => {
            if (hasFiles || isUploading || isSuccess) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerSelect();
            }
          }}

          className={`relative rounded-xl border-2 border-dashed transition-all duration-200 p-8 text-center flex flex-col items-center justify-center min-h-[240px] ${dragActive
            ? 'border-amber-400 bg-amber-500/10 scale-[1.01]'
            : isError
              ? 'border-red-500/40 bg-red-950/10'
              : isSuccess
                ? 'border-emerald-500/40 bg-emerald-950/10'
                : 'border-amber-900/30 bg-[#100d0a] hover:border-amber-500/50 hover:bg-amber-500/5 cursor-pointer'
            }`}
        >
          {/* STATE 1: SUCCESS */}
          {isSuccess ? (
            <div className="flex flex-col items-center space-y-3 animate-in fade-in duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-neutral-100">Upload Complete!</h3>
                <p className="text-xs text-neutral-400">
                  {selectedFiles.length === 1
                    ? selectedFiles[0].name
                    : `${selectedFiles.length} files (${formatBytes(totalSizeBytes)})`}
                </p>
              </div>
            </div>
          ) : isUploading ? (
            /* STATE 2: UPLOADING */
            <div className="w-full max-w-md space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 animate-pulse">
                  {mode === 'zip' ? <FileArchive className="w-5 h-5" /> : <FolderUp className="w-5 h-5" />}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-neutral-200 truncate">
                  Uploading {selectedFiles.length === 1 ? selectedFiles[0].name : `${selectedFiles.length} files`}
                </p>
                <p className="text-xs text-neutral-400">{formatBytes(totalSizeBytes)}</p>
              </div>

              {/* Progress Bar Container */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-neutral-400 font-mono">
                  <span>Progress</span>
                  <span>{Math.min(100, Math.max(0, Math.round(progress)))}%</span>
                </div>
                <div className="w-full h-2 bg-[#0c0906] rounded-full overflow-hidden border border-amber-900/20">
                  <div
                    className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-200 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : hasFiles ? (
            /* STATE 3: SELECTED (PRE-UPLOAD) */
            <div className="w-full space-y-4 animate-in fade-in duration-200" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between p-3 bg-[#0c0906] rounded-lg border border-amber-900/30 text-left">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="p-2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                    {mode === 'zip' ? <FileArchive className="w-5 h-5" /> : <FolderUp className="w-5 h-5" />}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium text-neutral-200 truncate">
                      {selectedFiles.length === 1 ? selectedFiles[0].name : `${selectedFiles.length} files selected`}
                    </p>
                    <p className="text-xs text-neutral-400 font-mono">
                      {formatBytes(totalSizeBytes)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="p-1 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                  title="Remove selection"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Validation Warning if present */}
              {validationError && (
                <div className="flex items-center space-x-2 text-xs text-red-400 bg-red-950/20 p-2.5 rounded-lg border border-red-500/20">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Start Upload Button */}
              <button
                type="button"
                onClick={handleStartUpload}
                disabled={Boolean(validationError)}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-neutral-950 font-semibold text-sm rounded-lg transition-all shadow-lg shadow-amber-500/10"
              >
                <span>Start Upload</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* STATE 4: IDLE / EMPTY */
            <div className="flex flex-col items-center space-y-3 pointer-events-none">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Upload className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-neutral-200">
                  <span className="text-amber-400 hover:underline">Click to browse</span> or drag and drop
                </p>
                <p className="text-xs text-neutral-400">
                  {mode === 'zip'
                    ? `Single .zip file package (max ${maxSizeMB}MB)`
                    : `Source code directory (max ${maxSizeMB}MB total)`}
                </p>
              </div>
            </div>
          )}

          {/* STATE 5: ERROR STATE OVERLAY / DISPLAY */}
          {localStatus === 'error' && (
            <div className="mt-4 w-full p-3 bg-red-950/30 border border-red-500/30 rounded-lg text-left flex items-start justify-between gap-3 animate-in fade-in">
              <div className="flex items-start space-x-2 text-red-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{uploadKeyError || 'An error occurred during upload. Please try again.'}</span>
              </div>
              
                <button
                  type="button"
                  onClick={handleStartUpload}
                  className="flex items-center space-x-1 text-xs font-semibold text-amber-400 hover:text-amber-300 shrink-0 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-2 py-1 rounded transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="mt-4 flex flex-col gap-5 items-center justify-between text-[11px] text-neutral-400 px-1 font-mono">
          <p className="text-[10px] text-amber-500/70 mt-2 px-1">
            ⚠️ Do not include the node_modules folder in the zip. The buyer runs npm install.
          </p>
          <div className="flex gap-6 items-center">
            <div className='flex'>
              <FileText className="w-3.5 h-3.5 text-amber-500/60" />
              <span>Max package size: {maxSizeMB}MB</span>
            </div>
            <span>CodeBox Secure Sandbox</span>
          </div>
        </div>
      </div>
    </div>
  );
}