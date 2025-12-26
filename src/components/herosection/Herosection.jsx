import React, { useState, useEffect } from "react";
import largeVideo from "../../assets/image/homepage/largetall.mp4";
import smallVideo from "../../assets/image/homepage/small_2x.mp4";

export default function Herosection() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const currentVideo = windowWidth <= 768 ? smallVideo : largeVideo;

  return (
    <div className=" w-full h-150 overflow-hidden ">
      <video
        src={currentVideo}
        autoPlay
        muted
        playsInline
        className="absolute top-0  left-0 h-160  object-cover "
      ></video>
      <div className="relative z-10 flex flex-col items-center justify-center mt-15 text-black text-center p-4 ">
        <h1 className="  text-3xl md:block font-semibold text-center hidden">
          Wrapping up this special season.{" "}
          <p className="text-2xl">
            There's still time to make their holidayone of a kind
          </p>
        </h1>
        <h1 className="text-xl md:text-5xl  font-semibold text-center lg:hidden md:hidden">
          Wrapping up
          <p className="text-sm"> this special season. </p>
        </h1>

        <button className="bg-[#0071e3] p-2 rounded-full text-white mt-2 px-4">
          Shop gift
        </button>
      </div>
    </div>
  );
}
