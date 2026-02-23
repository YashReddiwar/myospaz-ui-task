import React from "react";

const Services = () => {
  const services = [
    "Web Development",
    "UI/UX Design",
    "Digital Marketing"
  ];

  return (
   <div className="min-h-screen flex flex-col justify-center bg-gray-50 py-20">
      <h2 className="text-5xl font-bold text-center mb-16">
        Our Services
      </h2>

      <div className="container mx-auto grid md:grid-cols-3 gap-10 px-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-3 transition duration-500"
          >
            <h3 className="text-2xl font-bold mb-4 text-indigo-600">
              {service}
            </h3>
            <p className="text-gray-600">
              Professional {service} services with high performance 
              and scalable architecture.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;