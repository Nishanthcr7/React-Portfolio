"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tag from "./Tag";
import { PROJECTS } from "@/lib/data";

interface ProjectModalProps {
  projectIndex: number | null;
  onClose: () => void;
}

export default function ProjectModal({ projectIndex, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const p = projectIndex !== null ? PROJECTS[projectIndex] : null;

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 0.84, 0.32, 1] }}
          className="fixed inset-0 bg-[#020203b8] backdrop-blur-[10px] z-[2000] flex items-center justify-center pointer-events-auto"
          onClick={onClose}
        >
          <a
            className="absolute top-[26px] right-[8vw] text-[13px] text-[var(--ink-dim)] cursor-pointer hover:text-[var(--ink)] transition-colors"
            onClick={onClose}
          >
            Close ✕
          </a>
          <motion.div
            initial={{ y: 24, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 0.84, 0.32, 1] }}
            className="w-[min(640px,88vw)] bg-[var(--panel)] border border-[var(--line-2)] rounded-[20px] p-[44px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-[var(--font-display)] text-[28px] font-bold">
              {p.title}
            </h3>
            <p className="text-[var(--ink-dim)] font-light mt-[16px] leading-[1.7] text-[15px]">
              {p.desc}
            </p>
            <div className="flex gap-[8px] flex-wrap mt-[20px]">
              {p.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="flex gap-[22px] mt-[26px] text-[13px]">
              <a
                href="https://github.com/Nishanthcr7"
                target="_blank"
                rel="noopener"
                className="text-[var(--ink-dim)] flex items-center gap-[6px] border-b border-transparent hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
              >
                View on GitHub ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
