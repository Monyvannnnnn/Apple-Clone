import React from "react";

const Footer = () => {
  const footerLinks = {
    "Product Support": [
      "iPhone", "Mac", "iPad", "Watch", "Apple Vision Pro", "AirPods", "TV", "Support Site Map"
    ],
    "Service and Repair": [
      "Apple Repair Options", "Service and Repair Information", "AppleCare Products", 
      "Hardware Warranties", "Software License Agreements", "Complimentary Support"
    ],
    "Resources": [
      "My Support", "Product Documentation", "Apple Support Videos", "Accessibility"
    ],
    "Connect": [
      "Contact Us", "Support app", "Apple Communities", "@AppleSupport"
    ]
  };

  return (
    <footer className=" pt-8 pb-10 px-4 font-sans border-t bg-[#f5f5f7]  border-gray-200 ">
      <div className="max-w-7xl mx-auto ">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center text-xs text-[#6e6e73] mb-6 space-x-2">
          <img src="/apple-icon-4.png" alt="Apple Icon" className="h-4 w-4" />
          <span className="text-[10px] text-gray-400">&gt;</span>
          <span className="hover:underline cursor-pointer">Support</span>
        </nav>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[12px] font-semibold text-[#1d1d1f] mb-3">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[12px] text-[#424245] hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Section */}
        <div className="pt-5 border-t border-gray-300">
          <div className="flex flex-col md:flex-row justify-center items-center text-[11px] text-[#6e6e73]">
            <div className="flex flex-col md:flex-row md:items-center justify-center">
              <span className="mb-2 md:mb-0">
                Copyright © 2025 Apple Inc. All rights reserved.
              </span>
              <div className="flex flex-wrap items-center md:ml-6 md:pl-6 md:border-l md:border-gray-400">
                <a href="#" className="hover:underline pr-2">Privacy Policy</a>
                <a href="#" className="hover:underline px-2 border-l border-gray-400">Terms of Use</a>
                <a href="#" className="hover:underline px-2 border-l border-gray-400">Sales and Refunds</a>
                <a href="#" className="hover:underline px-2 border-l border-gray-400">Legal</a>
                <a href="#" className="hover:underline pl-2 border-l border-gray-400">Site Map</a>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0">
              <a href="#" className="hover:underline">United States</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;