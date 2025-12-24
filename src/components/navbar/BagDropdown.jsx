import React, { useRef, useEffect } from 'react';
import { BsBag } from "react-icons/bs"; // Example icon

const BagDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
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
      ref={dropdownRef}
      className={`fixed top-11 right-0 w-80 bg-white z-40 shadow-xl border-t border-gray-200
        transition-[opacity,transform] duration-300 ease-in-out transform
        ${isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
        }
      `}
      // Adjust left position to align with bag icon, or use right-0 as default
      // style={{ right: 'auto', left: 'calc(50% + 200px)' }} // Example for specific alignment
    >
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Your Bag is empty.</h2>
        <p className="text-sm text-gray-600 mb-4">
          Sign in to see if you have any{" "}
          <a href="#" className="text-[#0066CC] hover:underline">
            saved items
          </a>
        </p>

        <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-2">My Profile</h3>
        <ul>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <BsBag className="text-gray-500 mr-2" />
            <a href="#" className="text-gray-800 text-sm">Orders</a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <BsBag className="text-gray-500 mr-2" /> {/* Placeholder icon */}
            <a href="#" className="text-gray-800 text-sm">Your Saves</a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <BsBag className="text-gray-500 mr-2" /> {/* Placeholder icon */}
            <a href="#" className="text-gray-800 text-sm">Account</a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <BsBag className="text-gray-500 mr-2" /> {/* Placeholder icon */}
            <a href="#" className="text-[#0066CC] text-sm">Sign in</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BagDropdown;
