import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"; // Import autoplay styles
import Pagination from "./Pagination"; // Import the new Pagination component
import { Autoplay } from "swiper/modules"; // Import Autoplay module

// Import local images for sub-cards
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
    main: {
      title: "PLUR1BUS",
      subtitle: "Drama • Happiness is a state of mind.",
      img: localImages[7],
      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[8],
    rightPeekImg: localImages[9],
  },
  {
    main: {
      title: "GALAXIA",
      subtitle: "Sci-Fi • Explore the unknown.",
      img: localImages[10],

      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[11],
    rightPeekImg: localImages[12],
  },
  {
    main: {
      title: "THE WILD",
      subtitle: "Documentary • Nature's grandeur.",
      img: localImages[13],

      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[14],
    rightPeekImg: localImages[0],
  },
  {
    main: {
      title: "OCEAN DEEP",
      subtitle: "Adventure • Uncharted depths.",
      img: localImages[1],

      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[2],
    rightPeekImg: localImages[3],
  },
  {
    main: {
      title: "URBAN RHYTHM",
      subtitle: "Drama • City life chronicles.",
      img: localImages[4],

      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[5],
    rightPeekImg: localImages[6],
  },
  {
    main: {
      title: "COSMIC JOURNEY",
      subtitle: "Sci-Fi • Beyond the stars.",
      img: localImages[7],

      appleLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    leftPeekImg: localImages[8],
    rightPeekImg: localImages[9],
  },
];

const heroSlides = [...heroSlidesData, ...heroSlidesData, ...heroSlidesData];

const SubSlide = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const totalDots = heroSlidesData.length; // Keep totalDots based on unique slides

  useEffect(() => {
    if (swiperInstance) {
      if (isPlaying) {
        swiperInstance.autoplay.start();
      } else {
        swiperInstance.autoplay.stop();
      }
    }
  }, [isPlaying, swiperInstance]);

  const subCards = [
    { id: 1, title: "New Music Daily", category: "Music", img: localImages[0] },
    {
      id: 3,
      title: "Meditation with JoAnna",
      category: "Fitness+",
      img: localImages[2],
    },
    {
      id: 2,
      title: "NBA 2K25 Arcade Edition",
      category: "Arcade",
      img: localImages[1],
    },

    {
      id: 4,
      title: "Sabrina Carpenter Interview",
      category: "Music",
      img: localImages[3],
    },
    {
      id: 5,
      title: "Hello Kitty Island Adventure",
      category: "Arcade",
      img: localImages[4],
    },
    {
      id: 6,
      title: "City Exploration",
      category: "Adventure",
      img: localImages[5],
    },
    { id: 7, title: "Mountain Peaks", category: "Nature", img: localImages[6] },
  ];

  return (
    <div className=" text-white font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative flex flex-col items-center justify-center ">
        <Swiper
          onSwiper={setSwiperInstance}
          slidesPerView={"auto"}
          centeredSlides={true}
          spaceBetween={10}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          speed={1000}
          modules={[Autoplay]}
          className="mySwiper w-full h-50"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide
              key={index}
              className="w-[90%]! md:w-[50%]! lg:w-[20%]! h-[40%] shadow-2xl overflow-hidden flex items-center justify-center "
            >
              {({ isActive }) => (
                <div
                  className={`w-full h-full ${
                    slide.main.bgColor
                  } relative flex items-center text-black transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-30, "
                  }`}
                >
                  <div className="absolute left-2 bottom-2 z-10 max-w-sm">
                    <div className="flex items-center gap-3">
                      <button className="bg-white/80 backdrop-blur-md px-6 py-2 rounded-full font-bold text-[12px] shadow-sm hover:bg-white transition justify-between">
                        Stream now
                      </button>
                      <p className="text-[10px] text-white opacity-80">
                        {slide.main.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 w-full h-full">
                    <img
                      src={slide.main.img}
                      alt="Subject"
                      className="w-full h-full object-cover  mix-blend-multiply"
                    />
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <Pagination
          activeIndex={activeIndex}
          totalDots={totalDots}
          setIsPlaying={setIsPlaying}
          isPlaying={isPlaying}
          onDotClick={(index) => {
            if (swiperInstance) {
              swiperInstance.slideToLoop(index);
              setActiveIndex(index);
            }
          }}
        />
      </div>

      {/* --- SUB CARDS SECTION --- */}
    </div>
  );
};

export default SubSlide;
