export default function HeroSection() {
  const heroImage = "https://www.figma.com/api/mcp/asset/02465a8f-5fd6-4987-a2c2-a1c1e1c56519";

  return (
    <section className="relative w-full h-[420px] sm:h-[520px] lg:h-[672px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Mughal Concrete facility"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-[90px]">
          <div className="bg-white/90 p-6 sm:p-8 lg:p-10 w-full max-w-full sm:max-w-[480px] lg:max-w-[589px] flex flex-col gap-4 lg:gap-6">
            {/* Heading */}
            <h1
              className="text-[24px] sm:text-[32px] lg:text-[48px] font-bold leading-[32px] sm:leading-[40px] lg:leading-[52px] text-[#231f20] tracking-[-0.32px]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Leading Block Machine Manufactures in Pakistan
            </h1>

            {/* Description */}
            <p
              className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[21px] sm:leading-[24px] lg:leading-[28px] text-[#1c1f27]"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              With over four decades of manufacturing excellence, We stands among the world&apos;s most trusted block machine manufacturers. Our advanced concrete, cement, pipe, and paving machines are engineered for precision, resilience, and high-volume performance empowering industries to build stronger, faster, and smarter.
            </p>

            {/* CTA Button */}
            <div>
              <a
                href="#contact"
                className="inline-block bg-[#ed1c24] text-white font-bold text-[14px] sm:text-[16px] lg:text-[18px] px-[14px] py-[12px] lg:py-[17px] rounded-[2px] hover:bg-[#c8151c] transition-colors"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
