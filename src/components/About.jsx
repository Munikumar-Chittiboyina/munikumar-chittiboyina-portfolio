import { useState } from "react";
import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import { aboutContent, academy, personalInfo, socialLinks } from "../data/portfolioData";

// Load portrait image safely if src/assets/about/profile.png exists
const profileImageModules = import.meta.glob("../assets/about/profile.png", {
  eager: true,
  import: "default",
});
const stackImage = profileImageModules["../assets/about/profile.png"] || "";

export default function About() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Decorative 4-point-star SVG — top right */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-8 h-8 md:w-12 md:h-12 fill-black opacity-30 animate-pulse absolute top-10 right-8 md:right-16 pointer-events-none"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      {/* Decorative 4-point-star SVG — bottom left */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{ animationDelay: "1s" }}
        className="w-6 h-6 md:w-10 md:h-10 fill-black opacity-30 animate-pulse absolute bottom-28 left-8 md:left-16 pointer-events-none"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      {/* Main content row */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start relative z-10">
        {/* Left: Lanyard ID badge dropping in once with a spring bounce */}
        <div className="w-full md:w-[350px] shrink-0 flex justify-center">
          <motion.div
            initial={{ y: -300, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: "spring", stiffness: 110, damping: 9, mass: 1.1 }}
            className="relative flex flex-col items-center w-full max-w-[280px]"
          >
            {/* Black lanyard string */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-3 h-40 bg-black z-0" />

            {/* Grey clip rectangle */}
            <div className="relative z-10 w-10 h-6 bg-gray-400 rounded-sm shadow-md -mb-2 border border-gray-500" />

            {/* Interactive 3D flip card wrapper */}
            <button
              type="button"
              aria-label="Flip ID card"
              aria-pressed={flipped}
              onClick={() => setFlipped((prev) => !prev)}
              className="relative z-10 w-full max-w-[280px] -rotate-3 hover:rotate-0 transition-transform duration-500 [perspective:1200px] focus:outline-none cursor-pointer text-left"
            >
              <div
                className="relative w-full aspect-[3/4] transition-transform duration-700 [transform-style:preserve-3d]"
                style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
              >
                {/* FRONT face: dark ID badge with cutout slot and portrait */}
                <div
                  className={`absolute inset-0 [backface-visibility:hidden] bg-gray-900 rounded-2xl p-3 shadow-2xl flex flex-col ${
                    flipped ? "pointer-events-none" : ""
                  }`}
                >
                  {/* Top cutout slot */}
                  <div className="w-12 h-2 bg-gray-800 rounded-full mx-auto mb-3 border border-gray-700 shrink-0" />

                  {/* Portrait image filling the front face */}
                  <div className="flex-1 w-full rounded-xl overflow-hidden bg-gray-800">
                    {stackImage ? (
                      <img
                        src={stackImage}
                        alt={`${personalInfo.name} — ${personalInfo.title}, ${academy.name} student`}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={`${personalInfo.name} — ${personalInfo.title}, ${academy.name} student`}
                        className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-b from-gray-800 to-gray-950"
                      >
                        <span className="w-20 h-20 rounded-full bg-[#ff2a2a] text-white text-3xl font-black flex items-center justify-center mb-3 shadow-lg">
                          {personalInfo.name.charAt(0)}
                        </span>
                        <span className="text-white font-bold text-sm">{personalInfo.name}</span>
                        <span className="text-gray-400 text-xs mt-1">{personalInfo.title}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* BACK face: visiting card with contact info and QR code */}
                <div
                  className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden bg-gradient-to-br from-[#141414] to-[#1f1f1f] shadow-2xl flex flex-col text-white text-left ${
                    !flipped ? "pointer-events-none" : ""
                  }`}
                >
                  {/* 6px red top accent bar */}
                  <div className="h-[6px] w-full bg-[#ff2a2a] shrink-0" />

                  <div className="p-5 flex-1 flex flex-col justify-between min-h-0">
                    {/* Brand name & title */}
                    <div>
                      <h3 className="text-xl font-black leading-tight text-white">
                        {personalInfo.brandName}
                        <span className="text-[#ff2a2a]">.</span>
                      </h3>
                      {personalInfo.title && (
                        <p className="text-xs uppercase tracking-widest text-red-400 mt-1 font-semibold">
                          {personalInfo.title}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-white/10 my-2" />

                    {/* Contact & social rows */}
                    <div className="space-y-1.5 text-xs text-white/85">
                      {personalInfo.emails.primary && (
                        <a
                          href={`mailto:${personalInfo.emails.primary}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 hover:text-white transition-colors min-w-0"
                        >
                          <svg
                            className="w-4 h-4 text-red-400 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="truncate">{personalInfo.emails.primary}</span>
                        </a>
                      )}

                      {personalInfo.phone && (
                        <a
                          href={`tel:${personalInfo.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 hover:text-white transition-colors"
                        >
                          <svg
                            className="w-4 h-4 text-red-400 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                          <span>{personalInfo.phone}</span>
                        </a>
                      )}

                      {personalInfo.location && (
                        <div className="flex items-center gap-2">
                          <svg
                            className="w-4 h-4 text-red-400 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          <span className="truncate">{personalInfo.location}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-4 pt-0.5">
                        {socialLinks.linkedin && (
                          <a
                            href={socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1.5 hover:text-white transition-colors"
                          >
                            <svg
                              className="w-4 h-4 text-red-400 fill-current shrink-0"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                            </svg>
                            <span>LinkedIn</span>
                          </a>
                        )}

                        {socialLinks.github && (
                          <a
                            href={socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1.5 hover:text-white transition-colors"
                          >
                            <svg
                              className="w-4 h-4 text-red-400 fill-current shrink-0"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
                            </svg>
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Bottom QR code box + Scan to connect caption */}
                    <div className="flex items-center gap-3 pt-2">
                      <div className="bg-white rounded-lg p-2 shrink-0">
                        <QRCode
                          value={
                            socialLinks.linkedin ||
                            `mailto:${personalInfo.emails.primary}`
                          }
                          size={76}
                        />
                      </div>
                      <span className="text-[10px] text-white/60 leading-snug">
                        Scan to connect
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </button>

            {/* Flip hint below the card */}
            <p className="text-xs font-bold text-black/60 mt-4">
              Tap the card to flip ↻
            </p>
          </motion.div>
        </div>

        {/* Right: Heading and bio */}
        <div data-aos="fade-left" className="flex-1 space-y-6">
          <h2 className="text-4xl md:text-5xl font-black text-black">
            {aboutContent.heading}
          </h2>
          <p
            className="text-lg font-bold leading-relaxed text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />
        </div>
      </div>

      {/* White torn-paper SVG divider along the bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-16 md:h-24 fill-white block"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
}
