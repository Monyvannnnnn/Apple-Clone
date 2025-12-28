import React from "react";

// Add to your existing imports
// import giftCardIcon from "../../assets/support/gift-card-icon.svg";

const AdditionalInfo = () => {
  const servicePrograms = [
    "Mac mini Service Program for No Power Issue",
    "iPhone 14 Plus Service Program for Rear Camera Issue",
    "15-inch MacBook Pro Battery Recall Program",
  ];

  return (
    <div className=" w-full bg-white font-sans ">
      <div className="pt-10 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4 ">
            Apple Service Programs
          </h2>
          <ul className="space-y-2">
            {servicePrograms.map((program, index) => (
              <li key={index}>
                <a
                  href="#"
                  className="text-[#0066cc] text-[17px] hover:underline"
                >
                  {program}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-4 text-[#0066cc] font-medium hover:underline flex items-center text-[17px]"
          >
            See all programs
            <svg
              className="ml-1 w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInfo;
