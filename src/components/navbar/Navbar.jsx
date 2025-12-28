import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbMenu } from "react-icons/tb";
import { BsBag } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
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
        setIsBagOpen(false);
        setActiveMenu(null); // Close mega menu on ESC
        setIsMobileMenuOpen(false); // Close mobile menu on ESC
      }
    };

    if (isSearchOpen || isMobileMenuOpen || isBagOpen) {
      window.addEventListener("keydown", handleKeyDown);
    } else {
      window.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen, isMobileMenuOpen, isBagOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        setActiveMenu(null); // Close mega menu on scroll
        setIsSearchOpen(false); // Close search on scroll
        setIsBagOpen(false); // Close bag on scroll
      }
    };

    if (isMobileMenuOpen) {
      window.addEventListener("scroll", handleScroll);
    } else {
      window.removeEventListener("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobileMenuOpen]);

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

  const handleResize = () => {
    if (window.innerWidth > 768) {
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false); // Also close search overlay on resize
    }
  };

  useEffect(() => {
    handleResize(); // Call on mount to set initial state correctly
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty dependency array means it runs once on mount and once on unmount


  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-lg ">
        {isMobileMenuOpen ? (
          <div className="mx-auto flex h-11 items-center justify-end px-4 max-w-7xl">
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setActiveMenu(null); // Close mega menu
                setIsSearchOpen(false); // Close search
                setIsBagOpen(false); // Close bag
              }}
              className="transition-transform duration-150 active:scale-95"
            >
              <IoMdClose className="text-xl" />
            </button>
          </div>
        ) : (
          <div className="mx-auto flex h-10 items-center  md:justify-center justify-between md:gap-10 px-4 md:max-w-300 max-w-xl">
            {/* Apple Logo */}
            <a href="#" className="text-black">
              <FaApple className="text-lg text-[#2d2d2e]  hover:text-black cursor-pointer md:mr-130 lg:hidden" />
              <FaApple className="text-lg text-[#2d2d2e]  hover:text-black cursor-pointer md:hidden hidden lg:block" />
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

            {/* Right Icons (Desktop) */}
            <div className="hidden lg:flex items-center space-x-2">
              <IoSearch
                className="text-[18px] text-[#808081] hover:text-black cursor-pointer"
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setActiveMenu(null); // Close mega menu if search is opened
                  setIsBagOpen(false); // Close bag if search is opened
                }}
              />
              <BsBag
                className="text-[18px] text-[#808081] hover:text-black cursor-pointer ml-4"
                onClick={() => {
                  setIsBagOpen(!isBagOpen);
                  setActiveMenu(null); // Close mega menu if bag is opened
                  setIsSearchOpen(false); // Close search if bag is opened
                }}
              />
            </div>
            {/* Right Icons (Mobile) and Mobile Menu Button */}
            <div className="lg:hidden space-x-4  flex">
              <IoSearch
                className="text-[18px] text-[#808081] hover:text-black cursor-pointer"
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setActiveMenu(null); // Close mega menu if search is opened
                  setIsBagOpen(false); // Close bag if search is opened
                }}
              />
              <BsBag
                className="text-[18px] text-[#808081] hover:text-black cursor-pointer"
                onClick={() => {
                  setIsBagOpen(!isBagOpen);
                  setActiveMenu(null); 
                  setIsSearchOpen(false); 
                }}
              />
              <button
                onClick={() => {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  setActiveMenu(null); // Close mega menu
                  setIsSearchOpen(false); // Close search
                  setIsBagOpen(false); // Close bag
                }}
                className="transition-transform duration-150 active:scale-95"
              >
                <TbMenu className="text-xl" />
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Blurred Overlay for Mega Menu, Mobile Menu, Search, and Bag (small screens) */}
      {(activeMenu || isMobileMenuOpen || isSearchOpen || isBagOpen) && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-lg transition-opacity duration-200 lg:hidden shadow-lg"
          onClick={() => {
            handleMouseLeave(); // For mega menu
            if (isMobileMenuOpen) setIsMobileMenuOpen(false); // For mobile menu
            if (isSearchOpen) setIsSearchOpen(false); // For search
            if (isBagOpen) setIsBagOpen(false); // For bag
          }}
        ></div>
      )}

      {/* Blurred Overlay for Desktop Mega Menu, Search, and Bag (large screens) */}
      {(activeMenu || isSearchOpen || isBagOpen) && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-lg transition-opacity duration-200 hidden lg:block"
          onClick={() => {
            handleMouseLeave(); // For mega menu
            if (isSearchOpen) setIsSearchOpen(false); // For search
            if (isBagOpen) setIsBagOpen(false); // For bag
          }}
        ></div>
      )}

      {/* Desktop Mega Menu Container */}
      <div
        className={`fixed left-0 top-10 w-full  bg-white z-40 overflow-hidden hidden lg:block
          transition-[opacity,transform,height,backdrop-blur-lg] duration-300 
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
        className={`fixed top-11 left-0 w-full bg-white z-50
        transition-[opacity,max-height] duration-200 ease-out overflow-hidden
        ${
          isMobileMenuOpen
            ? "opacity-100 max-h-screen pointer-events-auto"
            : "opacity-0 max-h-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-end p-4">{/* Close button removed */}</div>
        <nav className="px-6  text-[26px] mb-4 font-medium overflow-y-auto h-full font-sans">
          {navLinks.map((item) => (
            <div
              key={item.id}
              className="group py-4 flex items-center justify-between cursor-pointer"
            >
              <a
                href={item.url}
                className="text-black"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.title}
              </a>

              <IoIosArrowForward className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
