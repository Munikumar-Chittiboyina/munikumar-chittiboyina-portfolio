import { internshipsList } from "../data/portfolioData";

// Individual internship card component
function InternshipCard({ intern, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 150}
      className="bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top row: duration + Internship mini badge */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
            {intern.duration}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-white shrink-0">
            Internship
          </span>
        </div>

        {/* Role & organization */}
        <h3 className="text-2xl font-black text-white leading-tight">
          {intern.role}
        </h3>
        <p className="text-xs font-bold uppercase tracking-widest text-red-200 mt-1.5 mb-6">
          {intern.organization}
        </p>

        {/* Bulleted skills gained */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
            Skills Gained:
          </p>
          <ul className="space-y-1.5 text-sm text-white/90 list-disc list-inside">
            {intern.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom technologies row */}
      <div className="pt-5 border-t border-white/10">
        <p className="text-[11px] font-bold uppercase tracking-wider text-white/70 mb-2.5">
          Technologies:
        </p>
        <div className="flex flex-wrap gap-2">
          {intern.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-black/30 border border-white/10 font-mono text-xs text-white/90"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Internships() {
  return (
    <section
      id="internships"
      className="bg-[#ff2a2a] pt-24 pb-32 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Top torn-paper SVG divider flowing from the dark Projects section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-12 md:h-20 fill-[#0a0a0a] block rotate-180 -translate-y-[1px]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      {/* Decorative pulsing black star SVG — bottom left */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-10 h-10 md:w-14 md:h-14 fill-black opacity-20 animate-pulse absolute bottom-10 left-8 md:left-16 pointer-events-none"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      {/* Centered section header */}
      <div
        data-aos="fade-up"
        className="text-center max-w-2xl mx-auto mb-16 space-y-4 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-black uppercase text-black">
          Work Experience
        </h2>
        <p className="text-red-100 text-sm md:text-base font-medium">
          Practical internship experience in Java programming, full-stack web development, and database integration.
        </p>
      </div>

      {/* Internship cards grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 relative z-10">
        {internshipsList.map((intern, index) => (
          <InternshipCard
            key={`${intern.organization}-${intern.duration}`}
            intern={intern}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
