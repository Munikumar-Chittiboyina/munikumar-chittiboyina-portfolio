import { useRef, useState } from "react";
import { introVideo } from "../data/portfolioData";

export default function IntroVideo() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Sync custom Play/Pause button with the video element
  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
    }
  };

  return (
    <section
      id="intro-video"
      className="bg-[#0a0a0a] text-white py-20 md:py-28 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Subtle ambient red glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-96 h-96 bg-[#ff2a2a]/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        {/* Centered heading and short developer description */}
        <div
          data-aos="fade-up"
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-[#ff2a2a]">
            {introVideo.badge}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {introVideo.heading}
          </h2>
          <p className="text-white/70 text-sm md:text-base leading-relaxed">
            {introVideo.description}
          </p>
        </div>

        {/* Modern responsive video card with controls and play/pause toggle */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="rounded-3xl p-[1px] bg-gradient-to-r from-[#ff2a2a]/50 via-white/15 to-[#ff2a2a]/30 shadow-[0_0_50px_rgba(255,42,42,0.15)]"
        >
          <div className="rounded-3xl bg-[#111111] p-3 sm:p-5 space-y-4">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-contain"
              >
                <source src={introVideo.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Bottom bar with playback status and custom Play/Pause button */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-2 pb-1">
              <div className="flex items-center gap-2 text-xs font-mono text-white/60">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? "bg-emerald-400 animate-pulse" : "bg-[#ff2a2a]"
                  }`}
                />
                <span>{isPlaying ? "Playing introduction" : "Ready to play"}</span>
              </div>

              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? "Pause introduction video" : "Play introduction video"}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff2a2a] hover:bg-[#e02020] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
