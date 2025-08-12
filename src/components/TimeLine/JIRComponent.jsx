import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './JIRComponent.css';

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
    <div className="jir-main">
      <div className="jir-container">
        {/* Header */}
        <div className="jir-header">
          <h2 className="jir-title">JIR</h2>
        </div>

        {/* Content */}
        <div className="jir-content">
          {/* User Info and Comment */}
          <div className="jir-user-section">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face"
              alt="Esther Howard"
              className="jir-user-avatar" />
            <div className="jir-user-info">
              <div className="jir-user-header">
                <span className="jir-user-name">Esther Howard</span>
                <span className="jir-user-badge">
                  Surveyor
                </span>
              </div>
              <div className="jir-user-time">
                Today, 10:10 PM
              </div>
              <div className="jir-user-comment">
                Survey has been complete
              </div>
            </div>
          </div>

          {/* Media Galleries */}
          <div className="jir-media-container">
            <div className="jir-media-grid">
                {/* Photos */}
                <div className="jir-media-section">
                  <div className="jir-media-header">
                    <span className="jir-media-title">Photos </span>
                    <span className="jir-media-count">
                      5
                    </span>
                  </div>
                  <div className="jir-photos-grid">
                    {photos.map((photo) => (
                      <div key={photo.id} className="jir-photo-item">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="jir-photo"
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
                <div className="jir-media-section">
                  <div className="jir-media-header">
                    <span className="jir-media-title">Videos </span>
                    <span className="jir-media-count">
                      2
                    </span>
                  </div>
                  <div className="jir-videos-grid">
                    {videos.map((video, index) => (
                      <div key={video.id} className="jir-video-item">
                        <img
                          src={video.thumbnail}
                          alt={video.alt}
                          className="jir-video-thumbnail"
                          onClick={() => {
                            console.log('Video clicked:', index, videos[index]);
                            setSelectedVideoIndex(index);
                            setShowVideoModal(true);
                          }}
                        />
                        <div 
                          className="jir-video-overlay"
                          onClick={() => {
                            console.log('Video play button clicked:', index, videos[index]);
                            setSelectedVideoIndex(index);
                            setShowVideoModal(true);
                          }}
                        >
                          <div className="jir-video-play-button">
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
                <div className="jir-media-section">
                  <div className="jir-media-header">
                    <span className="jir-media-title">Documents </span>
                    <span className="jir-media-count">
                      2
                    </span>
                  </div>
                  <div className="jir-documents-grid">
                    {documents.map((doc) => (
                      <div key={doc.id} className="jir-document-item">
                        <div className="jir-document-icon" onClick={() => setShowPdfModal(doc.id)}>
                          <img 
                            src="/src/assets/pdf.svg" 
                            alt="PDF Document" 
                            className="jir-document-image"
                          />
                        </div>
                        <div className="jir-document-name">
                          {doc.name}
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                {/* JIR Report */}
                <div className="jir-media-section">
                  <div className="jir-media-header">
                    <span className="jir-media-title">JIR Report </span>
                    <span className="jir-media-count">
                      1
                    </span>
                  </div>
                  <img
                    src="/src/assets/report.jpg"
                    alt="JIR Report"
                    className="jir-report-image"
                    onClick={() => setShowReportModal(true)}
                  />
                </div>
              </div>
          </div>

          {/* Details Footer */}
          <div className="jir-footer">
            <div className="jir-footer-grid">
              <div className="jir-footer-section">
                <div className="jir-footer-title">Start Date & Time of Survey</div>
                <div className="jir-footer-item">
                  <svg className="jir-footer-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM4 9h16v7H4V9z" clipRule="evenodd" />
                  </svg>
                  <span className="jir-footer-text">Tue, 30 Mar 25</span>
                </div>
                <div className="jir-footer-item">
                  <svg className="jir-footer-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 5a1 1 0 10-2 0v5a1 1 0 001 1h3a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span className="jir-footer-text">11:00 AM</span>
                </div>
              </div>

              <div className="jir-footer-section">
                <div className="jir-footer-title">End Date & Time of Survey</div>
                <div className="jir-footer-item">
                  <svg className="jir-footer-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM4 9h16v7H4V9z" clipRule="evenodd" />
                  </svg>
                  <span className="jir-footer-text">Wed, 31 Mar 25</span>
                </div>
                <div className="jir-footer-item">
                  <svg className="jir-footer-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 5a1 1 0 10-2 0v5a1 1 0 001 1h3a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span className="jir-footer-text">10:10 PM</span>
                </div>
              </div>

              <div className="jir-footer-section">
                <div className="jir-footer-title">Address</div>
                <div className="jir-address-text">
                  ITC Limited PPB Packaging & Printing Business, Plot No. 1, Sector 11, Sidcul, Haridwar - 249403, Uttrakhand, India
                </div>
              </div>
            </div>
          </div>
          <div className="jir-action-container">
            <button
              type="button"
              onClick={() => handleSelect()}
              className="jir-action-button"
            >
              Next Stage
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery Lightbox Modal */}
      {showModal && (
        <div className="jir-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="jir-modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="jir-modal-close-button"
            >
              <svg className="jir-modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Navigation Arrow */}
            {selectedImageIndex > 0 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
                className="jir-nav-button jir-nav-button-left"
              >
                <svg className="jir-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Right Navigation Arrow */}
            {selectedImageIndex < photos.length - 1 && (
              <button
                onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
                className="jir-nav-button jir-nav-button-right"
              >
                <svg className="jir-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            {/* Image Container */}
            <div className="jir-image-container">
              <img
                src={photos[selectedImageIndex].src.replace('w=80&h=80', 'w=1200&h=800')}
                alt={photos[selectedImageIndex].alt}
                className="jir-modal-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600/cccccc/666666?text=Image+Not+Available';
                }}
              />
              
              {/* Image Counter */}
              <div className="jir-image-info">
                <p className="jir-image-title">{photos[selectedImageIndex].alt}</p>
                <p className="jir-image-counter">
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
        <div className="jir-video-modal-overlay" onClick={() => setShowVideoModal(false)}>
          <div className="jir-modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowVideoModal(false)}
              className="jir-modal-close-button"
            >
              <svg className="jir-modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Navigation Arrow */}
            {selectedVideoIndex > 0 && (
              <button
                onClick={() => setSelectedVideoIndex(selectedVideoIndex - 1)}
                className="jir-nav-button jir-nav-button-left"
              >
                <svg className="jir-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Right Navigation Arrow */}
            {selectedVideoIndex < videos.length - 1 && (
              <button
                onClick={() => setSelectedVideoIndex(selectedVideoIndex + 1)}
                className="jir-nav-button jir-nav-button-right"
              >
                <svg className="jir-nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              </button>
            )}

            {/* Video Container */}
            <div className="jir-video-container">
              <div className="jir-video-wrapper">
                <video
                  key={videos[selectedVideoIndex].videoUrl}
                  className="jir-modal-video"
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
              <div className="jir-video-info">
                <p className="jir-video-title">{videos[selectedVideoIndex].alt}</p>
                <p className="jir-video-counter">
                  {selectedVideoIndex + 1} of {videos.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* JIR Report Preview Modal */}
      {showReportModal && (
        <div className="jir-video-modal-overlay" onClick={() => setShowReportModal(false)}>
          <div className="jir-modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowReportModal(false)}
              className="jir-modal-close-button"
            >
              <svg className="jir-modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Report Container */}
            <div className="jir-report-container">
              <div className="jir-report-wrapper">
                <img
                  src="/src/assets/report.jpg"
                  alt="JIR Report"
                  className="jir-modal-report"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600/cccccc/666666?text=Report+Not+Available';
                  }}
                />
              </div>
              
              {/* Report Info */}
              <div className="jir-report-info">
                <p className="jir-report-title">JIR Report</p>
                <p className="jir-report-subtitle">Joint Inspection Report</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PDF Preview Modal */}
      {showPdfModal && (
        <div className="jir-modal-overlay" onClick={() => setShowPdfModal(null)}>
          <div className="jir-modal-container" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowPdfModal(null)}
              className="jir-modal-close-button"
            >
              <svg className="jir-modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="jir-pdf-container">
              <iframe
                src="/sample-claim.pdf"
                title="Sample Claim PDF"
                className="jir-pdf-iframe"
              />
              <div className="jir-pdf-info">
                <p className="jir-pdf-title">Sample Claim PDF Preview</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JIRComponent;