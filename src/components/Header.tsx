"use client";
import { useState } from "react";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "PRODUCTS", href: "/products" },
  { label: "DESIGN RANGE", href: "/#scope" },
  { label: "ABOUT US", href: "/#about" },
  { label: "CONTACT", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 md:px-6 py-0 h-[70px]">
        {/* Mobile: hamburger left */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>

        {/* Logo */}
        <a href="/" className="flex items-center lg:pl-4">
          <div className="relative leading-none">
            <span className="text-[#ed1c24] font-bold text-[28px] lg:text-3xl tracking-tight" style={{ fontFamily: "Arial, sans-serif" }}>
              Mughal
            </span>
            <span className="text-[#ed1c24] text-[9px] font-bold align-super ml-0.5">TM</span>
            <div className="text-gray-600 text-[13px] font-medium ml-11 -mt-1" style={{ fontFamily: "Arial, sans-serif" }}>
              Concrete
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#231f20] text-[13px] font-medium hover:text-[#ed1c24] transition-colors whitespace-nowrap"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop right icons */}
        <div className="hidden lg:flex items-center">
          <button className="bg-[#dcdcde] flex items-center justify-center w-[70px] h-[70px] hover:bg-gray-300 transition-colors">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="9.5" cy="9.5" r="7" stroke="#231f20" strokeWidth="2"/>
              <line x1="14.8" y1="15.2" x2="20" y2="20" stroke="#231f20" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <a href="/contact" className="bg-[#ed1c24] flex items-center justify-center w-[70px] h-[70px] hover:bg-[#c8151c] transition-colors">
            <span className="text-white text-[11px] font-bold uppercase" style={{ fontFamily: "Arial, sans-serif" }}>
              Contact
            </span>
          </a>
        </div>

        {/* Mobile: search icon right */}
        <button className="lg:hidden flex items-center justify-center p-2" aria-label="Search">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="9.5" cy="9.5" r="7" stroke="#231f20" strokeWidth="2"/>
            <line x1="14.8" y1="15.2" x2="20" y2="20" stroke="#231f20" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4 shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#231f20] text-[14px] font-medium hover:text-[#ed1c24] transition-colors py-1 border-b border-gray-100 last:border-0"
              style={{ fontFamily: "Arial, sans-serif" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/contact"
            className="mt-2 bg-[#ed1c24] text-white text-[14px] font-bold text-center py-3 hover:bg-[#c8151c] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            CONTACT
          </a>
        </div>
      )}
    </header>
  );
}
