// src/components/Section.jsx
import React from "react";
import Button from "./Button";

const Section = ({ title, subtitle, imageUrl, reverse = false }) => {
  return (
    <section className="py-20 bg-appleWhite">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center`}>
        <div className="lg:w-1/2">
          <img src={imageUrl} alt={title} className="w-full h-auto" />
        </div>
        <div className="lg:w-1/2 mt-8 lg:mt-0 lg:px-8">
          <h2 className="text-4xl font-semibold mb-4">{title}</h2>
          <p className="text-lg mb-6 text-gray-700">{subtitle}</p>
          <Button variant="primary">Learn more</Button>
        </div>
      </div>
    </section>
  );
};

export default Section;
