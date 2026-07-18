"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  as?: "button" | "a" | "div";
  download?: string;
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  as = "button",
  download,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.4;
    setPosition({ x, y });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`magnetic ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    if (href.startsWith("http") || download) {
      return (
        <a href={href} download={download} target={target} rel={rel} onClick={onClick}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  if (as === "div") {
    return <div onClick={onClick as any}>{inner}</div>;
  }

  return (
    <button onClick={onClick as any} className="p-0 border-none bg-transparent">
      {inner}
    </button>
  );
}
