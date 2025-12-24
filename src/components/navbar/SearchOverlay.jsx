import React, { useRef, useEffect } from "react";
import { IoSearch } from "react-icons/io5";
const SearchOverlay = ({ isOpen, onClose }) => {
  const overlayRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (overlayRef.current && event.target === overlayRef.current) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={overlayRef}
      className={`fixed left-0 top-11 w-full bg-[#f5f5f7] z-40 overflow-hidden
        transition-[opacity,transform,height] duration-300 ease-in-out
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
          <form action="" className="flex">
            {" "}
            <IoSearch className="text-[27px] text-gray-600 items-center mt-1.5 mr-4" />
            <input
              type="text"
              placeholder="Search apple.com"
              className="w-full text-3xl bg-transparent  focus:outline-none pb-2 text-start"
              autoFocus
            />
          </form>
          {/* Quick Links section can go here */}
          <div className="mt-8 text-center text-gray-600">
            {/* Example Quick Links */}
            <p className="mb-2">
              <a href="#" className="flex   hover:text-black">
                <span className="mr-2">Quick Links</span>
              </a>
            </p>
            <p className=" hover:bg-gray-200 rounded-md p-1 transition-all duration-300">
              <a href="#" className="flex  hover:text-black">
                {" "}
                <span>&rarr;</span>
                <span className="ml-2 text-[#171718] font-semibold ">
                  Shop Gifts
                </span>
              </a>
            </p>
            <p className="hover:bg-gray-200 rounded-md p-1 transition-all duration-300">
              <a
                href="#"
                className="flex  hover:text-black text-[#171718] font-semibold"
              >
                {" "}
                <span>&rarr;</span>
                <span className="ml-2">Find a Store</span>
              </a>
            </p>
            <p className="hover:bg-gray-200 rounded-md p-1 transition-all duration-300">
              <a
                href="#"
                className="flex  hover:text-black text-[#171718] font-semibold"
              >
                {" "}
                <span>&rarr;</span>
                <span className="ml-2">Apple Gift Card</span>
              </a>
            </p>
            <p className="hover:bg-gray-200 rounded-md p-1 transition-all duration-300">
              <a
                href="#"
                className="flex  hover:text-black text-[#171718] font-semibold"
              >
                {" "}
                <span>&rarr;</span>
                <span className="ml-2">Apple Vision Pro</span>
              </a>
            </p>
            <p className="hover:bg-gray-200 rounded-md p-1 transition-all duration-300">
              <a
                href="#"
                className="flex  hover:text-black text-[#171718] font-semibold"
              >
                {" "}
                <span>&rarr;</span>
                <span className="ml-2">Apple Trade In</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
