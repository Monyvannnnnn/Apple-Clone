import React from "react";

// ... your existing imports ...
import appleCareImage from "../../assets/support/tile-side-applecare.image.large_2x.png";
import repairImage from "../../assets/support/tile-feature-repair-and-service.image.large_2x.png";

// New imports for the "More to Explore" section (Update paths as needed)
import supportAppIcon from "../../assets/support/content-block-apple-support.png";
import youtubeThumb from "../../assets/support/tile-feature-round-youtube.png";
import todayAtApple from "../../assets/support/tile-feature-round-todayatapple.png";

const ChevronRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 inline ml-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 5l7 7-7 7"
    />
  </svg>
);

const CardSection = () => {
  // ... your existing products and supportTools arrays ...

  const exploreItems = [
    {
      title: "Apple Support App",
      description:
        "Get help for all of your Apple products in one place, or connect with an expert.",
      linkText: "Download",

      icon: supportAppIcon,
    },
    {
      title: "Apple Support on YouTube",
      description:
        "Watch videos to get the most out of the latest features, devices, and services.",
      linkText: "Visit Apple Support on YouTube",
      bgClass: "bg-gradient-to-b from-[#9bcfff] to-[#e6f4fe]", // Blue gradient
      icon: youtubeThumb,
    },
    {
      title: "Today at Apple",
      description:
        "Learn, create, and be inspired in hands-on sessions at your Apple Store.",
      linkText: "Sign up",
      image: todayAtApple,
    },
  ];

  return (
    <div className="w-full bg-[#f5f5f7] font-sans">
      <div className="max-w-6xl mx-auto py-16 px-4 space-y-12">
        {/* Your Existing Card 1 */}
        <div className="bg-white rounded-4xl grid md:grid-cols-2 items-center overflow-hidden w-full max-w-4xl mx-auto">
          <div className="p-12 text-center md:text-left">
            <h3 className="text-3xl font-bold mb-4">AppleCare+</h3>
            <p className="text-[#1d1d1f] text-lg mb-6">
              Protect your new device. With AppleCare+, you're covered with
              unlimited repairs for accidental damage protection, priority
              access to experts, and more.
            </p>
            <a
              href="#"
              className="text-lg text-blue-600 font-medium hover:underline"
            >
              Learn more <ChevronRight />
            </a>
          </div>
          <div className="h-full">
            <img
              src={appleCareImage}
              alt="AppleCare+"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Your Existing Card 2 */}
        <div className="bg-white rounded-4xl grid md:grid-cols-2 items-center overflow-hidden w-full max-w-4xl mx-auto">
          <div className="h-full order-last md:order-first">
            <img
              src={repairImage}
              alt="Repair"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-12 text-center md:text-left">
            <h3 className="text-3xl font-bold mb-4">Get a repair</h3>
            <p className="text-[#1d1d1f] text-lg mb-6">
              Choose from a range of hardware and software service and support
              options.
            </p>
            <a
              href="#"
              className="text-lg text-blue-600 font-medium hover:underline"
            >
              Learn more <ChevronRight />
            </a>
          </div>
        </div>

        <div className="pt-12">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            More to Explore
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {exploreItems.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center group"
              >
                {/* Image/Visual Area */}
                <div
                  className={`w-full aspect-16/10 rounded-3xl mb-8 overflow-hidden flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.01] ${
                    item.bgClass || "bg-gray-100"
                  }`}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.icon}
                      alt="App Icon"
                      className=" opacity-90"
                    />
                  )}
                </div>

                {/* Content Area */}
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-[#6e6e73] text-[17px] mb-4 max-w-75 leading-relaxed">
                  {item.description}
                </p>
                <a
                  href="#"
                  className="text-[#0066cc] font-medium hover:underline flex items-center text-[17px]"
                >
                  {item.linkText} <ChevronRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSection;
