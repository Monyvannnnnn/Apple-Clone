import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"; // Import autoplay styles
import Pagination from "./Pagination"; // Import the new Pagination component
import { Autoplay } from "swiper/modules"; // Import Autoplay module
import image1 from "../../assets/slide/1960x1044sr (1).jpg";
import image2 from "../../assets/slide/1960x1044sr.jpg";
import image3 from "../../assets/slide/834x468.jpg";
import image4 from "../../assets/slide/download (1).jpg";
import image5 from "../../assets/slide/download (10).jpg";
import image6 from "../../assets/slide/download (2).jpg";
import image7 from "../../assets/slide/download (3).jpg";
import image8 from "../../assets/slide/download (4).jpg";
import image9 from "../../assets/slide/download (5).jpg";
import image10 from "../../assets/slide/download (6).jpg";
import image11 from "../../assets/slide/download (7).jpg";
import image12 from "../../assets/slide/download (8).jpg";
import image13 from "../../assets/slide/download (9).jpg";
import image14 from "../../assets/slide/download.jpg";
import image15 from "../../assets/slide/download1.jpg";

const localImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
];

const heroSlidesData = [
  {
    title: "PLUR1BUS",
    subtitle: "Drama • Happiness is a state of mind.",
    bgColor: "bg-yellow-400",
  },
  {
    title: "GALAXIA",
    subtitle: "Sci-Fi • Explore the unknown.",
    bgColor: "bg-blue-600",
  },
  {
    title: "THE WILD",
    subtitle: "Documentary • Nature's grandeur.",
    bgColor: "bg-green-700",
  },
  {
    title: "OCEAN DEEP",
    subtitle: "Adventure • Uncharted depths.",
    bgColor: "bg-blue-900",
  },
  {
    title: "URBAN RHYTHM",
    subtitle: "Drama • City life chronicles.",
    bgColor: "bg-gray-700",
  },
  {
    title: "COSMIC JOURNEY",
    subtitle: "Sci-Fi • Beyond the stars.",
    bgColor: "bg-indigo-900",
  },
];

const extendedHeroSlidesData = [
  ...heroSlidesData,
  ...heroSlidesData,
  ...heroSlidesData,
];

const heroSlides = extendedHeroSlidesData.map((slide, index) => ({
  main: {
    ...slide,
    img: localImages[index % localImages.length],
    appleLogo:
      "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  },
  leftPeekImg: localImages[(index + 1) % localImages.length],
  rightPeekImg: localImages[(index + 2) % localImages.length],
}));

const Slide = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const totalDots = heroSlides.length;

  useEffect(() => {
    if (swiperInstance) {
      if (isPlaying) {
        swiperInstance.autoplay.start();
      } else {
        swiperInstance.autoplay.stop();
      }
    }
  }, [isPlaying, swiperInstance]);

  return (
    <div className=" text-white  font-sans">
      <h1 className="text-black text-center text-5xl mb-4 font-semibold sm:text-3xl md:4xl">
        Endless entertainment.
      </h1>
      {/* --- HERO SECTION --- */}
      <div className="relative flex flex-col items-center justify-center mb-3">
        <Swiper
          onSwiper={setSwiperInstance}
          slidesPerView={"auto"}
          centeredSlides={true}
          spaceBetween={10}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          speed={1000}
          modules={[Autoplay]}
          className="mySwiper w-full h-112.5"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide
              key={index}
              className="w-[90%]! md:w-[50%]! lg:w-[40%]! h-full shadow-2xl overflow-hidden flex items-center justify-center"
            >
              {({ isActive }) => (
                <div
                  className={`w-full h-full ${
                    slide.main.bgColor
                  } relative flex items-center text-black transition-all duration-500 ${
                    isActive ? " opacity-100" : "opacity-90"
                  }`}
                >
                  <div className="absolute left-12 bottom-8 z-10 max-w-sm">
                    <div className="flex items-center gap-3">
                      <button className="px-6 py-2 rounded-full font-bold text-sm shadow-sm bg-white hover:bg-white transition">
                        Stream now
                      </button>
                      <p className="text-sm font-semibold opacity-80 text-white">
                        {slide.main.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 h-full">
                    <img
                      src={slide.main.img}
                      alt="Subject"
                      className="w-full h-full object-cover "
                    />
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination */}
        {/* <Pagination 
                activeIndex={activeIndex} 
                totalDots={totalDots} 
                setIsPlaying={setIsPlaying} 
                isPlaying={isPlaying}
                onDotClick={(index) => {
                  if (swiperInstance) {
                    swiperInstance.slideToLoop(index); // Use slideToLoop for looped swiper
                    setActiveIndex(index);
                  }
                }}
              /> */}
      </div>
    </div>
  );
};

export default Slide;
