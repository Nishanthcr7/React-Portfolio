"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on desktop/non-touch devices
    if (window.innerWidth <= 900) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
    };

    window.addEventListener("mousemove", onMouseMove);

    const updateRing = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
    };

    gsap.ticker.add(updateRing);

    const handleHoverIn = () => {
      cursor.classList.add("hover");
      ring.classList.add("hover");
    };
    const handleHoverOut = () => {
      cursor.classList.remove("hover");
      ring.classList.remove("hover");
    };

    const addHoverListeners = () => {
      document
        .querySelectorAll("a, button, .magnetic, input, textarea")
        .forEach((el) => {
          el.addEventListener("mouseenter", handleHoverIn);
          el.addEventListener("mouseleave", handleHoverOut);
        });
    };

    // Use MutationObserver to re-attach listeners when elements are added
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    addHoverListeners();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      gsap.ticker.remove(updateRing);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
