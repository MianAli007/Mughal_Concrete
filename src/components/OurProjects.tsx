export default function OurProjects() {
  const sectionBg = "https://www.figma.com/api/mcp/asset/ae08c269-a369-4adc-ad42-5093f78b3f28";

  return (
    <section className="relative bg-[#231f20] overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={sectionBg}
          alt="Our Projects background"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[165px] py-12 sm:py-16 lg:py-24">
        {/* Section title */}
        <div className="text-center mb-4 sm:mb-6">
          <h2
            className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-white mb-2 sm:mb-3"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Our Projects
          </h2>
          <p
            className="text-[14px] sm:text-[16px] lg:text-[18px] text-white/80 leading-[22px] sm:leading-[26px] lg:leading-[28px] max-w-[1108px] mx-auto"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            We Have Done Many of Our Projects Successfully and have ongoing projects to facilitate and ease you in work.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 mt-6 sm:mt-10">
          {[
            { num: "950+", label: "Happy Clients" },
            { num: "105+", label: "Awards Wins" },
            { num: "1200+", label: "Project Done" },
            { num: "7,100+", label: "Years Experience" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center px-4 sm:px-10 py-3 sm:py-0 sm:border-r border-white/20 last:border-r-0"
            >
              <span
                className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-white"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {item.num}
              </span>
              <span
                className="text-[12px] sm:text-[13px] lg:text-[14px] text-white/70 mt-1 text-center"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
