// src/components/Hero.jsx
import React from "react";
import Button from "./Button";
import HeroImage from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
        <h1 className="text-5xl font-semibold mb-4">Welcome to Apple India</h1>
        <p className="text-xl mb-8">Discover the all-new products and innovations.</p>
        <div className="flex justify-center space-x-4">
          <Button variant="primary">Explore Products</Button>
          <Button variant="secondary">Learn More</Button>
        </div>
      </div>
      {/* Suppose background image */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt="Hero"
          className="w-full h-full object-cover opacity-50"
        />
      </div>
    </section>
  );
};

export default Hero;
