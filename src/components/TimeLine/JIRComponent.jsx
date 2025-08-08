import React from 'react';

const JIRComponent = () => {
  const photos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop', alt: 'Damage Photo 1' },
    { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop', alt: 'Surveyor Photo' },
    { id: 3, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop', alt: 'Vehicle Damage 1' },
    { id: 4, src: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=80&h=80&fit=crop', alt: 'Vehicle Damage 2' },
    { id: 5, src: '', alt: 'More Photos', overlay: '+8' },
  ];

  const videos = [
    { id: 1, src: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=80&h=80&fit=crop', alt: 'Survey Video 1' },
    { id: 2, src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=80&h=80&fit=crop', alt: 'Survey Video 2' },
  ];

  const documents = [
    { id: 1, name: 'Snapshot.pdf' },
    { id: 2, name: 'unnamed-2...pdf' },
  ];

  const jirReports = [
    { id: 1, src: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=80&h=80&fit=crop', alt: 'JIR Report' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 shadow-sm">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900 text-left">JIR</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* User Info and Comment */}
          <div className="flex items-start gap-3 mb-6">
            <img
              src="https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=48&h=48&fit=crop&crop=face"
              alt="Esther Howard"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900">Esther Howard</span>
                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                  Surveyor
                </span>
              </div>
              <div className="text-xs text-gray-500 mb-2">
                Today, 10:10 PM
              </div>
              <div className="text-sm text-gray-700">
                Survey has been complete
              </div>
            </div>
          </div>

          {/* Media Galleries */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-4 gap-6">
              {/* Photos */}
              <div>
                <div className="mb-3">
                  <span className="font-semibold text-sm text-gray-900">Photos </span>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    12
                  </span>
                </div>
                <div className="flex gap-2">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative">
                      {photo.overlay ? (
                        <div className="w-14 h-14 bg-gray-800 rounded-md flex items-center justify-center text-white font-bold text-sm">
                          {photo.overlay}
                        </div>
                      ) : (
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-14 h-14 rounded-md object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Videos */}
              <div>
                <div className="mb-3">
                  <span className="font-semibold text-sm text-gray-900">Videos </span>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    2
                  </span>
                </div>
                <div className="flex gap-2">
                  {videos.map((video) => (
                    <div key={video.id} className="relative">
                      <img
                        src={video.src}
                        alt={video.alt}
                        className="w-14 h-14 rounded-md object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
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
              <div>
                <div className="mb-3">
                  <span className="font-semibold text-sm text-gray-900">Documents </span>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    2
                  </span>
                </div>
                <div className="flex gap-3">
                  {documents.map((doc) => (
                    <div key={doc.id} className="text-center">
                      <div className="bg-red-500 text-white font-bold text-lg w-10 h-14 rounded flex items-center justify-center mb-1">
                        PDF
                      </div>
                      <div className="text-xs text-gray-600 max-w-16 truncate">
                        {doc.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* JIR Report */}
              <div>
                <div className="mb-3">
                  <span className="font-semibold text-sm text-gray-900">JIR Report </span>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                    1
                  </span>
                </div>
                <img
                  src={jirReports[0].src}
                  alt={jirReports[0].alt}
                  className="w-14 h-14 rounded-md object-cover"
                />
              </div>
            </div>
          </div>

          {/* Details Footer */}
          <div className="border-t border-gray-200 pt-4">
            <div className="grid grid-cols-3 gap-8 text-sm">
              <div>
                <div className="font-semibold text-gray-700 mb-2">Start Date & Time of Survey</div>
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
                <div className="font-semibold text-gray-700 mb-2">End Date & Time of Survey</div>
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
                <div className="font-semibold text-gray-700 mb-2">Address</div>
                <div className="text-gray-600 text-sm leading-relaxed">
                  ITC Limited PPB Packaging & Printing Business, Plot No. 1, Sector 11, Sidcul, Haridwar - 249403, Uttrakhand, India
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JIRComponent;