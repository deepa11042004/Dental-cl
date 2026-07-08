"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  className?: string;
  delay?: number;
}

export default function AnimatedCounter({
  from = 0,
  to,
  duration = 2,
  className = "",
  delay = 0,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(from);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (hasStarted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
          const timer = setTimeout(() => {
            let current = from;
            const increment = (to - from) / (duration * 60);
            const interval = setInterval(() => {
              current += increment;
              if (current >= to) {
                setCount(to);
                clearInterval(interval);
              } else {
                setCount(Math.floor(current));
              }
            }, 16);

            return () => clearInterval(interval);
          }, delay);

          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted, from, to, duration, delay]);

  return (
    <span ref={elementRef} className={className}>
      {count.toLocaleString()}
    </span>
  );
}
