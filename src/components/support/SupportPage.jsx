import React from "react";
import massage from "../../assets/support/icon_apple-account-password.svg";
import apple from "../../assets/support/icon_applecare-and-warranty.svg";
import card from "../../assets/support/icon_purchase-history-card.svg";
import CardSection from "./CardSection";
const SupportPage = () => {
  const tools = [
    {
      title: "Reset Apple Account password",
      icon: massage, // Replace with actual blue icon
    },
    {
      title: "Check warranty or AppleCare plan",
      icon: apple,
    },
    {
      title: "Change a subscription",
      icon: card, // Replace with yellow card icon
    },
  ];

  return (
    <div className="py-16 px-4 font-sans">
      {/* 1. Support Tools Section */}
      <div className="max-w-6xl mx-auto mb-24">
        <h2 className="text-4xl font-semibold text-center text-[#1d1d1f] mb-12">
          Support Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-lg transition-shadow flex flex-col items-center text-center cursor-pointer border border-gray-100"
            >
              <div className="mb-6 h-12 w-12 flex items-center justify-center">
                <img
                  src={tool.icon}
                  alt={tool.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="text-[#0066cc] text-lg font-normal leading-tight hover:underline">
                {tool.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-4xl font-semibold text-[#1d1d1f]">
          Search for More Topics
        </h2>     <input
        type="text"
        placeholder="Search Support"
        className="w-[50%] h-12 pl-14 pr-6 rounded-2xl border border-gray-300 bg-white text-md focus:outline-none focus:ring-4 mt-4 focus:ring-blue-100 transition-all placeholder-gray-400"
      />
      </div>{" "}
 
    
    </div>
  );
};

export default SupportPage;
