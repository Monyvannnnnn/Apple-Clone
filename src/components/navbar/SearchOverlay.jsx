import React, { useRef, useEffect } from 'react';

const SearchOverlay = ({ isOpen, onClose }) => {
  const overlayRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (overlayRef.current && !overlayRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={overlayRef}
      className={`fixed left-0 top-11 w-full bg-[#f5f5f7] z-40 overflow-hidden
        transition-[opacity,transform] duration-300 ease-in-out
        ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }
      `}
      style={{ height: isOpen ? 'calc(100vh - 44px)' : '0px' }} // Full height minus navbar height
    >
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search apple.com"
            className="w-full text-4xl bg-transparent border-b border-gray-400 focus:outline-none pb-2 text-center"
            autoFocus
          />
          {/* Quick Links section can go here */}
          <div className="mt-8 text-center text-gray-600">
            {/* Example Quick Links */}
            <p className="mb-2">
              <a href="#" className="flex items-center justify-center hover:text-black">
                <span className="mr-2">Quick Link 1</span>
                <span>&rarr;</span>
              </a>
            </p>
            <p className="mb-2">
              <a href="#" className="flex items-center justify-center hover:text-black">
                <span className="mr-2">Quick Link 2</span>
                <span>&rarr;</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
