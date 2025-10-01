// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Shop and Learn</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-800">Store</a></li>
              <li><a href="#" className="hover:text-gray-800">Mac</a></li>
              <li><a href="#" className="hover:text-gray-800">iPad</a></li>
              <li><a href="#" className="hover:text-gray-800">iPhone</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-800">Apple Music</a></li>
              <li><a href="#" className="hover:text-gray-800">Apple TV+</a></li>
              <li><a href="#" className="hover:text-gray-800">iCloud</a></li>
              <li><a href="#" className="hover:text-gray-800">AppleCare</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">About Apple</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-800">Newsroom</a></li>
              <li><a href="#" className="hover:text-gray-800">Investors</a></li>
              <li><a href="#" className="hover:text.gray-800">Careers</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-800">Terms of Use</a></li>
              <li><a href="#" className="hover:text-gray-800">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gray-800">Site Map</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-300 pt-6 text-center">
          <p>© 2025 Apple Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
