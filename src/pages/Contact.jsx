import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center py-20">
      <h2 className="text-5xl font-bold text-center mb-16">
        Contact Us
      </h2>

      <form className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-2xl space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
        ></textarea>

        <button className="w-full py-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-lg rounded-xl shadow-xl hover:scale-105 transition duration-300">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;