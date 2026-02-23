import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-8 py-12 grid md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-2xl font-bold mb-4">MyWebsite</h2>
          <p className="text-gray-400">
            We build modern and high quality digital solutions 
            to grow your business and brand presence.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Products</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
          <p className="text-gray-400">Email: info@mywebsite.com</p>
          <p className="text-gray-400">Phone: +91 9876543210</p>
        </div>
      </div>

      <div className="bg-black text-center py-4 text-gray-500">
        © 2026 MyWebsite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;