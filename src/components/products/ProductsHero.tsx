const heroBg = "https://www.figma.com/api/mcp/asset/686fa906-3635-4377-b951-1282a87e8ce2";

export default function ProductsHero() {
  return (
    <section className="relative w-full h-[280px] sm:h-[360px] lg:h-[481px] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Our Products"
          className="w-full h-full object-cover"
        />
      </div>

      {/* "Our Products" badge - bottom left */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[165px] pb-0">
          <div className="inline-block">
            <div className="bg-[#ee3124] px-8 sm:px-10 py-4 sm:py-5 lg:py-[27px]">
              <h1
                className="text-[28px] sm:text-[36px] lg:text-[48px] font-medium text-white tracking-[-0.32px] leading-[1.1]"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                Our Products
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
