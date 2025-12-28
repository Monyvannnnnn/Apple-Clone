import React, { useRef, useEffect } from "react";
import { BsBag } from "react-icons/bs"; // Example icon
import { FaCube } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import { MdOutlineAccountTree } from "react-icons/md";
import { RiAccountCircleFill } from "react-icons/ri";
const BagDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && event.target === dropdownRef.current) {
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
      ref={dropdownRef}
      className={`fixed top-10 left-1/2 -translate-x-1/2 w-full h-40 bg-white  backdrop-blur-sm z-40 overflow-hidden
        transition-[opacity,transform,height] duration-300 ease-in-out transform
        ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }
      `}
      style={{ height: isOpen ? "calc(50vh - 44px)" : "0px" }}
    >
      <div className="p-4 lg:ml-85 mt-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 rounded-md transition-all duration-300">
          Your Bag is empty.
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          Sign in to see if you have any{" "}
          <a href="#" className="text-[#0066CC] hover:underline">
            saved items
          </a>
        </p>

        <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          My Profile
        </h3>
        <ul>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <FaCube className="text-gray-500 mr-2" />
            <a href="#" className=" rounded-md transition-all duration-300">
              Orders
            </a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <CiBookmark className="text-gray-500 mr-2" />{" "}
            {/* Placeholder icon */}
            <a href="#" className=" rounded-md transition-all duration-300">
              Your Saves
            </a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <MdOutlineAccountTree className="text-gray-500 mr-2" />{" "}
            {/* Placeholder icon */}
            <a href="#" className=" rounded-md transition-all duration-300">
              Account
            </a>
          </li>
          <li className="flex items-center py-2 hover:bg-gray-50 cursor-pointer">
            <RiAccountCircleFill className="text-gray-500 mr-2" />{" "}
            {/* Placeholder icon */}
            <a href="#" className="text-[#0066CC] text-sm">
              Sign in
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default BagDropdown;
