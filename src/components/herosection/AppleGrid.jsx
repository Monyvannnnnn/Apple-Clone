import card from "../../assets/image/homepage/promo_apple_gift_card__etkqjveoh4uq_small_2x.jpg";
import ipadair from "../../assets/image/homepage/promo_ipad_air_avail__6i02t7nujr62_small_2x.jpg";
import iwatch from "../../assets/image/homepage/promo_apple_watch_series_11__b63hxviqvonm_small_2x.jpg";
import ipad from "../../assets/image/homepage/promo_ipad__fioegapg12qi_small_2x.jpg";
import promo from "../../assets/image/homepage/promo_apple_card__5cm7draujpey_small_2x.jpg";
import trade from "../../assets/image/homepage/download3.jpg";
import ipadlogo from "../../assets/image/homepage/promo_logo_ipadair__frwnnsqveeye_medium_2x.png";
import watch from "../../assets/image/homepage/promo_logo_apple_watch_series_11__d9br21pxygya_small_2x.png";
import trandin from "../../assets/image/homepage/promo_logo_iphone_tradein__7y3gtai5az66_small_2x.png";
import applecard from "../../assets/image/homepage/download.png";
export default function AppleGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 w-full">
      {/* Apple Gift Card */}
      <div className="relative h-145 overflow-hidden">
        <img
          src={card}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold">Apple Gift Card</h2>

          <p className="mt-2 text-lg">
            Let them spend the holiday however they like
          </p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* iPad Air (with text overlay) */}
      <div className="relative h-145 overflow-hidden">
        <img
          src={ipadair}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold">
            <img src={ipadlogo} alt="" />
          </h2>

          <p className="mt-2 text-lg">Now supercharged by the M3 chip.</p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* Apple Watch */}
      <div className="relative h-140 overflow-hidden">
        <img
          src={iwatch}
          className="absolute inset-0 w-full h-full object-cover "
        />
        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold ">
            <img src={watch} alt="" className="h-12" />
          </h2>

          <p className="mt-2 text-lg">The ulitimate to watch your health.</p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* iPad */}
      <div className="relative h-145 overflow-hidden">
        <img
          src={ipad}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold">iPad</h2>

          <p className="mt-2 md:text-lg">
            Now with speed of the A16 chip and double the starting storage.
          </p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* Trade In */}
      <div className="relative h-145 overflow-hidden">
        <img
          src={trade}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold">
            <img src={trandin} alt="" />
          </h2>

          <span className=" text-md">Get uo to $180-$670</span>
          <span className="text-md">in credit when you trade in </span>
          <span className=" text-md">iPhone 13 or higher</span>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>

      {/* Apple Card */}
      <div className="relative h-145 overflow-hidden">
        <img
          src={promo}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col items-center text-center pt-14 text-black">
          <h2 className="text-4xl font-semibold">
            <img src={applecard} alt="" />
          </h2>

          <p className=" text-lg">Get up to 3% Daily Cash back</p>
          <p className=" text-lg">with every purchase</p>

          <div className="flex gap-4 mt-4">
            <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white text-sm font-medium">
              Learn more
            </button>

            <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3] text-sm font-medium">
              Buy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
