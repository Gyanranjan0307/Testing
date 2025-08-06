import React, { useState } from "react";

const FileViewerModal = ({ isOpen, file, onClose }) => {
  const [error, setError] = useState(null);

  if (!isOpen || !file?.url) return null;

  // Get file extension safely
  const getFileExtension = () => {
    try {
      const fileName = file.name || '';
      const urlPath = file.url.split('?')[0]; // Remove query parameters
      const extension = fileName.split('.').pop() || urlPath.split('.').pop();
      return extension ? extension.toLowerCase() : '';
    } catch (e) {
      return '';
    }
  };

  const extension = getFileExtension();

  // Supported file types
  const isPdf = extension === "pdf";
  const isImage = ["jpg", "jpeg", "png", "gif", "bmp", "webp", "svg"].includes(extension);
  const isOffice = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(extension);
  const isText = ["txt", "csv", "json", "xml", "md"].includes(extension);
  const isVideo = ["mp4", "webm", "ogg"].includes(extension);
  const isAudio = ["mp3", "wav", "ogg"].includes(extension);

  const renderContent = () => {
    try {
      // For PDFs - use browser's built-in PDF viewer
      if (isPdf) {
        return (
          <iframe
            src={file.url}
            className="w-full h-[80vh] border-none"
            title="PDF Preview"
            onError={() => setError("Browser cannot display this PDF")}
          />
        );
      }

      // For Office documents - use Microsoft Office Online Viewer
      if (isOffice) {
        return (
          <iframe
            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(file.url)}`}
            className="w-full h-[80vh] border-none"
            title="Office Document Preview"
            onError={() => setError("Cannot preview this document")}
          />
        );
      }

      // Images
      if (isImage) {
        return (
          <div className="flex justify-center">
            <img 
              src={file.url} 
              alt={file.name} 
              className="max-w-full max-h-[80vh] object-contain"
              onError={() => setError("Cannot display this image")}
            />
          </div>
        );
      }

      // Text files
      if (isText) {
        return (
          <iframe
            src={file.url}
            className="w-full h-[80vh] border-none"
            title="Text Preview"
            onError={() => setError("Cannot display this text file")}
          />
        );
      }

      // Videos
      if (isVideo) {
        return (
          <video 
            controls 
            className="w-full max-h-[80vh]"
            onError={() => setError("Cannot play this video")}
          >
            <source src={file.url} type={`video/${extension}`} />
            Your browser does not support this video format
          </video>
        );
      }

      // Audio
      if (isAudio) {
        return (
          <audio 
            controls 
            className="w-full"
            onError={() => setError("Cannot play this audio")}
          >
            <source src={file.url} type={`audio/${extension}`} />
            Your browser does not support this audio format
          </audio>
        );
      }

      // For unsupported types - try generic iframe as last resort
      return (
        <iframe
          src={file.url}
          className="w-full h-[80vh] border-none"
          title="File Preview"
          onError={() => setError("Cannot preview this file type")}
        />
      );

    } catch (err) {
      console.error("Error rendering file:", err);
      setError("Error displaying file preview");
      return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="flex justify-between items-center bg-gray-100 p-3 border-b">
          <h3 className="font-medium">{file.name}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✖
          </button>
        </div>

        <div className="p-4 overflow-auto" style={{ maxHeight: "calc(90vh - 60px)" }}>
          {error ? (
            <div className="text-center p-4">
              <p className="text-red-500 mb-2">{error}</p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          ) : (
            renderContent()
          )}
        </div>
      </div>
    </div>
  );
};

export default FileViewerModal;