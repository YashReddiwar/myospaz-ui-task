import React from "react";
import Slider from "../components/Slider";
import Services from "./Services";
import Products from "./Products";

const Home = () => {
  return (
    <div>
    

      <div className="bg-gray-100 py-20 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 text-gray-800">
          Welcome to Our Digital World
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We provide high-quality development services that help 
          businesses grow and scale in the modern era.
        </p>

        <button className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg rounded-full shadow-xl hover:scale-110 transition duration-300">
          Explore Now
        </button>
      </div>
       
     
    </div>
  );
};

export default Home;