import React from "react";
import apple from "../../assets/support/support-home-apple-logo-circle-blue.png";
import AppleSupportPage from "./AppleSupportPage";
import SupportPage from "./SupportPage";
import CardSection from "./CardSection";
import SafetySection from "./SafetySection";
import AdditionalInfo from "./AdditonalInfo";
import Footer from "../support/Footer";


export default function Support() {
  return (
    <div className="flex flex-col items-center justify-center mt-10 bg-white font-sans p-4">
      {/* Blue Circle Icon */}
      <div className=" flex  justify-center mb-5 ">
        <img src={apple} alt="Apple Logo" className="w-35 h-35" />
      </div>

      {/* Main Heading */}
      <h1 className="text-6xl md:text-7xl font-semibold text-[#1d1d1f] tracking-tight mb-5">
        Apple Support
      </h1>

      {/* Blue Link / Button */}
      <a
        href="#start"
        className="text-black  px-4 py-2 rounded-md text-xl font-medium  transition-colors"
      >
        Need help? Start here.
      </a>

    </div>
  );
}
