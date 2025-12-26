import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const Pagination = ({ activeIndex, totalDots, setIsPlaying, isPlaying, onDotClick }) => {
  return (
    <div className="flex items-center justify-between w-full px-2 bg-transparent">
      
      {/* LEFT: Pagination Dots */}
      <div className="flex items-center gap-2.5">
        {[...Array(totalDots)].map((_, i) => (
          <div
            key={i}
            onClick={() => onDotClick(i)}
            className={`cursor-pointer transition-all duration-300 rounded-full ${
              i === activeIndex 
                ? 'w-6 h-1.5 bg-gray-400' // Active Pill
                : 'w-1.5 h-1.5 bg-gray-600 hover:bg-gray-500' // Inactive Dot
            }`}
          />
        ))}
      </div>

      {/* RIGHT: Pause/Play Button */}
      <button 
        onClick={() => setIsPlaying(!isPlaying)}
        className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all border border-white/5"
      >
        {isPlaying ? (
          <Pause size={14} className="text-gray-400 fill-gray-400" />
        ) : (
          <Play size={14} className="text-gray-400 fill-gray-400 ml-0.5" />
        )}
      </button>

    </div>
  );
};

export default Pagination;