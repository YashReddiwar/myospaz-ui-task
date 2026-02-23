import React from "react";

const images = [
  "https://images.unsplash.com/photo-1554126343-12e9cd58e25c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXQlMjBwcm9kdWN0fGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1688822014591-30d7b089b43c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aXQlMjBwcm9kdWN0fGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1702609342206-c37562b99740?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXQlMjBwcm9kdWN0fGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1617529497471-9218633199c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGl0JTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
];

const Products = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center py-20">
      <h2 className="text-5xl font-bold text-center mb-16">
        Our Products
      </h2>

      <div className="container mx-auto grid md:grid-cols-4 gap-10 px-6">
        {images.map((img, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-3xl shadow-xl"
          >
            <img
              src={img}
              alt="product"
              className="w-full h-80 object-cover transform group-hover:scale-125 transition duration-700"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-500">
              <p className="text-white text-xl font-bold">
                View Product
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;