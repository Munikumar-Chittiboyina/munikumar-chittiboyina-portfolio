import { projects, socialLinks } from "../data/portfolioData";

// Inline SVG icon for GitHub links
function GitHubIcon({ className = "w-4 h-4 fill-current" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

// Inline SVG icon for external live demo links
function ExternalLinkIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

// Individual project card with 1px gradient border
function ProjectCard({ project, aosDelay }) {
  const hasDemo = Boolean(project.links?.demo && project.links.demo.trim() !== "");

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`p-[1px] rounded-2xl transition-all duration-300 ${
        project.isFlagship
          ? "bg-gradient-to-r from-red-500/50 via-white/10 to-red-500/30 hover:from-red-500 hover:via-red-400/30 hover:to-red-500/70 shadow-[0_0_40px_rgba(255,42,42,0.12)]"
          : "bg-white/10 hover:bg-white/20"
      }`}
    >
      <article className="rounded-2xl p-6 md:p-8 backdrop-blur-md bg-[#0f0f0f]/90 space-y-5">
        {/* Optional flagship/status badge pill */}
        {project.badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 uppercase tracking-widest text-xs font-bold">
            {project.badge}
          </span>
        )}

        {/* Number + Title */}
        <div className="flex items-baseline gap-4">
          <span className="text-5xl font-serif italic font-black text-white/10 leading-none select-none shrink-0">
            {project.number}
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-white">
            {project.title}
          </h3>
        </div>

        {/* Project description */}
        <p className="text-white/60 text-sm md:text-base leading-relaxed">
          {project.description}
        </p>

        {/* Tech stack pills */}
        <div className="flex flex-wrap gap-2">
          {project.techTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80 hover:bg-[#ff2a2a] hover:text-white hover:border-[#ff2a2a] transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action buttons: optional GitHub + Live Demo / Demo Coming Soon */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-bold transition-colors"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          )}

          {hasDemo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff2a2a] hover:bg-[#e02020] text-white text-xs font-bold transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLinkIcon />
            </a>
          ) : (
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-disabled="true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-bold cursor-not-allowed"
            >
              Demo Coming Soon
            </a>
          )}
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0a0a0a] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] pt-24 pb-32 px-6 md:px-12"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div
          data-aos="fade-up"
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-[#ff2a2a]">
            Featured Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">
            Work that speaks for itself
          </h2>
          <p className="text-white/50 text-sm md:text-base">
            Full-stack Java, Spring Boot, and e-commerce web applications built with clean code and real-world workflows.
          </p>
        </div>

        {/* Project cards list */}
        <div className="flex flex-col gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              aosDelay={(index + 1) * 100}
            />
          ))}
        </div>

        {/* Bottom centered GitHub repositories pill */}
        {socialLinks.github && (
          <div data-aos="fade-up" className="mt-14 flex justify-center">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 border border-white/15 hover:border-[#ff2a2a] hover:bg-[#ff2a2a]/10 text-white text-sm font-bold transition-all duration-300"
            >
              <GitHubIcon className="w-5 h-5 fill-current" />
              <span>Explore All My Repositories</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
