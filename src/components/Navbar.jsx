import { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolioData";

// Top-level navigation section names
const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track window scroll position to adjust navbar padding and contrast
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hireMeMailto = `mailto:${personalInfo.emails.primary}?subject=Hiring Inquiry – Portfolio&body=Hello ${personalInfo.name},%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,`;

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? "bg-[#ff2a2a] py-2.5 md:py-4 shadow-lg"
          : isScrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-2.5 md:py-4"
            : "bg-gradient-to-b from-black/55 to-transparent md:bg-none py-2.5 md:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center gap-3">
        {/* Left: Brand logo scaled cleanly on mobile so it fits from 320px upward */}
        <a
          href="#"
          className="text-white text-base sm:text-xl lg:text-2xl font-black tracking-tight whitespace-nowrap truncate min-w-0"
        >
          {personalInfo.brandName}
          <span className={isOpen ? "text-black" : "text-[#ff2a2a]"}>.</span>
        </a>

        {/* Centre: Desktop navigation links */}
        <div className="hidden lg:flex items-center space-x-8 text-base">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="group relative text-white/80 hover:text-white font-medium transition-colors whitespace-nowrap"
            >
              {link}
              <span className="absolute -bottom-1 left-0 h-0.5 bg-red-500 w-0 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Right: Desktop Hire Me pill button */}
        <div className="hidden lg:block shrink-0">
          <a
            href={hireMeMailto}
            className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-base font-semibold backdrop-blur-md hover:bg-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.35)] transition-all duration-300 whitespace-nowrap"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile/Tablet hamburger toggle button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="lg:hidden shrink-0 inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 text-white focus:outline-none cursor-pointer"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile/Tablet dropdown menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#ff2a2a] shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 sm:px-6 py-4 flex flex-col space-y-3">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-white font-bold text-lg pb-2 border-b border-white/20 hover:text-black transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href={hireMeMailto}
            onClick={() => setIsOpen(false)}
            className="w-full text-center mt-2 py-3 rounded-full bg-white text-[#ff2a2a] font-bold hover:bg-neutral-100 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
