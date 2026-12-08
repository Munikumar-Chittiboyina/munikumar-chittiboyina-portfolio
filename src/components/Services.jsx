import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { skillsContent } from "../data/portfolioData";

const desktopPath =
  "M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200";
const mobilePath = "M 2,0 L 2,100";

const cardLayouts = [
  {
    position: "md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6",
    aosType: "fade-left",
    aosDelay: 100,
  },
  {
    position: "md:absolute md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6",
    aosType: "fade-right",
    aosDelay: 200,
  },
  {
    position: "md:absolute md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3",
    aosType: "fade-left",
    aosDelay: 300,
  },
  {
    position: "md:absolute md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3",
    aosType: "fade-right",
    aosDelay: 400,
  },
];

// Hanging process tag card that highlights red as the scroll-drawn line passes it
function TagCard({
  number,
  title,
  text,
  className,
  aosDelay,
  aosType,
  pathLength,
  containerRef,
}) {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, "change", (latest) => {
    if (!containerRef.current || !cardRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const cardRect = cardRef.current.getBoundingClientRect();
    const cardTopRelative = cardRect.top - containerRect.top;
    const lineTipY = latest * containerRect.height;
    setIsActive(lineTipY >= cardTopRelative + 50);
  });

  return (
    <div
      ref={cardRef}
      data-aos={aosType}
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 transition-colors duration-700 ${
        isActive
          ? "bg-[#ff2a2a] shadow-[0_20px_50px_rgba(255,42,42,0.4)]"
          : "bg-white shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-gray-100"
      } ${className}`}
    >
      {/* Small punched hole circle at the top */}
      <div
        className={`w-4 h-4 rounded-full mx-auto mt-2 transition-colors duration-700 ${
          isActive
            ? "bg-red-900/40 border border-red-300/40"
            : "bg-gray-200 border border-gray-300"
        }`}
      />

      {/* Inner rounded panel */}
      <div
        className={`rounded-[1.5rem] mt-8 p-8 min-h-[220px] transition-colors duration-700 ${
          isActive ? "bg-red-700/50 text-white" : "bg-[#f4f4f4] text-gray-900"
        }`}
      >
        <span
          className={`block text-3xl font-serif italic font-bold mb-3 transition-colors duration-700 ${
            isActive ? "text-red-100" : "text-gray-400"
          }`}
        >
          {number}
        </span>
        <h3 className="text-2xl font-black mb-2">{title}</h3>
        <p
          className={`text-sm leading-relaxed transition-colors duration-700 ${
            isActive ? "text-red-50" : "text-gray-600"
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1350px]">
        {/* Header block */}
        <div
          data-aos="fade-up"
          className="mb-14 md:mb-0 md:absolute md:top-10 md:left-0 md:w-[450px] z-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 border border-red-200 text-xs font-semibold uppercase tracking-widest text-[#ff2a2a] mb-4">
            {skillsContent.badge}
          </span>

          <h2 className="relative text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-gray-900">
            {skillsContent.heading}
            {/* Small hand-drawn arrow SVG at bottom right */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="w-6 h-6 inline-block ml-2 -mb-1 text-[#ff2a2a]"
            >
              <path d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10" />
            </svg>
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-4 leading-relaxed">
            {skillsContent.description}
          </p>
        </div>

        {/* Desktop winding dashed path */}
        <svg
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
        >
          <defs>
            <mask id="path-mask">
              <motion.path
                d={desktopPath}
                fill="none"
                stroke="white"
                strokeWidth="20"
                style={{ pathLength }}
              />
            </mask>
          </defs>
          {/* Faint guide path */}
          <path
            d={desktopPath}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          {/* Real dashed path revealed by scroll mask */}
          <path
            d={desktopPath}
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
          />
        </svg>

        {/* Cards wrapper + mobile vertical SVG */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10">
          {/* Mobile vertical dashed path */}
          <svg
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0"
          >
            <defs>
              <mask id="path-mask-mobile">
                <motion.path
                  d={mobilePath}
                  fill="none"
                  stroke="white"
                  strokeWidth="10"
                  vectorEffect="non-scaling-stroke"
                  style={{ pathLength }}
                />
              </mask>
            </defs>
            <path
              d={mobilePath}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={mobilePath}
              fill="none"
              stroke="black"
              strokeWidth="2"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              mask="url(#path-mask-mobile)"
            />
          </svg>

          {skillsContent.cards.map((card, index) => {
            const layout = cardLayouts[index] || {
              position: "",
              aosType: "fade-up",
              aosDelay: (index + 1) * 100,
            };

            return (
              <TagCard
                key={card.number}
                number={card.number}
                title={card.title}
                text={card.text}
                className={`relative z-10 ${layout.position}`}
                aosType={layout.aosType}
                aosDelay={layout.aosDelay}
                pathLength={pathLength}
                containerRef={containerRef}
              />
            );
          })}
        </div>

        {/* Handwritten Caveat end note */}
        <p className="hidden md:block absolute top-[1250px] left-[60%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6 z-10">
          {skillsContent.endText}
        </p>
      </div>
    </section>
  );
}
