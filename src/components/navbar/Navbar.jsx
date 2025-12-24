import React, { useState, useRef, useEffect } from "react";
import { TbMenu } from "react-icons/tb";
import { RxLockClosed } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { FaApple } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

import { navLinks } from "./data";
import MegaMenu from "./MegaMenu";
import SearchOverlay from "./SearchOverlay";
import BagDropdown from "./BagDropdown";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuHeight, setMenuHeight] = useState(0);
  const contentRef = useRef(null);
  const timerRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    if (activeMenu && contentRef.current) {
      setMenuHeight(contentRef.current.offsetHeight);
    } else {
      setMenuHeight(0);
    }
  }, [activeMenu]); // Re-measure when activeMenu changes

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        setIsBagOpen(false); // Close Bag dropdown on ESC
      }
    };

    if (isSearchOpen || isMobileMenuOpen || isBagOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen, isMobileMenuOpen, isBagOpen]);

  const handleMouseEnter = (menuData) => {
    if (isSearchOpen || isBagOpen) return; // Do nothing if search or bag is open
    clearTimeout(timerRef.current);
    setActiveMenu(menuData);
    setIsSearchOpen(false); // Close search if mega menu is opened
    setIsBagOpen(false); // Close bag if mega menu is opened
  };

  const handleMouseLeave = () => {
    if (isSearchOpen) return; // Do nothing if search is open
    timerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150); // 150ms delay as per requirements
  };

  const handleMegaMenuEnter = () => {
    clearTimeout(timerRef.current);
  };

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-[#f5f5f8] backdrop-blur">
        <div className="mx-auto flex h-11 items-center  justify-between md:gap-10 px-4 md:max-w-7xl max-w-xl">
          {/* Apple Logo */}
          <a href="#" className="text-black">
            <FaApple className="text-lg text-[#2d2d2e]  hover:text-black cursor-pointer" />
          </a>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex text-[12px] text-[#2d2d2e]">
            {navLinks.map((link) => (
              <li
                key={link.id}
                onMouseEnter={() =>
                  link.megaMenu && handleMouseEnter(link.megaMenu)
                }
                onMouseLeave={handleMouseLeave} // MouseLeave on li will also trigger nav's mouseleave
                className="px-4 py-2 rounded-sm hover:text-black cursor-pointer"
              >
                <a href={link.url} className="text-black">
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Icons */}
          <div className=""></div>

          {/* Mobile Menu Button */}
          <div className="space-x-4 flex">
            <IoSearch
              className="text-[18px] text-[#808081] hover:text-black cursor-pointer"
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                setActiveMenu(null); // Close mega menu if search is opened
                setIsBagOpen(false); // Close bag if search is opened
              }}
            />
            <RxLockClosed
              className="text-[18px] text-[#808081] hover:text-black cursor-pointer"
              onClick={() => {
                setIsBagOpen(!isBagOpen);
                setActiveMenu(null); // Close mega menu if bag is opened
                setIsSearchOpen(false); // Close search if bag is opened
              }}
            />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="  bg-gray-100 transition-transform duration-150 active:scale-95  lg:flex items-center flex"
            >
              {isMobileMenuOpen ? (
                <IoMdClose className="text-xl" />
              ) : (
                <TbMenu className="text-xl, lg:hidden" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Blurred Overlay for Mega Menu */}
      {activeMenu && !isSearchOpen && !isBagOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-lg transition-opacity duration-200 lg:hidden shadow-lg"
          onClick={handleMouseLeave} // Close on clicking outside
        ></div>
      )}

      {/* Desktop Mega Menu Container */}
      <div
        className={`fixed left-0 top-11 w-full  bg-[#f5f5f8]  z-40 overflow-hidden hidden lg:block
          transition-[opacity,transform,height,backdrop-blur-lg] duration-300 ease-in-out
          ${
            activeMenu !== null
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
        style={{ height: activeMenu !== null ? menuHeight : 0 }}
        onMouseEnter={handleMegaMenuEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={contentRef} className="max-w-7xl lg:max-w-425 mx-auto">
          {activeMenu && <MegaMenu menuData={activeMenu} />}
        </div>
      </div>

      {/* Mobile Fullscreen Menu (simplified placeholder) */}
      <div
        className={`fixed inset-0 bg-white z-50 transition-transform duration-300 overflow-y-auto lg:hidden
        ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <IoMdClose size={24} />
          </button>
        </div>
        <nav className="px-6 space-y-6 text-[18px] font-medium">
          {navLinks.map((item) => (
            <div key={item.id} className="border-b pb-3">
              <a href={item.url} className="text-black">
                {item.title}
              </a>
            </div>
          ))}
        </nav>
      </div>

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Bag Dropdown */}
      <BagDropdown isOpen={isBagOpen} onClose={() => setIsBagOpen(false)} />
    </>
  );
}
