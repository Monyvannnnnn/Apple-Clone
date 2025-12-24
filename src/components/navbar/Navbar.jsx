import React, { useState } from "react";
import { TbMenu } from "react-icons/tb";
import { RxLockClosed } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { FaApple } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import MegaMenu from "./MegaMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f5f8] backdrop-blur">
        <div className="flex items-center justify-center gap-10 h-11 px-4 max-w-7xl mx-auto">
          {/* Apple Logo */}
          <FaApple className="text-lg text-[#2d2d2e] hover:text-black cursor-pointer" />

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-8 text-[12px] text-[#2d2d2e]">
            {/* Store with Mega Menu */}
            <li className="relative group cursor-pointer hover:text-black">
              Store
              <div className="absolute left-1/2 top-full hidden -translate-x-1/2 group-hover:block">
                <MegaMenu />
              </div>
            </li>

            {[
              "Mac",
              "iPad",
              "iPhone",
              "Watch",
              "Vision",
              "AirPods",
              "TV & Home",
              "Entertainment",
              "Accessories",
              "Support",
            ].map((item) => (
              <li key={item} className="cursor-pointer hover:text-black">
                {item}
              </li>
            ))}
          </ul>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <IoSearch size={18} className="text-[#808081] hover:text-black cursor-pointer" />
            <RxLockClosed size={18} className="text-[#808081] hover:text-black cursor-pointer" />

            {/* Mobile Menu Button */}
            <button onClick={() => setOpen(true)} className="lg:hidden">
              <TbMenu size={23} className="text-[#808081]" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 bg-white z-50 transition-transform duration-300
        ${open ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <IoMdClose size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="px-6 space-y-6 text-[18px] font-medium">
          {[
            "Store",
            "Mac",
            "iPad",
            "iPhone",
            "Watch",
            "AirPods",
            "Support",
          ].map((item) => (
            <div key={item} className="border-b pb-3">
              {item}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
