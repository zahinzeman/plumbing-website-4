"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

interface MasterCareButtonProps {
  label: string;
  href: string;
  variant?: "lime" | "dark" | "yellow";
  className?: string;
}

export function MasterCareButton({
  label,
  href,
  variant = "lime",
  className = "",
}: MasterCareButtonProps) {
  const prefersReduced = useReducedMotion();
  const isExternalOrHash =
    href.startsWith("#") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("http");

  const bgClass =
    variant === "lime"
      ? "bg-[#DFFFA3] text-[#061D13]"
      : variant === "dark"
        ? "bg-[#1A3127] text-white"
        : "bg-[#FFDE26] text-[#061D13]";

  const circleClass =
    variant === "lime"
      ? "bg-[#061D13] text-[#DFFFA3]"
      : "bg-[#DFFFA3] text-[#061D13]";

  const content = (
    <span
      className={`group inline-flex h-[48px] items-center justify-center gap-[10px] rounded-[42px] px-4 py-3 font-mc-body text-[18px] leading-[23.4px] font-medium transition-transform duration-200 active:scale-[0.98] ${bgClass} ${className}`}
    >
      {variant === "yellow" ? (
        <Phone className="h-[18px] w-[18px] shrink-0 fill-current" aria-hidden="true" />
      ) : null}

      {/* Text-roll vertical stack (27px height) */}
      <span className="relative block h-[27px] overflow-hidden leading-[27px]">
        <span
          className={`flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
            prefersReduced ? "" : "group-hover:-translate-y-[27px]"
          }`}
        >
          <span className="block h-[27px] whitespace-nowrap">{label}</span>
          <span className="block h-[27px] whitespace-nowrap" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>

      {variant !== "yellow" ? (
        <span
          className={`relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full ${circleClass}`}
          aria-hidden="true"
        >
          <ArrowRight
            className={`h-3 w-3 transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
              prefersReduced ? "" : "group-hover:translate-x-6"
            }`}
          />
          <ArrowRight
            className={`absolute h-3 w-3 -translate-x-6 transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
              prefersReduced ? "hidden" : "group-hover:translate-x-0"
            }`}
          />
        </span>
      ) : null}
    </span>
  );

  if (isExternalOrHash) {
    return (
      <a href={href} className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#061D13] rounded-[42px]">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#061D13] rounded-[42px]">
      {content}
    </Link>
  );
}

export function TextRollLink({
  label,
  href,
  darkSection = false,
  showArrow = false,
  className = "",
}: {
  label: string;
  href: string;
  darkSection?: boolean;
  showArrow?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isHash =
    href.startsWith("#") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("http");

  const inner = (
    <span
      className={`group inline-flex items-center gap-[10px] font-mc-body font-medium ${className}`}
    >
      <span className="relative block h-[24px] overflow-hidden leading-[24px]">
        <span
          className={`flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
            prefersReduced ? "" : "group-hover:-translate-y-[24px]"
          }`}
        >
          <span className="block h-[24px] whitespace-nowrap">{label}</span>
          <span className="block h-[24px] whitespace-nowrap" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>

      {showArrow ? (
        <span
          aria-hidden="true"
          className={`relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full ${
            darkSection
              ? "bg-[#DFFFA3] text-[#061D13]"
              : "bg-[#061D13] text-[#DFFFA3]"
          }`}
        >
          <ArrowRight
            className={`h-3 w-3 transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
              prefersReduced ? "" : "group-hover:translate-x-6"
            }`}
          />
          <ArrowRight
            className={`absolute h-3 w-3 -translate-x-6 transition-transform duration-350 ease-[cubic-bezier(0.44,0,0.56,1)] ${
              prefersReduced ? "hidden" : "group-hover:translate-x-0"
            }`}
          />
        </span>
      ) : null}
    </span>
  );

  if (isHash) {
    return (
      <a href={href} className="inline-block">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className="inline-block">
      {inner}
    </Link>
  );
}

export function MotionSpringFade({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
