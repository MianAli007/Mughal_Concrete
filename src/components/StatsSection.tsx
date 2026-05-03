"use client";
import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 950, suffix: "+", label: "Happy Clients" },
  { value: 105, suffix: "+", label: "Awards Wins" },
  { value: 1200, suffix: "+", label: "Project Done" },
  { value: 40, suffix: "+", label: "Years Experience" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const step = Math.ceil(value / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="text-[16px] sm:text-[28px] lg:text-[42px] font-bold text-[#ee3124]" style={{ fontFamily: "Arial, sans-serif" }}>
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-white py-4 sm:py-6 lg:py-8 border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-2 sm:px-8 lg:px-[90px]">
        <div className="flex flex-row items-center justify-around divide-x divide-gray-200">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-2 sm:px-8 lg:px-16 py-2 sm:py-4 min-w-0">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span
                className="text-[10px] sm:text-[12px] lg:text-[14px] text-[#292929] mt-0.5 text-center leading-tight"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
