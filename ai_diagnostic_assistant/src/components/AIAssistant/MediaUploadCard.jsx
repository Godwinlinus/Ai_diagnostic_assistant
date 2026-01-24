import { useRef, useState } from "react";
import {
  MdAddAPhoto,
  MdOutlineFileUpload,
} from "react-icons/md";

const ACCEPTED_TYPES =
  "image/*,.pdf,.dicom,.dcm,.zip";

const MediaUploadCard = () => {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative group p-12 transition-all flex flex-col items-center justify-center text-center
        border-2 border-dashed rounded-xl
        ${
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark"
        }`}
    >
      {/* Hidden input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ACCEPTED_TYPES}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Icon */}
      <div className="w-16 h-16 bg-slate-200 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-slate-400 dark:text-primary transition-transform">
        <MdAddAPhoto className="text-3xl" />
      </div>

      <h4 className="text-lg font-semibold mb-2">
        Upload Medical Media
      </h4>

      <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto mb-8">
        Drag & drop X-rays, dermoscopy images, PDFs, or clinical photos.
      </p>

      <button
        onClick={() => fileInputRef.current.click()}
        className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2"
      >
        <MdOutlineFileUpload className="text-sm" />
        Select Files
      </button>

      {/* File preview */}
      {files.length > 0 && (
        <div className="mt-6 w-full max-w-sm text-left">
          <p className="text-xs text-slate-400 mb-2">
            Uploaded files
          </p>
          <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
            {files.map((file, i) => (
              <li key={i} className="truncate">
                {file.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MediaUploadCard;
