"use client";
import { useState } from "react";

const testimonials = [
  {
    quote: "We only use Mughal's roof tiles because they are synonymous with quality and style and because we believe in aligning ourselves with like-minded businesses.",
    author: "Abdul Bari, Rosewood Homes",
  },
  {
    quote: "Mughal Concrete's block making machines are the most reliable we've ever used. The quality and after-sales support is exceptional.",
    author: "Ahmed Khan, Prime Construction",
  },
  {
    quote: "Working with KM Mughal has transformed our production capacity. Their machines deliver consistent quality day after day.",
    author: "Tariq Mahmood, DHA City Karachi",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const testimonial = testimonials[current];

  return (
    <section className="bg-[#303a43] py-16 sm:py-24 lg:py-[203px] px-6 sm:px-10 lg:px-[165px] relative">
      <div className="max-w-[1110px] mx-auto relative">
        {/* Left arrow */}
        <button
          onClick={prev}
          className="absolute left-0 sm:left-[-30px] lg:left-[-50px] top-1/2 -translate-y-1/2 text-white/75 hover:text-white transition-colors text-[28px] sm:text-3xl"
          aria-label="Previous testimonial"
        >
          ‹
        </button>

        {/* Testimonial text */}
        <div className="text-center max-w-[825px] mx-auto flex flex-col gap-4 sm:gap-6 px-8 sm:px-10 lg:px-0">
          <p
            className="text-[16px] sm:text-[20px] lg:text-[24px] text-white text-center leading-[26px] sm:leading-[30px] lg:leading-[32px] tracking-[-0.16px] italic"
            style={{ fontFamily: "Arial, sans-serif", fontStyle: "italic" }}
          >
            {testimonial.quote}
          </p>
          <p
            className="text-[13px] sm:text-[14px] lg:text-[16px] text-[#eaeaea] text-center leading-[22px] lg:leading-[26px]"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            {testimonial.author}
          </p>
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          className="absolute right-0 sm:right-[-30px] lg:right-[-50px] top-1/2 -translate-y-1/2 text-white/75 hover:text-white transition-colors text-[28px] sm:text-3xl"
          aria-label="Next testimonial"
        >
          ›
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6 sm:mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-white" : "bg-white/30"}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
