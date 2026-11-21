"use client";
import { useEffect, useRef, type ReactNode } from "react";

let obs: IntersectionObserver | null = null;
function observer() {
  if (!obs) {
    obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("vis");
          e.target.querySelectorAll(".rv").forEach((c) => c.classList.add("vis"));
          obs?.unobserve(e.target);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );
  }
  return obs;
}

export default function Reveal({ children, className = "", stagger = false, id }: { children: ReactNode; className?: string; stagger?: boolean; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = observer();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return <div id={id} ref={ref} className={`rv ${stagger ? "stg" : ""} ${className}`}>{children}</div>;
}
