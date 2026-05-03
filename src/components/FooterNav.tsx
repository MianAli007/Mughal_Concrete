const navLinks = [
  { label: "HOME", href: "/" },
  { label: "PRODUCTS", href: "/products" },
  { label: "DESIGN RANGE", href: "/#scope" },
  { label: "ABOUT US", href: "/#about" },
  { label: "CONTACT", href: "/contact" },
];

export default function FooterNav() {
  return (
    <div className="bg-[#231f20] py-6 sm:py-8 lg:py-[48px] px-4 sm:px-8 lg:px-[165px]">
      <div className="max-w-[1110px] mx-auto">
        {/* Mobile: logo left + social right */}
        <div className="flex items-center justify-between lg:hidden">
          <div className="relative leading-none">
            <span className="text-white font-bold text-[28px]" style={{ fontFamily: "Arial, sans-serif" }}>
              Mughal
            </span>
            <span className="text-white text-[8px] font-bold align-super ml-0.5">TM</span>
            <div className="text-white text-[14px] font-medium ml-10 -mt-1" style={{ fontFamily: "Arial, sans-serif" }}>
              Concrete
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="22" height="22" viewBox="0 0 25 25" fill="currentColor">
                <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.02H7.9v-2.91h2.54V9.81c0-2.52 1.49-3.91 3.77-3.91 1.1 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.91h-2.33V22C18.34 21.24 22 17.1 22 12.07z"/>
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="22" height="22" viewBox="0 0 25 25" fill="currentColor">
                <rect x="2" y="2" width="21" height="21" rx="6" ry="6" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12.5" cy="12.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="18" cy="7" r="1.2" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="26" height="20" viewBox="0 0 28 21" fill="currentColor">
                <path d="M26.8 3.3C26.5 2.1 25.6 1.2 24.4.9 22.3.3 14 .3 14 .3S5.7.3 3.6.9C2.4 1.2 1.5 2.1 1.2 3.3.6 5.4.6 10.5.6 10.5s0 5.1.6 7.2c.3 1.2 1.2 2.1 2.4 2.4C5.7 20.7 14 20.7 14 20.7s8.3 0 10.4-.6c1.2-.3 2.1-1.2 2.4-2.4.6-2.1.6-7.2.6-7.2s0-5.1-.6-7.2zM11.3 14.7V6.3l6.9 4.2-6.9 4.2z"/>
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 25" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Desktop: logo + nav + social */}
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex items-center gap-9">
            <div className="px-[27px]">
              <div className="relative leading-none">
                <span className="text-white font-bold text-[32px]" style={{ fontFamily: "Arial, sans-serif" }}>
                  Mughal
                </span>
                <span className="text-white text-[8px] font-bold align-super ml-0.5">TM</span>
                <div className="text-white text-[16px] font-medium ml-11 -mt-1" style={{ fontFamily: "Arial, sans-serif" }}>
                  Concrete
                </div>
              </div>
            </div>
            <div className="flex gap-[46px] items-center">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[rgba(255,255,255,0.59)] text-[13px] font-medium hover:text-white transition-colors whitespace-nowrap"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-[17px]">
            <a href="#" aria-label="Facebook" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="currentColor">
                <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.02H7.9v-2.91h2.54V9.81c0-2.52 1.49-3.91 3.77-3.91 1.1 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.77l-.44 2.91h-2.33V22C18.34 21.24 22 17.1 22 12.07z"/>
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="currentColor">
                <rect x="2" y="2" width="21" height="21" rx="6" ry="6" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12.5" cy="12.5" r="4.5" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="18" cy="7" r="1.2" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="28" height="21" viewBox="0 0 28 21" fill="currentColor">
                <path d="M26.8 3.3C26.5 2.1 25.6 1.2 24.4.9 22.3.3 14 .3 14 .3S5.7.3 3.6.9C2.4 1.2 1.5 2.1 1.2 3.3.6 5.4.6 10.5.6 10.5s0 5.1.6 7.2c.3 1.2 1.2 2.1 2.4 2.4C5.7 20.7 14 20.7 14 20.7s8.3 0 10.4-.6c1.2-.3 2.1-1.2 2.4-2.4.6-2.1.6-7.2.6-7.2s0-5.1-.6-7.2zM11.3 14.7V6.3l6.9 4.2-6.9 4.2z"/>
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white hover:text-[#ed1c24] transition-colors">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
