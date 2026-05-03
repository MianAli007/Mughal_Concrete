const reasons = [
  {
    num: "1.",
    title: "High-Quality Construction",
    desc: "Our machinery is built with top-grade materials, ensuring durability, longevity, and reliable performance in demanding construction environments.",
  },
  {
    num: "2.",
    title: "Energy Efficiency",
    desc: "We are committed to sustainable practices, and our machinery incorporates energy-efficient features to minimize energy consumption and reduce environmental impact.",
  },
  {
    num: "3.",
    title: "Comprehensive Support",
    desc: "We provide comprehensive support to our customers, including technical assistance, spare parts availability, and maintenance services.",
  },
  {
    num: "4.",
    title: "Advanced Technology",
    desc: "Our machinery incorporates advanced technologies and features to maximize productivity and efficiency.",
  },
  {
    num: "5.",
    title: "Durability and Reliability",
    desc: "Our machinery incorporates energy-efficient features to minimize energy consumption and reduce environmental impact.",
  },
];

const checkIcon = "https://www.figma.com/api/mcp/asset/b862d1b1-e539-47d6-973d-0babd3f86744";
const machineryImage = "https://www.figma.com/api/mcp/asset/276b1ca7-089b-4828-8793-b08cb39eeabf";

export default function WhyUs() {
  return (
    <section className="bg-[#f5f5f5] py-12 sm:py-16 lg:py-[96px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[92px]">
        {/* Mobile: stacked layout */}
        <div className="lg:hidden flex flex-col gap-6">
          {/* Title block */}
          <div>
            <h2
              className="text-[36px] sm:text-[44px] font-bold text-[#ee3124] tracking-[-1px] uppercase leading-[44px] sm:leading-[54px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Why Us
            </h2>
            <p
              className="text-[16px] sm:text-[18px] text-[#383838] tracking-[-1px] leading-[24px] mt-2"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Crafting Quality Concrete Products: Choose KM Mughal for Excellence.
            </p>
          </div>

          {/* Reasons list */}
          <div className="flex flex-col gap-4">
            {reasons.map((reason) => (
              <div key={reason.num} className="flex gap-0 relative">
                <div className="bg-[#ed1c24] w-12 h-14 flex items-center justify-center shrink-0">
                  <div className="w-8 h-8 overflow-hidden flex items-center justify-center">
                    <img src={checkIcon} alt="check" className="w-full h-full object-contain" />
                  </div>
                </div>
                <div className="flex items-center pl-2">
                  <span
                    className="text-[32px] font-bold text-[#383838] tracking-[-1px] leading-[40px] w-8 shrink-0"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    {reason.num}
                  </span>
                  <div className="pl-3">
                    <h3
                      className="text-[15px] font-bold text-[#383838] tracking-[-1px] leading-[20px]"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {reason.title}
                    </h3>
                    <p
                      className="text-[13px] text-[#292929] leading-[19px] mt-0.5"
                      style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                    >
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden">
            <img src={machineryImage} alt="KM Mughal machinery" className="w-full h-full object-cover" />
            <button
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ed1c24]/80 rounded-full w-16 h-16 flex items-center justify-center hover:bg-[#ed1c24] transition-colors shadow-lg"
              aria-label="Play video"
            >
              <svg width="24" height="24" viewBox="0 0 30 30" fill="white">
                <polygon points="8,4 26,15 8,26" />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop: 2-column layout */}
        <div className="hidden lg:flex gap-10">
          {/* Left column */}
          <div className="flex-1 flex flex-col gap-5">
            <h2
              className="text-[55px] font-bold text-[#ee3124] tracking-[-1px] uppercase leading-[66px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Why Us
            </h2>
            <p
              className="text-[24.8px] text-[#383838] tracking-[-1px] leading-[30px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Crafting Quality Concrete Products: Choose KM Mughal for Excellence.
            </p>
            <div className="relative h-[604px] w-full overflow-hidden">
              <img src={machineryImage} alt="KM Mughal machinery" className="w-full h-full object-cover" />
              <button
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ed1c24]/80 rounded-full w-20 h-20 flex items-center justify-center hover:bg-[#ed1c24] transition-colors shadow-lg"
                aria-label="Play video"
              >
                <svg width="30" height="30" viewBox="0 0 30 30" fill="white">
                  <polygon points="8,4 26,15 8,26" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right column - reasons */}
          <div className="flex-1 flex flex-col pt-5 gap-4">
            {reasons.map((reason) => (
              <div key={reason.num} className="flex gap-0 relative">
                <div className="bg-[#ed1c24] w-16 h-[68px] flex items-center justify-center shrink-0">
                  <div className="w-[49px] h-[49px] overflow-hidden flex items-center justify-center">
                    <img src={checkIcon} alt="check" className="w-full h-full object-contain" />
                  </div>
                </div>
                <div className="flex items-center pl-3">
                  <span
                    className="text-[48px] font-bold text-[#383838] tracking-[-1px] leading-[57.6px] w-10 shrink-0"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    {reason.num}
                  </span>
                  <div className="pl-12">
                    <h3
                      className="text-[24px] font-bold text-[#383838] tracking-[-1px] leading-[28.8px]"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {reason.title}
                    </h3>
                    <p
                      className="text-[16px] text-[#292929] leading-[22.4px] mt-1"
                      style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
                    >
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
