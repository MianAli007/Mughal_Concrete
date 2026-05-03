"use client";
import { useState } from "react";

const categories = [
  "All",
  "Block Making Machine",
  "Block Pallets",
  "Concrete Paver Block Moulds",
  "Ready Mix Plant",
  "Cement Silo",
  "Batching Machine",
  "Mixer",
];

const products = [
  {
    id: 1,
    name: "Model P2 Semi Auto Single Layer",
    category: "Block Making Machine",
    specs: ["Pcs 10000/Day", "Psi 8000", "49.5 Hp (36kw)"],
    image: "https://www.figma.com/api/mcp/asset/b62e192f-bd8a-4b69-a486-0a006b498b05",
  },
  {
    id: 2,
    name: "Model P3 Semi Auto Double Layer",
    category: "Block Making Machine",
    specs: ["Pcs 15000/Day", "Psi 8000", "66.5 Hp (49kw)"],
    image: "https://www.figma.com/api/mcp/asset/3652afb1-5b05-48e6-9175-4ef75a45d7ae",
  },
  {
    id: 3,
    name: "Model P4 Automatic Double Layer",
    category: "Block Making Machine",
    specs: ["Pcs 24000/Day", "Psi 8000", "122 Hp (90kw)"],
    image: "https://www.figma.com/api/mcp/asset/5c62cf15-3e4b-4fe3-acaa-199e979af4a8",
  },
  {
    id: 4,
    name: "Model P5 Fully Automatic",
    category: "Block Making Machine",
    specs: ["Pcs 30000/Day", "Psi 8000", "150 Hp (110kw)"],
    image: "https://www.figma.com/api/mcp/asset/9c6e88b7-b4f2-4f05-b0f5-d283c2077465",
  },
  {
    id: 5,
    name: "Wooden Block Pallets",
    category: "Block Pallets",
    specs: ["High Durability", "Custom Sizes", "Long Lifespan"],
    image: "https://www.figma.com/api/mcp/asset/852bd756-f4cd-4b24-b655-b8cf43749121",
  },
  {
    id: 6,
    name: "Rubber Block Pallets",
    category: "Block Pallets",
    specs: ["Flexible Design", "Anti-Slip", "Weather Resistant"],
    image: "https://www.figma.com/api/mcp/asset/080a1fde-dc18-47c7-a926-5eb1a0e2c36b",
  },
  {
    id: 7,
    name: "Concrete Paver Block Moulds",
    category: "Concrete Paver Block Moulds",
    specs: ["Custom Shapes", "High Precision", "Steel Grade"],
    image: "https://www.figma.com/api/mcp/asset/5fee330a-d6a0-4702-a290-2dfa4d6c61c1",
  },
  {
    id: 8,
    name: "Tuff Tile Cutter",
    category: "Concrete Paver Block Moulds",
    specs: ["Precision Cut", "Heavy Duty", "Easy Operation"],
    image: "https://www.figma.com/api/mcp/asset/b6c995ad-1a8a-4f66-aea0-d827b6259d5f",
  },
  {
    id: 9,
    name: "Ready Mix Plant RMP-30",
    category: "Ready Mix Plant",
    specs: ["30 m³/hr", "Twin Shaft", "Full Auto"],
    image: "https://www.figma.com/api/mcp/asset/1f3fc8d3-d8db-4f5f-b5ec-88a2f9c4c7b1",
  },
  {
    id: 10,
    name: "Ready Mix Plant RMP-60",
    category: "Ready Mix Plant",
    specs: ["60 m³/hr", "Twin Shaft", "Full Auto"],
    image: "https://www.figma.com/api/mcp/asset/9c6e88b7-b4f2-4f05-b0f5-d283c2077465",
  },
  {
    id: 11,
    name: "Cement Silo 50 Ton",
    category: "Cement Silo",
    specs: ["50 Ton Capacity", "Steel Structure", "Dust Filter"],
    image: "https://www.figma.com/api/mcp/asset/080a1fde-dc18-47c7-a926-5eb1a0e2c36b",
  },
  {
    id: 12,
    name: "Cement Silo 100 Ton",
    category: "Cement Silo",
    specs: ["100 Ton Capacity", "Steel Structure", "Auto Discharge"],
    image: "https://www.figma.com/api/mcp/asset/3652afb1-5b05-48e6-9175-4ef75a45d7ae",
  },
  {
    id: 13,
    name: "Batching Machine BM-4",
    category: "Batching Machine",
    specs: ["4 Bin", "High Accuracy", "PLC Control"],
    image: "https://www.figma.com/api/mcp/asset/b62e192f-bd8a-4b69-a486-0a006b498b05",
  },
  {
    id: 14,
    name: "Batching Machine BM-6",
    category: "Batching Machine",
    specs: ["6 Bin", "High Accuracy", "PLC Control"],
    image: "https://www.figma.com/api/mcp/asset/5c62cf15-3e4b-4fe3-acaa-199e979af4a8",
  },
  {
    id: 15,
    name: "Twin Shaft Mixer JS-500",
    category: "Mixer",
    specs: ["500L Capacity", "Twin Shaft", "15 kw Motor"],
    image: "https://www.figma.com/api/mcp/asset/1f3fc8d3-d8db-4f5f-b5ec-88a2f9c4c7b1",
  },
  {
    id: 16,
    name: "Pan Mixer PM-350",
    category: "Mixer",
    specs: ["350L Capacity", "Pan Type", "11 kw Motor"],
    image: "https://www.figma.com/api/mcp/asset/9c6e88b7-b4f2-4f05-b0f5-d283c2077465",
  },
];

