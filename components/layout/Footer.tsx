"use client";

import MagneticButton from "../ui/MagneticButton";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative pt-[90px] px-[8vw] pb-[40px]">
      <div className="flex justify-between items-end flex-wrap gap-[30px] pb-[50px]">
        <a
          href="#contact"
          className="font-[var(--font-display)] font-bold text-[clamp(30px,5vw,64px)] tracking-[-0.02em] max-w-[640px] hover:text-[var(--cyan)] transition-colors leading-[1.1]"
        >
          Have a project in mind?
          <br />
          Let&apos;s talk &rarr;
        </a>
        <MagneticButton
          href="mailto:Nishanthr357@gmail.com"
          className="border border-[var(--line-2)] py-[16px] px-[30px] rounded-[100px] text-[14px] font-medium tracking-[.01em] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-white/5 transition-colors"
        >
          <span>Nishanthr357@gmail.com</span>
        </MagneticButton>
      </div>

      <div className="h-[1px] bg-[length:200%_100%] animate-[gradmove_6s_linear_infinite]" style={{ background: "linear-gradient(90deg, transparent, var(--color-blue), var(--color-purple), var(--color-cyan), transparent)" }} />

      <div className="flex justify-between items-center pt-[34px] flex-wrap gap-[20px]">
        <div className="text-[var(--ink-faint)] text-[12.5px]">
          © {year} Nishanth R. Designed & built with intent.
        </div>
        <div className="flex gap-[22px]">
          <a
            href="https://www.linkedin.com/in/nishanthr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] hover:text-[var(--ink)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Nishanthcr7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] hover:text-[var(--ink)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] hover:text-[var(--ink)] transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-faint)] text-[13px] hover:text-[var(--ink)] transition-colors"
          >
            Instagram
          </a>
        </div>
        <MagneticButton
          as="button"
          onClick={scrollToTop}
          className="w-[52px] h-[52px] rounded-full border border-[var(--line-2)] flex items-center justify-center transition-colors hover:border-[var(--cyan)]"
        >
          &uarr;
        </MagneticButton>
      </div>
    </footer>
  );
}
