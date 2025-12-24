import React from "react";
import { useState } from "react";
// import icon from "/apple-icon-4.png";
// import shop from "../../../public/bag-briefcase-shop-svgrepo-com.svg";
import { TbMenu } from "react-icons/tb";
import { RxLockClosed } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FaApple } from "react-icons/fa";

import { IoSearch } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f5f8] backdrop-blur ">
        <div className="flex items-center justify-center gap-10  h-11 px-4 md:max-w-300 md:mx-auto "  >
          {/* Apple Logo */}
          <span className="text-xl font-semibold ">
            <FaApple className="text-[#2d2d2e] hover:text-black mb-1" />
          </span>
          <ul className="flex gap-8 text-[12px] text-[#2d2d2e] ">
            {[
              "Store",
              "Mac",
              "iPad",
              "iPhone",
              "Watch",
              "Vison",
              "Airpods",
              "Tv & Home",
              "Entertainment",
              "Accessories",
              "Support",
            ].map((item) => (
              <li key={item} className="cursor-pointer hover:text-black">
                {item}
              </li>
            ))}
          </ul>

          <div className=" flex items-center justify-between space-x-8 transition-all duration-300 cursor-pointer">
            <IoSearch size={18} className="text-[#808081] hover:text-black " />
            <RxLockClosed
              size={18}
              className="text-[#808081] hover:text-black mb-0.5"
            />
            <button onClick={() => setOpen(true)} className="lg:hidden  ">
              {" "}
              <TbMenu size={23} className="text-[#808081] " />
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen Menu */}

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
