"use client";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Model P3 Semi Auto Double Layer",
    specs: [
      { label: "Pcs 15000/Day" },
      { label: "Psi 8000" },
      { label: "66 Hp (49kw)" },
    ],
    image: "https://www.figma.com/api/mcp/asset/9c6e88b7-b4f2-4f05-b0f5-d283c2077465",
  },
  {
    id: 2,
    name: "Model P4 Automatic Double Layer",
    specs: [
      { label: "Pcs 24000/Day" },
      { label: "Psi 8000" },
      { label: "122 Hp (90kw)" },
    ],
    image: "https://www.figma.com/api/mcp/asset/1f3fc8d3-d8db-4f5f-b5ec-88a2f9c4c7b1",
  },
  {
    id: 3,
    name: "Model P5 Fully Automatic",
    specs: [
      { label: "Pcs 30000/Day" },
      { label: "Psi 8000" },
      { label: "150 Hp (110kw)" },
    ],
    image: "https://www.figma.com/api/mcp/asset/9c6e88b7-b4f2-4f05-b0f5-d283c2077465",
  },
  {
    id: 4,
    name: "Concrete Paver Machine",
    specs: [
      { label: "Pcs 18000/Day" },
      { label: "Psi 8000" },
      { label: "75 Hp (56kw)" },
    ],
    image: "https://www.figma.com/api/mcp/asset/1f3fc8d3-d8db-4f5f-b5ec-88a2f9c4c7b1",
  },
];

export default function OurProducts() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mobile shows 1, desktop shows 2
  const mobileVisible = 1;
  const desktopVisible = 2;

  const mobilePrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const mobileNext = () => setCurrentIndex((i) => Math.min(products.length - mobileVisible, i + 1));

  const desktopPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const desktopNext = () => setCurrentIndex((i) => Math.min(products.length - desktopVisible, i + 1));

  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1440px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-10 px-4">
          <h2
            className="text-[20px] sm:text-[26px] lg:text-[34px] font-bold text-[#383838] mb-4 sm:mb-5"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Select Your Preferred Category
          </h2>
          <div className="flex justify-center">
            <span className="bg-[#ee3124] text-white font-bold text-[16px] sm:text-[20px] lg:text-[24px] uppercase px-6 sm:px-10 py-2 sm:py-3">
              Our Products
            </span>
          </div>
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden px-4">
          {products.slice(currentIndex, currentIndex + mobileVisible).map((product) => (
            <div
              key={product.id}
              className="flex flex-col"
              style={{
                background: "linear-gradient(228deg, #ececec 37%, rgba(255,255,255,0.17) 37%)",
              }}
            >
              <div className="flex flex-col py-6 px-5 gap-5">
                {/* Image */}
                <div className="w-full h-[220px] overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                {/* Info */}
                <div className="flex flex-col gap-3">
                  <h3
                    className="text-[22px] font-bold text-[#383838] leading-[28px] tracking-[-1px]"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    {product.name}
                  </h3>
                  <div className="border-b border-[rgba(0,0,0,0.1)] pb-4">
                    <div className="grid grid-cols-2 gap-0">
                      {product.specs.map((spec, i) => (
                        <div
                          key={i}
                          className={`text-[13px] font-bold text-[#383838] py-1 ${i % 2 === 0 ? "border-r border-[#ddd]" : "pl-3"}`}
                          style={{ fontFamily: "Arial, sans-serif" }}
                        >
                          {spec.label}
                        </div>
                      ))}
                    </div>
                  </div>
                  <a
                    href="https://api.whatsapp.com/send/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#ed1c24] text-white font-bold text-[15px] px-5 py-2.5 hover:bg-[#c8151c] transition-colors"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    Contact Now
                  </a>
                </div>
              </div>
            </div>
          ))}
          <div className="flex gap-3 mt-5 px-1">
            <button
              onClick={mobilePrev}
              disabled={currentIndex === 0}
              className="w-[30px] h-[30px] flex items-center justify-center disabled:opacity-40"
              aria-label="Previous"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M15 7L9 12.5L15 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={mobileNext}
              disabled={currentIndex >= products.length - mobileVisible}
              className="w-[30px] h-[30px] flex items-center justify-center disabled:opacity-40"
              aria-label="Next"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M10 7L16 12.5L10 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop: 2-up carousel */}
        <div className="hidden md:block">
          <div className="flex gap-0">
            {products.slice(currentIndex, currentIndex + desktopVisible).map((product) => (
              <div
                key={product.id}
                className="flex-1 flex items-stretch"
                style={{
                  background: "linear-gradient(228deg, #ececec 37%, rgba(255,255,255,0.17) 37%)",
                }}
              >
                <div className="flex w-full py-8 px-8 gap-6">
                  <div className="w-[45%] flex flex-col gap-4 justify-center">
                    <h3
                      className="text-[22px] lg:text-[30px] font-bold text-[#383838] leading-[30px] lg:leading-[36px] tracking-[-1px]"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {product.name}
                    </h3>
                    <div className="border-b border-[rgba(255,255,255,0.17)] pb-8">
                      <div className="grid grid-cols-2 gap-0">
                        {product.specs.map((spec, i) => (
                          <div
                            key={i}
                            className={`capitalize text-[13px] lg:text-[15px] font-bold text-[#383838] py-1 ${i % 2 === 0 ? "border-r border-[#ddd]" : "pl-3"}`}
                            style={{ fontFamily: "Arial, sans-serif" }}
                          >
                            {spec.label}
                          </div>
                        ))}
                      </div>
                    </div>
                    <a
                      href="https://api.whatsapp.com/send/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#ed1c24] text-white font-bold text-[16px] lg:text-[18px] px-6 py-3 hover:bg-[#c8151c] transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      Contact Now
                    </a>
                  </div>
                  <div className="w-[55%] h-[260px] lg:h-[300px] overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-6 px-6">
            <button
              onClick={desktopPrev}
              disabled={currentIndex === 0}
              className="w-[25px] h-[25px] flex items-center justify-center disabled:opacity-40 hover:opacity-70 transition-opacity"
              aria-label="Previous"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M15 7L9 12.5L15 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={desktopNext}
              disabled={currentIndex >= products.length - desktopVisible}
              className="w-[25px] h-[25px] flex items-center justify-center disabled:opacity-40 hover:opacity-70 transition-opacity"
              aria-label="Next"
            >
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M10 7L16 12.5L10 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
