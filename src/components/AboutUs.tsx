export default function AboutUs() {
  const mainImage = "https://www.figma.com/api/mcp/asset/d6ece5b2-e837-4833-8c64-4993a42ba470";
  const highProductionImg = "https://www.figma.com/api/mcp/asset/694418a2-c496-423e-805c-d5f1824cec9e";
  const houseImage = "https://www.figma.com/api/mcp/asset/5a608ece-968a-45eb-83a2-e32e3998b051";
  const operatorImg = "https://www.figma.com/api/mcp/asset/5a4a1039-ae67-4381-b249-4567ea3524ed";
  const machineryImage = "https://www.figma.com/api/mcp/asset/d0809a72-bfff-43a4-a813-d95d9752a97a";
  const largeFactoryImage = "https://www.figma.com/api/mcp/asset/ae08c269-a369-4adc-ad42-5093f78b3f28";

  return (
    <section id="about" className="bg-white py-12 sm:py-16 lg:py-[96px] px-4 sm:px-8 lg:px-[165px]">
      <div className="max-w-[1110px] mx-auto">
        {/* Section heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h2
            className="text-[28px] sm:text-[32px] lg:text-[36px] font-extrabold text-[#ee3124] tracking-[0.5px] mb-4 sm:mb-6"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            About US
          </h2>
          <h3
            className="text-[18px] sm:text-[22px] lg:text-[29px] font-semibold text-[#383838] leading-[26px] sm:leading-[32px] lg:leading-[40.6px] mb-3 sm:mb-4"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Building the Future with Mughal&apos;s Advanced Concrete Technology.
          </h3>
          <p
            className="text-[14px] sm:text-[15px] lg:text-[16px] text-[#292929] leading-[22px] lg:leading-[22.4px] max-w-[834px] mx-auto"
            style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}
          >
            We design and produce durable, high-performance machines including block, paver, and batching solutions built to power modern construction
          </p>
        </div>

        {/* Mobile: stacked image layout */}
        <div className="md:hidden flex flex-col gap-5 mt-6">
          <div className="h-[280px] relative overflow-hidden">
            <img src={mainImage} alt="Mughal factory" className="w-full h-full object-cover" />
          </div>
          <div className="h-[240px] relative overflow-hidden">
            <img src={highProductionImg} alt="High Production Capacity" className="w-full h-full object-cover" />
            <div className="absolute inset-0 p-5 flex flex-col gap-1">
              <h4 className="text-[16px] font-extrabold text-white tracking-[0.5px]" style={{ fontFamily: "Arial, sans-serif" }}>
                High Production Capacity
              </h4>
              <p className="text-[13px] text-white leading-[20px]" style={{ fontFamily: "Arial, sans-serif" }}>
                Save time with faster output
              </p>
            </div>
          </div>
          <div className="h-[240px] relative overflow-hidden">
            <img src={operatorImg} alt="Operator Legality" className="w-full h-full object-cover" />
            <div className="absolute inset-0 p-5 flex flex-col gap-1">
              <h4 className="text-[16px] font-extrabold text-white tracking-[0.5px]" style={{ fontFamily: "Arial, sans-serif" }}>
                Operator Legality
              </h4>
              <p className="text-[13px] text-white leading-[20px]" style={{ fontFamily: "Arial, sans-serif" }}>
                National Crane Operator Certification Board
              </p>
            </div>
          </div>
          <div className="h-[240px] relative overflow-hidden">
            <img src={largeFactoryImage} alt="KM Mughal Paver Tile Plant" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Desktop: masonry grid */}
        <div className="hidden md:block">
          {/* Row 1 */}
          <div className="flex gap-[30px] mt-8">
            <div className="flex-1 h-[730px] relative overflow-hidden">
              <img src={mainImage} alt="Mughal factory - silo" className="w-full h-full object-cover" />
            </div>
            <div className="w-[350px] flex flex-col gap-[30px]">
              <div className="h-[350px] relative overflow-hidden">
                <img src={highProductionImg} alt="High Production Capacity" className="w-full h-full object-cover" />
                <div className="absolute inset-0 p-10 flex flex-col gap-2">
                  <h4 className="text-[20px] font-extrabold text-white tracking-[0.5px]" style={{ fontFamily: "Arial, sans-serif" }}>
                    High Production Capacity
                  </h4>
                  <p className="text-[16px] text-white leading-[22.4px]" style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}>
                    Save time with faster output
                  </p>
                </div>
              </div>
              <div className="h-[350px] relative overflow-hidden">
                <img src={houseImage} alt="Modern house" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/25" />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex gap-[30px] mt-[30px]">
            <div className="w-[350px] flex flex-col gap-[30px]">
              <div className="h-[350px] relative overflow-hidden">
                <img src={operatorImg} alt="Operator Legality" className="w-full h-full object-cover" />
                <div className="absolute inset-0 p-10 flex flex-col gap-2">
                  <h4 className="text-[20px] font-extrabold text-white tracking-[0.5px]" style={{ fontFamily: "Arial, sans-serif" }}>
                    Operator Legality
                  </h4>
                  <p className="text-[16px] text-white leading-[22.4px] max-w-[225px]" style={{ fontFamily: "Arial, sans-serif", fontWeight: 400 }}>
                    National Crane Operator Certification Board
                  </p>
                </div>
              </div>
              <div className="h-[350px] relative overflow-hidden">
                <img src={machineryImage} alt="Construction machinery" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 h-[730px] relative overflow-hidden">
              <img src={largeFactoryImage} alt="KM Mughal Paver Tile Plant" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
