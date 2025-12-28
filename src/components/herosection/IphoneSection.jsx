import React, { useState, useEffect } from "react";
import iphoneLarge from "../../assets/image/homepage/download.jpg";
import iphoneSmall from "../../assets/image/homepage/hero_iphone_family__fuz5j2v5xx6y_small_2x.jpg";

export default function IphoneSection() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const currentIphoneImage = windowWidth <= 768 ? iphoneSmall : iphoneLarge;

  return (
    <section className="relative w-full h-175 overflow-hidden bg-[#f5f5f7] mt-14">
      {/* Image */}
      <img
        src={currentIphoneImage}
        alt="iPhone"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start pt-20 text-black text-center px-4">
        <h1 className="text-5xl font-semibold">iPhone</h1>

        <p className="text-2xl mt-4">
          Say hello to the latest generation of iPhone
        </p>

        <div className="flex gap-4 mt-4">
          <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white">
            Learn more
          </button>

          <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3]">
            Shop iPhone
          </button>
        </div>
      </div>
    </section>
  );
}
