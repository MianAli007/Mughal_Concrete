"use client";
import { useState } from "react";

const products = [
  {
    image: "https://www.figma.com/api/mcp/asset/1bcf2497-0892-46e8-afe7-f2184a40d885",
    name: "Block Making Machine",
  },
  {
    image: "https://www.figma.com/api/mcp/asset/852bd756-f4cd-4b24-b655-b8cf43749121",
    name: "Wooden Block Pallets",
  },
  {
    image: "https://www.figma.com/api/mcp/asset/5fee330a-d6a0-4702-a290-2dfa4d6c61c1",
    name: "Concret Paver Block Moulds",
  },
  {
    image: "https://www.figma.com/api/mcp/asset/b6c995ad-1a8a-4f66-aea0-d827b6259d5f",
    name: "Tuff tile cutter",
  },
];

export default function OurScope() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () => setCurrentIndex((i) => Math.min(products.length - 1, i + 1));

  return (
    <section id="scope" className="bg-[#f5f5f5] py-12 sm:py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[77px]">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2
            className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-[#4b4c51] leading-tight mb-3 sm:mb-4"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Our Scope
          </h2>
          <p
            className="text-[18px] sm:text-[24px] lg:text-[34px] text-[#292929]"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Select Your{" "}
            <span className="underline decoration-[#ed1c24] underline-offset-4">
              Preferred Category
            </span>
          </p>
        </div>

        {/* Mobile: Single card carousel */}
        <div className="md:hidden">
          <div className="bg-white flex flex-col items-center py-4 gap-5 mx-auto max-w-[300px]">
            <div className="h-[200px] w-full flex items-center justify-center overflow-hidden px-4">
              <img
                src={products[currentIndex].image}
                alt={products[currentIndex].name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3
              className="text-[18px] font-medium text-[#292929] text-center tracking-[-1px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {products[currentIndex].name}
            </h3>
            <a
              href="#"
              className="bg-[#ee3124] text-white font-semibold text-[16px] px-6 py-2 hover:bg-[#c8151c] transition-colors mb-2"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              See More
            </a>
          </div>

          {/* Mobile carousel controls */}
          <div className="flex justify-end gap-3 mt-5 pr-2">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="bg-white rounded p-2.5 hover:bg-gray-100 transition-colors shadow-sm disabled:opacity-40"
              aria-label="Previous"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M15 7L9 12.5L15 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={next}
              disabled={currentIndex === products.length - 1}
              className="bg-white rounded p-2.5 hover:bg-gray-100 transition-colors shadow-sm disabled:opacity-40"
              aria-label="Next"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M10 7L16 12.5L10 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop: 4-column grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white flex flex-col items-center py-3 gap-6 lg:gap-8"
            >
              <div className="h-[180px] lg:h-[230px] w-full flex items-center justify-center overflow-hidden px-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h3
                className="text-[16px] lg:text-[19.8px] font-medium text-[#292929] text-center tracking-[-1px]"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {product.name}
              </h3>
              <a
                href="#"
                className="bg-[#ee3124] text-white font-semibold text-[16px] lg:text-[18px] px-6 py-2 hover:bg-[#c8151c] transition-colors mb-2"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                See More
              </a>
            </div>
          ))}
        </div>

        {/* Desktop carousel controls */}
        <div className="hidden md:flex gap-4 mt-8">
          <button
            className="bg-white rounded p-2.5 hover:bg-gray-100 transition-colors shadow-sm"
            aria-label="Previous"
          >
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
              <path d="M15 7L9 12.5L15 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className="bg-white rounded p-2.5 hover:bg-gray-100 transition-colors shadow-sm"
            aria-label="Next"
          >
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
              <path d="M10 7L16 12.5L10 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
