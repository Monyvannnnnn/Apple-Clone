import React from "react";
import iphone from "../../assets/support/image-grid-iphone-nav_2x.png"
import mac from "../../assets/support/image-grid-mac-nav_2x.png"
import ipad from "../../assets/support/image-grid-ipad-tn_2x.png"
import watch from "../../assets/support/image-grid-watch_2x.png"
import vision from "../../assets/support/image-grid-apple-vision-pro_2x.png"
import airpods from "../../assets/support/image-grid-airpods_2x.png"
import tv from "../../assets/support/image-grid-tv_2x.png"
const AppleSupportPage = () => {
  const devices = [
    {
      name: "iPhone",
      icon: iphone,
    },
    { name: "Mac", icon: mac },
    { name: "iPad", icon: ipad },
    { name: "Watch", icon: watch },
    { name: "Vision", icon: vision },
    { name: "AirPods", icon: airpods },
    { name: "TV", icon: tv },
  ];

  return (
    <div className="bg-white  font-sans">
      {/* 1. Hero Section */}

      {/* 2. Product Support Grid */}
      <div className="max-w-5xl mx-auto px-4 border-gray-100">
        <div className="grid grid-cols-4 md:grid-cols-7 gap-10 py-12">
          {devices.map((device) => (
            <div
              key={device.name}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className="h-16 w-16 md:h-20 md:w-20 flex items-end justify-center mb-3">
                <img
                  src={device.icon}
                  alt={device.name}
                  className="max-h-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-xs md:text-sm text-[#1d1d1f] font-normal group-hover:text-[#0066cc]">
                {device.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppleSupportPage;
