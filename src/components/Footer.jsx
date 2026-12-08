import {
  personalInfo,
  socialLinks,
  footerContent,
  academy,
} from "../data/portfolioData";

const currentYear = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">
      {/* Top row: taglines, credential + View Work, availability + year */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1: Footer taglines */}
        <div className="flex flex-col space-y-1.5">
          {footerContent.taglines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* Column 2: Credential & View Work anchor */}
        <div className="flex flex-col md:items-center space-y-1.5">
          <p>{footerContent.credential}</p>
          <a
            href="#projects"
            className="underline underline-offset-4 hover:text-white transition-colors w-fit"
          >
            View Work
          </a>
        </div>

        {/* Column 3: Availability & current year */}
        <div className="flex flex-col md:items-end space-y-1.5">
          <p>Available for opportunities</p>
          <p>{currentYear}</p>
        </div>
      </div>

      {/* Middle: Oversized lowercase brand name */}
      <div className="py-20 md:py-24 overflow-hidden">
        <h2 className="text-[18vw] md:text-[16vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] text-center">
          {personalInfo.brandName.toLowerCase()}
        </h2>
      </div>

      {/* Bottom row: Contact + copyright + academy credit, email + social icons, GitHub CTA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
        {/* Column 1: Contact link, copyright, TAP Academy credit */}
        <div className="flex flex-col space-y-2">
          <a
            href="#contact"
            className="underline underline-offset-4 hover:text-white transition-colors w-fit"
          >
            Contact
          </a>
          <p className="text-white/60 text-[10px]">{footerContent.copyright}</p>
          <p className="text-white/60 text-[10px]">
            Trained at{" "}
            <a
              href={academy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              {academy.name}
            </a>
          </p>
        </div>

        {/* Column 2: Primary email & social icon links */}
        <div className="flex flex-col md:items-center space-y-3">
          <a
            href={`mailto:${personalInfo.emails.primary}`}
            className="underline underline-offset-4 hover:text-white transition-colors break-all"
          >
            {personalInfo.emails.primary}
          </a>

          <div className="flex items-center gap-4">
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[#d4d4d4] hover:text-white transition-colors"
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
                className="text-[#d4d4d4] hover:text-white transition-colors"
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
                className="text-[#d4d4d4] hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Column 3: Explore My GitHub link */}
        <div className="flex flex-col md:items-end">
          {socialLinks.github && (
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors w-fit"
            >
              Explore My GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
