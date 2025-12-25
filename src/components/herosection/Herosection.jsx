import React from "react";
import gif from "../../assets/image/homepage/largetall.mp4";
export default function Herosection() {
  return (
    <div className=" w-full h-150 overflow-hidden ">
      <video
        src={gif}
        autoPlay
        muted
        playsInline
        className="absolute top-0  left-0 h-160  object-cover "
      ></video>
      <div className="relative z-10 flex flex-col items-center justify-center mt-20 text-black">
        <h1 className="text-5xl md:text-5xl font-semibold">
          Wrapping up this special season.
        </h1>
        <p className="text-2xl mt-4">
          There's still time to make their holidayone of a kind
        </p>
        <button className="bg-[#0071e3] p-2 rounded-full text-white mt-2 px-4">
          Shop gift
        </button>
      </div>
    </div>
  );
}