const arrowIcon = "https://www.figma.com/api/mcp/asset/0d8f2027-a3b2-440e-a9f0-6277797c53c5";

interface ProductCardProps {
  name: string;
  specs: string[];
  image: string;
}

function ProductCard({ name, specs, image }: ProductCardProps) {
  return (
    <div className="bg-white shadow-[0_0_7.5px_rgba(0,0,0,0.07)] flex flex-col">
      {/* Image area */}
      <div className="h-[200px] sm:h-[230px] lg:h-[255px] flex items-center justify-center p-4 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Info area */}
      <div className="flex flex-col p-5 sm:p-6 flex-1">
        <h3
          className="text-[17px] sm:text-[19px] lg:text-[20px] font-semibold text-[#292929] leading-[24px] mb-2"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          {name}
        </h3>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-0 mb-4">
          {specs.map((spec, i) => (
            <span
              key={i}
              className="capitalize text-[13px] sm:text-[14px] text-[#95969c] font-medium leading-[20px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Learn more link */}
        <div className="mt-auto">
          <a
            href="https://api.whatsapp.com/send/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1c1f27] text-[16px] sm:text-[18px] hover:text-[#ee3124] transition-colors"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Learn more
            <img src={arrowIcon} alt="" className="w-[10px] h-[12px] object-contain" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProductsGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="bg-white">
      {/* Category filter bar */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto">
          {/* Subtitle */}
          <div className="text-center pt-8 sm:pt-10 pb-4 px-4">
            <p
              className="text-[14px] sm:text-[16px] text-[#292929] tracking-[1px] uppercase"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Select your preferred category
            </p>
          </div>

          {/* Tabs - horizontally scrollable on mobile */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex min-w-max px-4 sm:px-8 lg:px-[165px]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 sm:px-6 py-4 sm:py-[18px] text-[13px] sm:text-[15px] font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeCategory === cat
                      ? "border-[#ee3124] text-[#ee3124] bg-[#ee3124]/5"
                      : "border-transparent text-[#292929] hover:text-[#ee3124] hover:border-[#ee3124]/40"
                  }`}
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[165px] py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              specs={product.specs}
              image={product.image}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#95969c] text-[18px]" style={{ fontFamily: "Arial, sans-serif" }}>
            No products found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
