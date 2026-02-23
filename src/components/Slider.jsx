import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://source.unsplash.com/1600x900/?technology",
    title: "Build Modern Websites",
    desc: "We create high performance and scalable applications."
  },
  {
    image: "https://source.unsplash.com/1600x900/?startup",
    title: "Grow Your Business",
    desc: "Digital solutions that take your brand to the next level."
  },
  {
    image: "https://source.unsplash.com/1600x900/?coding",
    title: "Innovative Solutions",
    desc: "Clean code, modern UI and best user experience."
  }
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      
      {/* Background Image */}
      <img
        src={slides[current].image}
        alt="slide"
        className="w-full h-full object-cover transition-opacity duration-1000"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fadeIn">
          {slides[current].title}
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mb-8">
          {slides[current].desc}
        </p>

        <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-lg font-semibold shadow-xl hover:scale-110 transition duration-300">
          Get Started
        </button>
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition"
      >
        <ChevronLeft size={30} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition"
      >
        <ChevronRight size={30} />
      </button>
    </div>
  );
};

export default Slider;