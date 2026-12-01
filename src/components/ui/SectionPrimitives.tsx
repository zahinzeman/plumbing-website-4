"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function SectionTag({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-block rounded-[10px] px-[8px] py-[6px] font-mc-body text-[16px] leading-[20.8px] font-medium tracking-[-0.48px] ${
        dark
          ? "bg-[#1A3127] text-[#F3F3F3]"
          : "bg-[#F3F3F3] text-[#061D13]"
      }`}
    >
      {children}
    </span>
  );
}

interface RevealBoxProps {
  children: React.ReactNode;
  className?: string;
  x?: number;
  y?: number;
  rotateX?: number;
  delay?: number;
}

export function RevealBox({
  children,
  className = "",
  x = 0,
  y = 60,
  rotateX = 0,
  delay = 0,
}: RevealBoxProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        x,
        y,
        rotateX,
        transformPerspective: rotateX ? 1200 : undefined,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 20,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
