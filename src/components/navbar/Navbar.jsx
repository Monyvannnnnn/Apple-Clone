import React from "react";
import { useState } from "react";
import icon from "/apple-icon-4.png";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import { TbMenu } from "react-icons/tb";
import { RxLockClosed } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { IoSearch } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#f5f5f8] backdrop-blur ">
        <div className="flex items-center justify-between h-12 px-4">
          {/* Apple Logo */}
          <span className="text-xl font-semibold">
            <img src={icon} alt="" className="w-8 h-8" />
          </span>
          {/* Hamburger */}{" "}
          <div className=" flex items-center justify-between space-x-6">
            <IoSearch size={20} className="text-[#808081] hover:text-black " />
            <LiaShoppingBagSolid
              size={22}
              className="text-[#49494b] hover:text-black mb-0.5"
            />{" "}
            <button onClick={() => setOpen(true)} className="lg:hidden  ">
              {" "}
              <TbMenu size={23} className="text-[#808081] " />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Menu */}
      <HiOutlineShoppingBag />
      <div
        className={`fixed inset-0 bg-white z-50 transition-transform duration-300
        ${open ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Close */}
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <IoMdClose />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="px-6 space-y-6 text-[18px] font-medium">
          <div className="border-b pb-3">Store</div>
          <div className="border-b pb-3">Mac</div>
          <div className="border-b pb-3">iPad</div>
          <div className="border-b pb-3">iPhone</div>
          <div className="border-b pb-3">Watch</div>
          <div className="border-b pb-3">AirPods</div>
          <div className="border-b pb-3">Support</div>
        </nav>
      </div>
    </>
  );
}
