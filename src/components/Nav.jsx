// src/components/Nav.jsx
import React from "react";
import { ReactComponent as SearchIcon } from "../assets/search.svg"; // you’ll need an icon
import { ReactComponent as BagIcon } from "../assets/bag.svg";

const Nav = () => {
  return (
    <nav className="bg-appleDark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Apple logo */}
          <div className="flex-shrink-0">
            <a href="/">
              {/* Replace with actual logo */}
              <img src="/logo-apple-white.svg" alt="Apple" className="h-8 w-auto text-white" />
            </a>
          </div>
          {/* Center: Nav links */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-gray-300">Mac</a>
            <a href="#" className="hover:text-gray-300">iPad</a>
            <a href="#" className="hover:text-gray-300">iPhone</a>
            <a href="#" className="hover:text-gray-300">Watch</a>
            <a href="#" className="hover:text-gray-300">TV</a>
            <a href="#" className="hover:text-gray-300">Music</a>
            <a href="#" className="hover:text-gray-300">Support</a>
          </div>
          {/* Right: Search + Bag */}
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-gray-300">
              <SearchIcon className="h-5 w-5 fill-current"/>
            </a>
            <a href="#" className="hover:text-gray-300">
              <BagIcon className="h-5 w-5 fill-current"/>
            </a>
          </div>
          {/* Mobile menu icon if needed */}
        </div>
      </div>
    </nav>
  );
};

export default Nav;
