import React from "react";
import Navbar from "./components/navbar/Navbar";
import Herosection from "./components/herosection/Herosection";
import IphoneSection from "./components/herosection/IphoneSection";
import Airpods from "./components/herosection/Airpods";
import AppleGrid from "./components/herosection/AppleGrid";
import Slide from "./components/slide/Slide";
import SubSlide from "./components/slide/SubSlide";
import VideoSlide from "./components/slide/VideoSlide";
import Footer from "./components/footer/Footer";

export default function App() {
  return (
    <div className="w-full h-screen scroll-smooth">
      <Navbar />
      <Herosection />
      <IphoneSection />
      <Airpods />
      <AppleGrid />
      <Slide />
      <SubSlide />
      <VideoSlide/>
      <Footer/>
    </div>
  );
}
