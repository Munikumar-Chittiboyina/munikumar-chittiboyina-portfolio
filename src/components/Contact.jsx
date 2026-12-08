import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { emailjsConfig, personalInfo, socialLinks } from "../data/portfolioData";

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  // Parallax motion for the giant background "Contact" label
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    const formEl = formRef.current;
    const firstName = formEl?.querySelector("#firstName")?.value.trim() || "";
    const lastName = formEl?.querySelector("#lastName")?.value.trim() || "";
    const email = formEl?.querySelector("#email")?.value.trim() || "";
    const message = formEl?.querySelector("#message")?.value.trim() || "";

    if (!firstName || !email || !message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      Boolean(serviceId && templateId && publicKey) &&
      serviceId !== "YOUR_EMAILJS_SERVICE_ID" &&
      templateId !== "YOUR_EMAILJS_TEMPLATE_ID" &&
      publicKey !== "YOUR_EMAILJS_PUBLIC_KEY";

    if (!isConfigured) {
      const fullName = `${firstName} ${lastName}`.trim();
      window.open(
        `mailto:${personalInfo.emails.primary}?subject=${encodeURIComponent(
          `Portfolio Contact from ${fullName}`
        )}&body=${encodeURIComponent(
          `From: ${fullName}\nEmail: ${email}\n\n${message}`
        )}`,
        "_blank"
      );
      setStatus("success");
      formEl.reset();
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, formEl, publicKey);
      setStatus("success");
      formEl.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end justify-end pt-32 border-t border-gray-900"
    >
      {/* Parallax giant background text */}
      <motion.div
        style={{ y }}
        aria-hidden="true"
        className="absolute top-12 left-0 w-full pointer-events-none z-0 flex justify-center overflow-hidden"
      >
        <div
          style={{ fontFamily: "'Impact','Arial Black',sans-serif" }}
          className="text-[25vw] leading-[0.75] font-black uppercase tracking-tighter select-none scale-y-[1.6] origin-top text-white/10"
        >
          Contact
        </div>
      </motion.div>

      {/* Right-aligned red contact card */}
      <div
        data-aos="fade-up"
        className="relative z-10 bg-[#ff2a2a] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 text-white"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            Reach Me
          </span>

          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/40 bg-black/20 hover:bg-black/40 text-xs font-semibold text-white transition-colors"
            >
              DM on Instagram
            </a>
          )}
        </div>

        {/* Contact form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-12"
        >
          {/* Two columns on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left column: underline inputs matching EmailJS template variables */}
            <div className="flex flex-col gap-8">
              <input
                id="firstName"
                name="first_name"
                type="text"
                required
                aria-label="First Name"
                placeholder="First Name *"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />

              <input
                id="lastName"
                name="last_name"
                type="text"
                aria-label="Last Name"
                placeholder="Last Name"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />

              <input
                id="email"
                name="user_email"
                type="email"
                required
                aria-label="Email Address"
                placeholder="Email Address *"
                className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />
            </div>

            {/* Right column: message textarea */}
            <div className="flex flex-col">
              <textarea
                id="message"
                name="message"
                required
                aria-label="Message"
                placeholder="Your Message *"
                className="w-full h-full min-h-[120px] resize-none bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:border-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Bottom row: permission checkbox, response note, urgent mailto, submit button */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-2">
            <div className="space-y-4 max-w-md">
              <label className="flex items-start gap-3 text-xs text-white/95 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 w-4 h-4 accent-black rounded cursor-pointer shrink-0"
                />
                <span>
                  I give permission to use my details to reply to this inquiry.
                </span>
              </label>

              <p className="text-xs text-white/85 leading-relaxed">
                Your message will be sent directly to my inbox. I typically
                respond within 24-48 hours.
              </p>

              <p className="text-xs text-white/95">
                Urgent? Email directly at{" "}
                <a
                  href={`mailto:${personalInfo.emails.primary}`}
                  className="underline underline-offset-4 font-bold hover:text-black transition-colors break-all"
                >
                  {personalInfo.emails.primary}
                </a>
              </p>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className={`group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border text-sm font-bold transition-all duration-300 shrink-0 ${
                status === "sending"
                  ? "bg-white/20 border-white/40 text-white/80 cursor-wait"
                  : status === "success"
                    ? "bg-emerald-600 border-emerald-400 text-white"
                    : status === "error"
                      ? "bg-red-950 border-red-900 text-white"
                      : "bg-transparent border-white text-white hover:bg-white hover:text-[#ff2a2a] cursor-pointer"
              }`}
            >
              {status === "sending" && (
                <>
                  <svg
                    className="w-4 h-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              )}

              {status === "success" && <span>Sent Successfully ✓</span>}

              {status === "error" && <span>Failed — Try Again</span>}

              {status === "idle" && (
                <>
                  <span>Send Message</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
