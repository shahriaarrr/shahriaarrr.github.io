"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  amount = 0.18,
}) {
  const reducedMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (reducedMotion || !element || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: amount },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [amount, reducedMotion]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
      animate={
        reducedMotion || isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 26, scale: 0.985 }
      }
      transition={{
        type: "spring",
        bounce: 0,
        duration: 0.48,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
