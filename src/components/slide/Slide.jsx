import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay'; // Import autoplay styles
import Pagination from './Pagination'; // Import the new Pagination component
import { Autoplay } from 'swiper/modules'; // Import Autoplay module

const heroSlides = [
  {
    main: {
      title: "PLUR1BUS",
      subtitle: "Drama • Happiness is a state of mind.",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      bgColor: "bg-yellow-400",
      appleLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
    },
    leftPeekImg: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=600",
    rightPeekImg: "https://images.unsplash.com/photo-1513297844881-e7d383ce93d9?auto=format&fit=crop&q=80&w=600",
  },
  {
    main: {
      title: "GALAXIA",
      subtitle: "Sci-Fi • Explore the unknown.",
      img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800",
      bgColor: "bg-blue-600",
      appleLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
    },
    leftPeekImg: "https://images.unsplash.com/photo-1513297844881-e7d383ce93d9?auto=format&fit=crop&q=80&w=600",
    rightPeekImg: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=600",
  },
  {
    main: {
      title: "THE WILD",
      subtitle: "Documentary • Nature's grandeur.",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961dde?auto=format&fit=crop&q=80&w=800",
      bgColor: "bg-green-700",
      appleLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
    },
    leftPeekImg: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=600",
    rightPeekImg: "https://images.unsplash.com/photo-1513297844881-e7d383ce93d9?auto=format&fit=crop&q=80&w=600",
  }
];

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

  useEffect(() => {
    if (swiperInstance) {
      swiperInstance.slideTo(activeIndex);
    }
  }, [activeIndex, swiperInstance]);

  const subCards = [
    { id: 1, title: "New Music Daily", category: "Music", color: "bg-purple-900", img: "https://images.unsplash.com/photo-1514525253344-99a429996293?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "NBA 2K25 Arcade Edition", category: "Arcade", color: "bg-blue-600", img: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "Meditation with JoAnna", category: "Fitness+", color: "bg-orange-800", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400" },
    { id: 4, title: "Sabrina Carpenter Interview", category: "Music", color: "bg-zinc-800", img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=400" },
    { id: 5, title: "Hello Kitty Island Adventure", category: "Arcade", color: "bg-pink-400", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">
      
      {/* --- HERO SECTION --- */}
      <div className="relative flex flex-col items-center justify-center mb-6">
        <Swiper
          onSwiper={setSwiperInstance}
          slidesPerView={'auto'}
          centeredSlides={true}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          speed={1000}
          modules={[Autoplay]}
          className="mySwiper w-full h-112.5"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index} className="w-[70%]! md:w-[50%]! lg:w-[30%]! h-[90%] rounded-[3rem] shadow-2xl overflow-hidden flex items-center justify-center">
              {({ isActive }) => (
                <div className={`w-full h-full ${slide.main.bgColor} relative flex items-center text-black transition-all duration-500 ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-70'}`}>
                  <div className="absolute left-12 z-10 max-w-sm">
                    <img src={slide.main.appleLogo} className="w-6 mb-4 invert" alt="apple tv" />
                    <h1 className="text-7xl font-black tracking-tighter mb-4">{slide.main.title}</h1>
                    <div className="flex items-center gap-3">
                      <button className="bg-white/80 backdrop-blur-md px-6 py-2 rounded-full font-bold text-sm shadow-sm hover:bg-white transition">
                        Stream now
                      </button>
                      <p className="text-sm font-semibold opacity-80">{slide.main.subtitle}</p>
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 w-2/3 h-full">
                    <img 
                      src={slide.main.img}
                      alt="Subject" 
                      className="w-full h-full object-cover grayscale mix-blend-multiply"
                    />
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* --- BOTTOM SCROLLING ROW --- */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-10">
        {subCards.map((card) => (
          <div 
            key={card.id} 
            className={`min-w-[340px] h-[200px] ${card.color} rounded-3xl overflow-hidden relative group cursor-pointer shrink-0 shadow-lg`}
          >
            {/* Background Image with Overlay */}
            <img src={card.img} alt={card.title} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-500" />
            
            <div className="relative p-5 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-black/20 px-2 py-1 rounded-md">{card.category}</span>
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="w-4 invert" alt="logo" />
              </div>

              <div className="flex justify-between items-end">
                <h3 className="text-lg font-bold leading-tight max-w-[150px]">{card.title}</h3>
                <button className="bg-white/20 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-bold hover:bg-white/40 transition">
                  {card.category === 'Arcade' ? 'Play now' : 'Listen now'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Pagination */}
      <Pagination 
        activeIndex={activeIndex} 
        totalDots={totalDots} 
        setIsPlaying={setIsPlaying} 
        isPlaying={isPlaying}
        setActiveIndex={setActiveIndex} 
      />
    </div>
  );
};

export default Slide;