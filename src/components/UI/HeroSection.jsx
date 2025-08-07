import React from "react";
import { FaArrowRight } from "react-icons/fa";
const HeroSection = () => {
  return (
    <section
      className="max-sm:flex-col flex items-center justify-between gap-5 lg:gap-10"
      aria-label="hero-section"
    >
      <div className=" flex flex-col max-sm:items-center gap-3">
        <h1 className=" capitalize text-xl lg:text-4xl">
          Explore the World, one country at a time.
        </h1>
        <p className=" max-sm:text-center">
          Discover the history, culture, and beauty of every nation, sort search
          and filter through countries to find the deatisl you need.
        </p>
        <button className=" flex items-center gap-1 border rounded-2xl px-3 py-1 w-fit cursor-pointer">
          Start Exploring
          <FaArrowRight />
        </button>
      </div>

      <img
        src="/images/world-img.png"
        alt="hero-img"
        className="w-full max-w-[600px]"
      />
    </section>
  );
};

export default HeroSection;
