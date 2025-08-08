import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const JIRComponent = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(null); // doc.id or null

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showModal) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          if (selectedImageIndex > 0) {
            setSelectedImageIndex(selectedImageIndex - 1);
          }
          break;
        case 'ArrowRight':
          if (selectedImageIndex < photos.length - 1) {
            setSelectedImageIndex(selectedImageIndex + 1);
          }
          break;
        case 'Escape':
          setShowModal(false);
          break;
        default:
          break;
      }
    };

    if (showModal) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal, selectedImageIndex]);
  const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop', alt: 'Damage Photo 1' },
    { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop', alt: 'Surveyor Photo' },
    { id: 3, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop', alt: 'Vehicle Damage 1' },
    { id: 4, src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=80&h=80&fit=crop', alt: 'Damage Photo 3' },
    { id: 5, src: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=80&h=80&fit=crop', alt: 'Damage Photo 4' },
  ];

  const videos = [
    { 
      id: 1, 
      thumbnail: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=80&h=80&fit=crop', 
      videoUrl: '/src/assets/video.mp4',
      alt: 'Industrial Survey Video 1' 
    },
    { 
      id: 2, 
      thumbnail: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=80&h=80&fit=crop', 
      videoUrl: '/src/assets/video.mp4',
      alt: 'Industrial Survey Video 2' 
    },
  ];

  const documents = [
    { id: 1, name: 'Snapshot.pdf' },
    { id: 2, name: 'unnamed-2...pdf' },
  ];

  const jirReports = [
    { id: 1, src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=80&h=80&fit=crop', alt: 'JIR Report' },
  ];
  const navigate = useNavigate();

  const handleSelect = () => {
  
      // Navigate to ILA form with selected template
      navigate('/claim/IN11-1514-1545-0000/stage/ila-process/tab/single-pager');
  
  };
  return (
    <div className="min-h-screen">
      <div className="mx-auto bg-white rounded-lg border border-gray-200 shadow-sm">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900 text-left">JIR</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* User Info and Comment */}
          <div className="flex items-start gap-3 mb-6">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face"
              alt="Esther Howard"
              className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900">Esther Howard</span>
                <span className="bg-pink-100 text-red-600 text-xs px-2 py-1 rounded-full">
                  Surveyor
                </span>
              </div>
              <div className="text-xs text-gray-500 mb-2 text-left">
                Today, 10:10 PM
              </div>
              <div className="text-sm text-gray-700 text-left">
                Survey has been complete
              </div>
            </div>
          </div>

          {/* Media Galleries */}
          <div className="bg-gray-50 rounded-lg mb-6" style={{
            height: '146px',
            top: '127px',
            left: '36px',
            opacity: 1,
            gap: '10px',
            borderRadius: '10px',
            paddingTop: '15px',
            paddingRight: '22px',
            paddingBottom: '20px',
            paddingLeft: '22px'
          }}>
                                        <div className="flex flex-wrap items-start" style={{ gap: '40px' }}>
                {/* Photos */}
                <div className="">
                  <div className="mb-3 text-left">
                    <span className="font-semibold text-sm text-gray-900">Photos </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      5
                    </span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {photos.map((photo) => (
                      <div key={photo.id} className="relative">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-14 h-14 rounded-md object-cover cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => {
                            setSelectedImageIndex(photo.id - 1);
                            setShowModal(true);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Videos */}
                <div className="">
                  <div className="mb-3 text-left">
                    <span className="font-semibold text-sm text-gray-900">Videos </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      2
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {videos.map((video, index) => (
                      <div key={video.id} className="relative">
                        <img
                          src={video.thumbnail}
                          alt={video.alt}
                          className="w-14 h-14 rounded-md object-cover cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => {
                            console.log('Video clicked:', index, videos[index]);
                            setSelectedVideoIndex(index);
                            setShowVideoModal(true);
                          }}
                        />
                        <div 
                          className="absolute inset-0 flex items-center justify-center cursor-pointer"
                          onClick={() => {
                            console.log('Video play button clicked:', index, videos[index]);
                            setSelectedVideoIndex(index);
                            setShowVideoModal(true);
                          }}
                        >
                          <div className="bg-black bg-opacity-50 rounded-full w-6 h-6 flex items-center justify-center">
                            <svg width="10" height="12" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M1 1L11 7L1 13V1Z" fill="white"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documents */}
                <div className="">
                  <div className="mb-3 text-left">
                    <span className="font-semibold text-sm text-gray-900">Documents </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      2
                    </span>
                  </div>
                  <div className="flex gap-3">
                    {documents.map((doc) => (
                      <div key={doc.id} className="text-center">
                        <div className="w-10 h-14 rounded flex items-center justify-center mb-1 cursor-pointer" onClick={() => setShowPdfModal(doc.id)}>
                          <img 
                            src="/src/assets/pdf.svg" 
                            alt="PDF Document" 
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="text-xs text-gray-600 max-w-16 truncate">
                          {doc.name}
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                {/* JIR Report */}
                <div className="">
                  <div className="mb-3 text-left">
                    <span className="font-semibold text-sm text-gray-900">JIR Report </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      1
                    </span>
                  </div>
                  <img
                    src="/src/assets/report.jpg"
                    alt="JIR Report"
                    className="w-14 h-14 rounded-md object-cover cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setShowReportModal(true)}
                  />
                </div>
              </div>
          </div>

          {/* Details Footer */}
          <div className="border-t border-gray-200 pt-4">
            <div className="grid grid-cols-3 gap-8 text-sm">
              <div>
                <div className="font-semibold text-gray-700 mb-2 text-left">Start Date & Time of Survey</div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM4 9h16v7H4V9z" clipRule="evenodd" />
                  </svg>
                  <span>Tue, 30 Mar 25</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 5a1 1 0 10-2 0v5a1 1 0 001 1h3a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span>11:00 AM</span>
                </div>
              </div>

              <div>
                <div className="font-semibold text-gray-700 mb-2 text-left">End Date & Time of Survey</div>
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM4 9h16v7H4V9z" clipRule="evenodd" />
                  </svg>
                  <span>Wed, 31 Mar 25</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 5a1 1 0 10-2 0v5a1 1 0 001 1h3a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span>10:10 PM</span>
                </div>
              </div>

              <div>
                <div className="font-semibold text-gray-700 mb-2 text-left">Address</div>
                <div className="text-gray-600 text-sm leading-relaxed text-left">
                  ITC Limited PPB Packaging & Printing Business, Plot No. 1, Sector 11, Sidcul, Haridwar - 249403, Uttrakhand, India
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-6">
            <button
              type="button"
              onClick={() => handleSelect()}
              className="px-8 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition-colors font-semibold"
            >
              Next Stage
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery Lightbox Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Navigation Arrow */}
            {selectedImageIndex > 0 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Right Navigation Arrow */}
            {selectedImageIndex < photos.length - 1 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            {/* Image Container */}
            <div className="relative max-w-5xl max-h-[90vh] flex flex-col items-center">
              <img
                src={photos[selectedImageIndex].src.replace('w=80&h=80', 'w=1200&h=800')}
                alt={photos[selectedImageIndex].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600/cccccc/666666?text=Image+Not+Available';
                }}
              />
              
              {/* Image Counter */}
              <div className="mt-4 text-white text-center">
                <p className="text-lg font-semibold">{photos[selectedImageIndex].alt}</p>
                <p className="text-sm text-gray-300">
                  {selectedImageIndex + 1} of {photos.length}
                </p>
              </div>
            </div>

            {/* Keyboard Navigation */}
            <div className="hidden">
              {/* This div is for keyboard event handling */}
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50" onClick={() => setShowVideoModal(false)}>
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Navigation Arrow */}
            {selectedVideoIndex > 0 && (
              <button
                onClick={() => setSelectedVideoIndex(selectedVideoIndex - 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Right Navigation Arrow */}
            {selectedVideoIndex < videos.length - 1 && (
              <button
                onClick={() => setSelectedVideoIndex(selectedVideoIndex + 1)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full w-12 h-12 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              </button>
            )}

            {/* Video Container */}
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  key={videos[selectedVideoIndex].videoUrl}
                  className="w-[90vw] h-[90vh] object-contain rounded-lg shadow-2xl"
                  controls
                  autoPlay
                  muted
                  onError={(e) => {
                    console.error('Video failed to load:', e);
                  }}
                >
                  <source src={videos[selectedVideoIndex].videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Video Info */}
              <div className="mt-4 text-white text-center">
                <p className="text-lg font-semibold">{videos[selectedVideoIndex].alt}</p>
                <p className="text-sm text-gray-300">
                  {selectedVideoIndex + 1} of {videos.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* JIR Report Preview Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50" onClick={() => setShowReportModal(false)}>
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowReportModal(false)}
              className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Report Container */}
            <div className="relative max-w-6xl max-h-[90vh] flex flex-col items-center">
              <div className="relative w-full max-w-4xl">
                <img
                  src="/src/assets/report.jpg"
                  alt="JIR Report"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/cccccc/666666?text=Report+Not+Available';
                  }}
                />
              </div>
              
              {/* Report Info */}
              <div className="mt-4 text-white text-center">
                <p className="text-lg font-semibold">JIR Report</p>
                <p className="text-sm text-gray-300">Joint Inspection Report</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PDF Preview Modal */}
      {showPdfModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50" onClick={() => setShowPdfModal(null)}>
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowPdfModal(null)}
              className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-800 z-20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative max-w-4xl w-full h-[80vh] flex flex-col items-center bg-white rounded-lg shadow-2xl">
              <iframe
                src="/sample-claim.pdf"
                title="Sample Claim PDF"
                className="w-full h-full rounded-lg"
                style={{ minHeight: '500px' }}
              />
              <div className="mt-2 text-center">
                <p className="text-lg font-semibold text-gray-800">Sample Claim PDF Preview</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JIRComponent;