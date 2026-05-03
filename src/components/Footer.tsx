const footerLinks = [
  ["AFS", "Bradford", "Cemintel", "Gyprock"],
  ["Hebel", "Himmel", "Martini", "Monier"],
  ["PGH", "Potters", "Woven Image", ""],
];

export default function Footer() {
  return (
    <footer className="bg-black py-10 sm:py-14 lg:py-[96px] px-4 sm:px-8 lg:px-[165px]">
      <div className="max-w-[1110px] mx-auto">
        {/* Top: Logo + tagline */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between pb-4 sm:pb-6 gap-3 sm:gap-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            {/* Logo */}
            <div className="relative leading-none">
              <span className="text-[#ed1c24] font-bold text-[28px] sm:text-[32px]" style={{ fontFamily: "Arial, sans-serif" }}>
                Mughal
              </span>
              <span className="text-[#ed1c24] text-[8px] font-bold align-super ml-0.5">TM</span>
              <div className="text-white text-[14px] sm:text-[16px] font-medium ml-10 sm:ml-11 -mt-1" style={{ fontFamily: "Arial, sans-serif" }}>
                Concrete
              </div>
            </div>
            {/* Tagline */}
            <p className="text-[14px] sm:text-[18px]" style={{ fontFamily: "Arial, sans-serif" }}>
              <span className="text-white font-medium">Building Solutions </span>
              <span className="text-[#9e9fa2]">for a Better Future</span>
            </p>
          </div>
        </div>

        {/* Bottom: Links + Social */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 sm:gap-0">
          {/* Links grid */}
          <div className="flex flex-col gap-0">
            {footerLinks.map((row, rowIdx) => (
              <div key={rowIdx} className="flex flex-wrap gap-0">
                {row.filter(Boolean).map((link) => (
                  <div key={link} className="flex items-center w-[140px] sm:w-[160px] lg:w-[178px] h-[38px] sm:h-[44px]">
                    <a
                      href="#"
                      className="text-[#b3b4b6] text-[13px] sm:text-[15px] lg:text-[16px] hover:text-white transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {link}
                    </a>
                    <span className="ml-auto text-[#ed1c24] text-[12px] sm:text-[14px] mr-4 sm:mr-6">→</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Right: Social + legal */}
          <div className="flex flex-col items-start sm:items-end gap-3 sm:gap-4">
            {/* Social icons */}
            <div className="flex items-center gap-3 sm:gap-[17px]">
              <a href="#" aria-label="Facebook" className="text-white hover:text-[#ed1c24] transition-colors">
                <svg width="22" height="22" viewBox="0 0 25 25" fill="currentColor">
                  <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.02H7.9v-2.91h2.54V9.81c0-2.52 1.49-3.91 3.77-3.91 1.1 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.91h-2.33V22C18.34 21.24 22 17.1 22 12.07z"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="text-white hover:text-[#ed1c24] transition-colors">
                <svg width="24" height="18" viewBox="0 0 28 21" fill="currentColor">
                  <path d="M26.8 3.3C26.5 2.1 25.6 1.2 24.4.9 22.3.3 14 .3 14 .3S5.7.3 3.6.9C2.4 1.2 1.5 2.1 1.2 3.3.6 5.4.6 10.5.6 10.5s0 5.1.6 7.2c.3 1.2 1.2 2.1 2.4 2.4C5.7 20.7 14 20.7 14 20.7s8.3 0 10.4-.6c1.2-.3 2.1-1.2 2.4-2.4.6-2.1.6-7.2.6-7.2s0-5.1-.6-7.2zM11.3 14.7V6.3l6.9 4.2-6.9 4.2z"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white hover:text-[#ed1c24] transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 25" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>

            {/* Legal links */}
            <div className="flex flex-wrap items-center gap-1.5 text-[#d1d3d4] text-[11px] sm:text-[13px]" style={{ fontFamily: "Arial, sans-serif" }}>
              <a href="#" className="hover:text-white transition-colors">Website Terms of Use</a>
              <span className="text-[#666]">|</span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span className="text-[#666]">|</span>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>

            {/* Copyright */}
            <p className="text-[#58595b] text-[11px] sm:text-[14px] sm:text-right" style={{ fontFamily: "Arial, sans-serif" }}>
              © 2026 Mughal&apos;s Tiles Pvt Ltd. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
