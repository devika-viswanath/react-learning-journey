// src/components/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Outer white screen / monitor */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl px-10 py-12 md:px-16 md:py-16">
        {/* Small heading at top-left */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-10">
          Let's Build This
        </h2>

        {/* Inner light-purple panel */}
        <div className="bg-purple-50 rounded-3xl py-14 px-6 md:px-12 text-center">
          {/* Main heading */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Build Beautiful UIs{" "}
            <span className="text-purple-600">Fast</span>
          </h1>

          {/* Subtitle text */}
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base mb-8">
            Tailwind + React makes web design unbelievably fast. Style
            everything using small, reusable utility classes.
          </p>

          {/* Button */}
          <button className="inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold text-white bg-purple-600 shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
