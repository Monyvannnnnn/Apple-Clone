import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay"; // Import autoplay styles
import Pagination from "./Pagination"; // Import the new Pagination component
import { Autoplay } from "swiper/modules"; // Import Autoplay module
import image1 from '../../assets/thirdslide/accessibility_no_frame_missed_startframe__c4thkl20luuu_medium_2x.jpg';
import image2 from '../../assets/thirdslide/apple_at_work_underdogs_startframe__ev39ytszloya_medium_2x.jpg';
import image3 from '../../assets/thirdslide/films_design_for_every_student_startframe__rokker562oa6_xlarge_2x.jpg';
import image4 from '../../assets/thirdslide/holiday_startframe__odo6zbq4yb6q_medium_2x.jpg';
import image5 from '../../assets/thirdslide/jackson_wang_startframe__bybji4gnsinm_xlarge_2x.jpg';

const localImages = [image1, image2, image3, image4, image5];

const heroSlidesData = [
  {
    title: "Accessibility",
    subtitle: "The Greatest.",
    bgColor: "bg-black",
  },
  {
    title: "Apple at Work",
    subtitle: "The Underdogs.",
    bgColor: "bg-black",
  },
  {
    title: "Education",
    subtitle: "Design for every student.",
    bgColor: "bg-black",
  },
  {
    title: "Holiday",
    subtitle: "Share the Joy.",
    bgColor: "bg-black",
  },
  {
    title: "Jackson Wang",
    subtitle: "A magical journey.",
    bgColor: "bg-black",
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
}));

const VideoSlide = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const totalDots = heroSlidesData.length;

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
    <div className=" text-white  font-sans bg-black ">
      <h1 className=" text-center text-6xl mb-4 font-semibold sm:text-3xl md:4xl p-4">
     More From Apple.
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
              className="w-[90%]! md:w-[50%]! lg:w-[40%]! h-full shadow-2xl overflow-hidden flex items-center justify-center "
            >
              {({ isActive }) => (
                <div
                  className={`w-full h-full ${
                    slide.main.bgColor
                  } relative flex items-center text-white transition-all duration-500 ${
                    isActive ? " opacity-100" : "opacity-70"
                  }`}
                >
                  <div className="absolute left-12 bottom-8 z-10 max-w-sm">
                    <h2 className="text-3xl font-semibold mb-2">{slide.main.title}</h2>
                    <div className="flex items-center gap-3">
                      <button className="px-6 py-2 rounded-full font-bold text-sm shadow-sm bg-white hover:bg-gray-200 transition text-black">
                        Learn More
                      </button>
                      <p className="text-sm font-semibold opacity-80 text-white">
                        {slide.main.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 w-full h-full">
                    <img
                      src={slide.main.img}
                      alt={slide.main.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
         <Pagination 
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
              />
    </div>
  );
};

export default VideoSlide;
