"use client";
import { useState } from "react";

const slides = [
  {
    bg: "https://www.figma.com/api/mcp/asset/238c0599-f1a9-4204-a877-ef2696f7250d",
    title: ["Experience the", "Quality of a", "Mughal's Tile"],
    subtitle: ["Order your complimentary Monier colour", "sample today and see the difference in", "durability and design!"],
    cta: "Order a Sample",
  },
  {
    bg: "https://www.figma.com/api/mcp/asset/d6ece5b2-e837-4833-8c64-4993a42ba470",
    title: ["Premium Concrete", "Block Machines", "For Pakistan"],
    subtitle: ["Durable, high-performance machines", "including block, paver, and batching", "solutions for modern construction."],
    cta: "Explore Products",
  },
];

export default function FeaturedProduct() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1));

  const slide = slides[current];

  return (
    <section className="relative w-full h-[420px] sm:h-[520px] lg:h-[620px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={slide.bg}
          alt="Featured product background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[165px] flex flex-col justify-between pb-[24px] sm:pb-[30px] lg:pb-[37px] pt-[60px] sm:pt-[100px] lg:pt-[182px]">
        {/* Overlay card */}
        <div className="ml-auto bg-white/90 p-5 sm:p-7 lg:p-10 w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[444px] flex flex-col gap-2 sm:gap-3">
          <h2
            className="text-[22px] sm:text-[30px] lg:text-[40px] font-medium text-[#333] leading-[28px] sm:leading-[38px] lg:leading-[50px]"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            {slide.title.map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </h2>
          <p
            className="text-[13px] sm:text-[15px] lg:text-[18px] font-medium text-[#4b4c51] leading-[20px] sm:leading-[24px] lg:leading-[28px]"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            {slide.subtitle.map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </p>
        </div>

        {/* CTA + Nav */}
        <div className="flex items-center justify-between">
          {/* Arrows */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="bg-white rounded p-2 sm:p-2.5 hover:bg-gray-100 transition-colors shadow"
              aria-label="Previous slide"
            >
              <svg width="22" height="22" viewBox="0 0 25 25" fill="none">
                <path d="M15 7L9 12.5L15 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={next}
              className="bg-white rounded p-2 sm:p-2.5 hover:bg-gray-100 transition-colors shadow"
              aria-label="Next slide"
            >
              <svg width="22" height="22" viewBox="0 0 25 25" fill="none">
                <path d="M10 7L16 12.5L10 18" stroke="#231f20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="flex flex-col items-end gap-4 max-w-[300px] sm:max-w-[380px] lg:max-w-[444px]">
            <a
              href="#"
              className="bg-[#ed1c24] border border-[#ed1c24] text-white font-semibold text-[14px] sm:text-[16px] lg:text-[20px] px-[12px] py-[12px] lg:px-[14px] lg:py-[17px] rounded hover:bg-[#c8151c] transition-colors"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {slide.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
