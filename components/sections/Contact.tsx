"use client";

import MagneticButton from "../ui/MagneticButton";

export default function Contact() {
  return (
    <section id="contact" className="section bg-[var(--bg-2)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,108,255,.05),transparent_60%)] pointer-events-none" />

      <div className="relative z-[2] max-w-[680px]">
        <div className="eyebrow">Get In Touch</div>
        <h2 className="section-title">
          Ready to start
          <br />
          <span className="muted">your next project?</span>
        </h2>
        <p className="text-[var(--ink-dim)] font-light text-[17px] mt-[34px] leading-[1.8] max-w-[500px]">
          Whether you have a question or just want to say hi, I&apos;ll try my
          best to get back to you! I am currently open to new opportunities.
        </p>
        <div className="mt-[56px] flex flex-col items-start gap-[20px]">
          <a
            href="mailto:Nishanthr357@gmail.com"
            className="text-[var(--ink)] font-[var(--font-display)] font-semibold text-[clamp(24px,4vw,34px)] border-b-2 border-transparent hover:border-[var(--cyan)] hover:text-[var(--cyan)] transition-colors"
          >
            Nishanthr357@gmail.com
          </a>
          <a
            href="tel:+918220713745"
            className="text-[var(--ink-dim)] font-light text-[20px] hover:text-[var(--ink)] transition-colors"
          >
            +91 822 071 3745
          </a>
        </div>
      </div>
    </section>
  );
}
