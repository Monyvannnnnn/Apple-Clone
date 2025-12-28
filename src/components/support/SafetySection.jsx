import React from "react";

// Add these to your icon/image imports at the top
// import giftCardIcon from "../../assets/support/gift-card-icon.svg";

const SafetySection = () => {
  return (
    <div className="w-full bg-[#f5f5f7] py-12 px-4 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Full-Width Card: Designing for Longevity */}
        <div className="bg-white rounded-4xl p-10 md:p-16 text-center shadow-sm">
          <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-6">
            Designing for longevity
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className="text-[#1d1d1f] text-lg leading-relaxed">
              At Apple, we are always working to create the best experience for our customers, 
              which is why we design products that last. Designing for longevity is a 
              company-wide effort, informing our earliest decisions long before the first 
              prototype is built and guided by historical customer-use data and predictions 
              on future usage. It requires striking a balance between durability and 
              repairability while not compromising on safety, security, and privacy.
            </p>
            <p className="text-[#1d1d1f] text-lg">
              Learn more about Apple's approach to designing for longevity, which includes 
              access to safe and reliable repairs.{" "}
              <a href="#" className="text-[#0066cc] hover:underline">View (PDF)</a>
            </p>
          </div>
        </div>

        {/* Bottom Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Card: Counterfeit Parts (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-white rounded-4xl p-10 md:p-12 shadow-sm">
            <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-6">
              Beware of counterfeit parts
            </h3>
            <div className="text-[#1d1d1f] text-base leading-relaxed space-y-6">
              <p>
                Some counterfeit and third party power adapters and batteries may not be 
                designed properly and could result in safety issues. To ensure you receive 
                a genuine Apple battery during a battery replacement, we recommend visiting 
                an <a href="#" className="text-[#0066cc] hover:underline">Apple Store</a> or 
                {" "}<a href="#" className="text-[#0066cc] hover:underline">Apple Authorized Service Provider</a>. 
                If you need a replacement adapter to charge your Apple device, we recommend 
                getting an Apple power adapter.
              </p>
              <p>
                Also non-genuine replacement displays may have compromised visual quality 
                and may fail to work correctly. Apple-certified screen repairs are performed 
                by trusted experts who use genuine Apple parts.
              </p>
            </div>
          </div>

          {/* Right Card: Gift Card Scams (Spans 1 column) */}
          <div className="bg-white rounded-4xl p-10 md:p-12 shadow-sm flex flex-col justify-between">
            <div>
              {/* Gift Card Icon Placeholder */}
              <div className="mb-8">
                <svg width="48" height="32" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0.5" y="0.5" width="47" height="31" rx="3.5" stroke="#1d1d1f"/>
                  <path d="M24 8V24M16 16H32" stroke="#1d1d1f" strokeWidth="1"/>
                  <circle cx="24" cy="16" r="4" stroke="#1d1d1f"/>
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-[#1d1d1f] mb-4">
                Be aware of gift card scams
              </h3>
              <p className="text-[#1d1d1f] text-base leading-relaxed mb-6">
                Be aware of scams involving Apple Gift Cards, App Store & iTunes Gift Cards, 
                and Apple Store Gift Cards.
              </p>
            </div>
            <a href="#" className="text-[#0066cc] font-medium hover:underline flex items-center">
              Learn more 
              <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SafetySection;