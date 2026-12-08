import { useRef, useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { heroContent, socialLinks } from "../data/portfolioData";

// Load hero video and poster safely if present in src/assets
const heroVideoModules = import.meta.glob("../assets/hero/hero.mp4", {
  eager: true,
  import: "default",
});
const heroPosterModules = import.meta.glob("../assets/about/profile.png", {
  eager: true,
  import: "default",
});
const heroVideo = heroVideoModules["../assets/hero/hero.mp4"] || "";
const heroPoster = heroPosterModules["../assets/about/profile.png"] || "";

function SocialIcons({ className = "" }) {
  return (
    <>
      {socialLinks.github && (
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={className}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>
      )}

      {socialLinks.linkedin && (
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={className}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
          </svg>
        </a>
      )}

      {socialLinks.instagram && (
        <a
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={className}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
          </svg>
        </a>
      )}
    </>
  );
}

export default function Hero() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize AOS once and refresh after images finish loading
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out" });

    const handleLoad = () => {
      AOS.refresh();
    };

    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  // Play or pause the hero video on demand without autoplay
  const toggleVideo = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !heroVideo) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen md:h-screen overflow-hidden bg-[#ff2a2a] pt-16 md:pt-0 flex flex-col md:block"
    >
      {/* Background video fitted with object-contain; starts below mobile navbar and fills desktop */}
      <video
        ref={videoRef}
        className="relative w-full aspect-video object-contain object-top md:aspect-auto md:absolute md:inset-0 md:h-full md:object-right z-0"
        playsInline
        poster={heroPoster || undefined}
        onEnded={() => setIsPlaying(false)}
      >
        {heroVideo && <source src={heroVideo} type="video/mp4" />}
      </video>

      {/* Left-to-right readability gradient overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

      {/* Left floating social bar for large screens */}
      <div className="hidden lg:flex flex-col gap-6 fixed left-6 top-1/2 -translate-y-1/2 z-50 mix-blend-difference">
        <SocialIcons className="text-white/60 hover:text-white hover:scale-125 transition-all duration-300" />
      </div>

      {/* Main hero content container */}
      <div className="relative z-20 md:absolute md:inset-0 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-6 pb-12 md:pt-0 md:pb-[8%] flex-1 flex flex-col md:flex-row justify-end md:justify-between items-start md:items-end gap-6 md:gap-8">
        {/* Left block: mobile socials, headline, subtitle, and action pills */}
        <div className="max-w-2xl space-y-5">
          {/* Inline social icons on mobile/tablet */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:hidden flex items-center gap-5"
          >
            <SocialIcons className="text-white/80 hover:text-white hover:scale-125 transition-all duration-300" />
          </div>

          <h1
            data-aos="fade-up"
            className="text-white text-3xl md:text-5xl font-bold leading-tight"
          >
            {heroContent.greeting}, <br />
            <span className="text-black">{heroContent.titleHighlight}</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white text-sm md:text-lg font-semibold max-w-md leading-relaxed"
          >
            {heroContent.subtitle}
          </p>

          {/* Primary, Secondary, and optional Resume pill buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="px-6 py-3 rounded-full bg-white text-black text-sm font-bold hover:scale-105 transition-transform duration-300"
            >
              {heroContent.ctaPrimary.text}
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="px-6 py-3 rounded-full bg-black/40 border border-white text-white text-sm font-semibold backdrop-blur-md hover:bg-black/60 transition-colors"
            >
              {heroContent.ctaSecondary.text}
            </a>

            {heroContent.ctaResume && heroContent.ctaResume.href && (
              <a
                href={heroContent.ctaResume.href}
                download={heroContent.ctaResume.href.split("/").pop()}
                className="px-6 py-3 rounded-full bg-transparent border border-white/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>{heroContent.ctaResume.text}</span>
              </a>
            )}
          </div>
        </div>

        {/* Right block: Play Reel video control */}
        <div
          data-aos="zoom-in"
          data-aos-delay="600"
          className="flex flex-col items-center"
        >
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={isPlaying ? "Pause Reel" : "Play Reel"}
            className="group flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <span className="w-12 h-12 md:w-20 md:h-20 rounded-full border border-white/30 bg-black/20 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#ff2a2a] group-hover:shadow-[0_0_25px_rgba(255,42,42,0.85)]">
              {isPlaying ? (
                <svg
                  className="w-5 h-5 md:w-7 md:h-7 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 md:w-7 md:h-7 fill-current ml-0.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </span>
            <span className="mt-2 text-[10px] md:text-xs font-semibold uppercase tracking-widest text-white">
              {isPlaying ? "Pause" : "Play Reel"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom-centre bouncing down-arrow scroll indicator */}
      <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce pointer-events-none text-white">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
