import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-8 py-5">
        <h1 className="text-3xl font-extrabold">
          MyWebsite
        </h1>

        <div className="space-x-8 text-lg font-semibold">
          <a href="#home" className="hover:text-yellow-300 transition">
            Home
          </a>

          <a href="#services" className="hover:text-yellow-300 transition">
            Services
          </a>

          <a href="#products" className="hover:text-yellow-300 transition">
            Products
          </a>

          <a href="#contact" className="hover:text-yellow-300 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;