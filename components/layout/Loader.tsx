"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let lp = 0;
    const interval = setInterval(() => {
      lp += Math.random() * 18;
      if (lp >= 100) {
        lp = 100;
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          setTimeout(onFinish, 700); // Wait for exit animation
        }, 150);
      }
      setProgress(lp);
    }, 110);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="fixed inset-0 z-[10000] bg-[#050505] flex flex-col items-center justify-center gap-[18px]"
        >
          <div className="font-[var(--font-display)] font-bold text-[15px] tracking-[.3em] text-[var(--ink-faint)] uppercase">
            Nishanth R
          </div>
          <div className="w-[220px] h-[1px] bg-[var(--line)] relative overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-[var(--grad)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-[12px] text-[var(--ink-faint)] tabular-nums">
            {Math.floor(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
