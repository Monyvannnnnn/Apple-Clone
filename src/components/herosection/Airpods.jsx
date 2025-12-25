import React from 'react'
import airpod from "../../assets/image/homepage/hero_airpodspro_3__dn7gz4l22ree_largetall.jpg"
export default function Airpods() {
  return (
    <section className="relative w-full h-175 overflow-hidden bg-[#f5f5f7] mt-4">
          {/* Image */}
    <img src={airpod} alt=""  className="absolute top-0  left-0 h-160  object-cover "/>
    
          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-start pt-20 text-black text-center px-4">
            <h1 className="text-5xl font-semibold">AirPods Pro 3</h1>
    
            <p className="text-2xl mt-2">
         The world's best in-ear Active noise Concelllation
            </p>
    
            <div className="flex gap-4 mt-2">
              <button className="bg-[#0071e3] px-5 py-2 rounded-full text-white">
                Learn more
              </button>
    
              <button className="border border-[#0071e3] px-5 py-2 rounded-full text-[#0071e3]">
              Buy
              </button>
            </div>
          </div>
        </section>
  )
}
