const clientLogos = [
  { src: "https://www.figma.com/api/mcp/asset/b5dd996b-c37f-4113-92d5-3a578d8771e3", alt: "Concrete Concepts" },
  { src: "https://www.figma.com/api/mcp/asset/38f74ead-4967-4ea9-8008-62daae863e7c", alt: "DHA City Karachi" },
  { src: "https://www.figma.com/api/mcp/asset/b83447ee-7adb-4865-80db-7d75ba4e0079", alt: "Banu Mukhtar" },
  { src: "https://www.figma.com/api/mcp/asset/b0c508d0-c0bd-46a7-b34f-51534c970aca", alt: "Capital Smart City" },
  { src: "https://www.figma.com/api/mcp/asset/7563220d-b2de-4037-b1d0-805759a86b9d", alt: "CAP" },
  { src: "https://www.figma.com/api/mcp/asset/a423d054-a9be-48d3-ba03-f551b56c26ab", alt: "FWO" },
  { src: "https://www.figma.com/api/mcp/asset/ad51493f-359f-42ec-95a0-c9ac22db8232", alt: "Central Park" },
  { src: "https://www.figma.com/api/mcp/asset/54206c86-7cd3-47d8-a41b-b39f4fdda75f", alt: "Crescent Concrete" },
  { src: "https://www.figma.com/api/mcp/asset/36d902c6-7c8f-4a7f-a8b2-4de166a1257a", alt: "AV Crete" },
  { src: "https://www.figma.com/api/mcp/asset/f08e30ea-cf98-4bd4-9856-f0322e43ba49", alt: "Gondal Group" },
  { src: "https://www.figma.com/api/mcp/asset/be71d8f4-0afd-4e6b-bacb-1d6d3647271a", alt: "University of Lahore" },
  { src: "https://www.figma.com/api/mcp/asset/45249f05-1277-44ef-b0ce-80da8b58be6b", alt: "TopCity-1" },
];

export default function OurClients() {
  return (
    <section className="bg-white border-t border-b border-gray-100 py-1">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px]">
        <div className="py-10 sm:py-14 lg:py-[80px] flex flex-col gap-4 sm:gap-5">
          {/* Title */}
          <div className="text-center mb-2 sm:mb-4 lg:mb-6">
            <h2
              className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-[#383838] tracking-[-1px] leading-tight"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              OUR CLIENTS
            </h2>
          </div>

          {/* Mobile: 3-column grid */}
          <div className="md:hidden grid grid-cols-3 gap-4">
            {clientLogos.map((logo) => (
              <div
                key={logo.alt}
                className="flex items-center justify-center h-[70px]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Desktop: 2 rows of 6 */}
          <div className="hidden md:block">
            <div className="flex items-center gap-8 lg:gap-12 justify-center flex-wrap">
              {clientLogos.slice(0, 6).map((logo) => (
                <div
                  key={logo.alt}
                  className="flex items-center justify-center h-[80px] lg:h-[120px] w-[120px] lg:w-[170px]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-8 lg:gap-12 justify-center flex-wrap mt-4">
              {clientLogos.slice(6).map((logo) => (
                <div
                  key={logo.alt}
                  className="flex items-center justify-center h-[80px] lg:h-[120px] w-[120px] lg:w-[170px]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
