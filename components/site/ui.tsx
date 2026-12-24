"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------
   Shared building blocks for the inner pages.
   They reuse the visual language already present on the site:
   dark navy heroes (case studies), #0a76db / #0F6CFF blue accents,
   white sections with bold tracking-tight headings, slate-900 CTA band.
   ------------------------------------------------------------------ */

export const CONTAINER =
  "w-full max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 min-[2500px]:max-w-[1600px]";

/** Fades + lifts children into view once, when scrolled to. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: any;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Dark hero used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imagePosition = "object-right",
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: React.ReactNode;
  image?: string;
  imagePosition?: string;
  children?: React.ReactNode;
}) {
  return (
    // `hero-custom-container` lets the shared Header switch to its light-on-dark state.
    <section className="hero-custom-container relative w-full overflow-hidden bg-[#041033] pt-32 pb-16 lg:pt-40 lg:pb-24 min-h-[480px] lg:min-h-[560px] flex items-center">
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-[25%] w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[120px]" />
        {image && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover ${imagePosition} opacity-70`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#041033] via-[#041033]/90 md:via-[#041033]/70 lg:via-[#041033]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041033]/60 via-transparent to-[#041033]/30" />
      </div>

      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl xl:max-w-3xl text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a76db]/20 border border-[#87c5ff]/30 text-[#87c5ff] text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#87c5ff] animate-pulse" />
            {eyebrow}
          </div>
          <h1
            className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-white tracking-tight mb-6 font-sans"
            style={{ lineHeight: 1.2 }}
          >
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#87c5ff] to-[#0F6CFF]">
                  {highlight}
                </span>
              </>
            )}
          </h1>
          <div className="text-sm sm:text-base lg:text-[17px] text-white/85 max-w-[560px]" style={{ lineHeight: 1.7 }}>
            {description}
          </div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** Section title block (matches homepage section headings). */
export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 sm:mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span
          className={`block text-xs font-bold uppercase tracking-[0.14em] mb-3 ${
            light ? "text-[#87c5ff]" : "text-[#0a76db]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight leading-[1.15] font-sans ${
          light ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-sm sm:text-[15px] lg:text-base leading-relaxed ${
            light ? "text-white/80" : "text-[#4B5563]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

const ArrowRight = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F6CFF] text-white text-sm font-medium transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_10px_20px_-6px_rgba(15,108,255,0.5)]"
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/25 text-white text-sm font-medium transition-all duration-300 hover:-translate-y-[2px] hover:bg-white/10 hover:border-white/40"
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-[#0a76db] hover:text-[#085ab3] font-semibold text-sm transition-colors"
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/** Closing call-to-action band, same treatment as the Success Stories page. */
export function CtaBand({
  eyebrow = "Ready to Build?",
  title = "If You Can Imagine It, We Can Build It",
  description = "Tell us what you're building. Our team reviews your message, sets up a discovery call, and comes back with a proposal specific to your product.",
  primary = { href: "/contact", label: "Book a Free Discovery Call" },
  secondary = { href: "/success-stories", label: "View Success Stories" },
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="w-full bg-slate-900 text-white py-20 px-6 sm:px-10 border-t border-slate-800">
      <Reveal className="max-w-4xl mx-auto text-center">
        <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">{eyebrow}</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-5 tracking-tight text-white font-sans">{title}</h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">{description}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primary.href}
            className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all"
          >
            {primary.label}
          </Link>
          <Link
            href={secondary.href}
            className="px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all"
          >
            {secondary.label}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/** Bordered card used across grids (mirrors the case-study grid cells). */
export function InfoCard({
  title,
  children,
  icon,
  href,
  linkLabel,
  className = "",
}: {
  title: string;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={`group h-full flex flex-col bg-white border border-slate-200 rounded-[4px] p-6 xl:p-7 transition-all duration-300 hover:border-blue-400/70 hover:shadow-md hover:-translate-y-1 ${className}`}
    >
      {icon && (
        <div className="w-11 h-11 rounded-xl bg-[#E6F0FA] text-[#0a76db] flex items-center justify-center mb-5 transition-colors group-hover:bg-[#0a76db] group-hover:text-white">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2 font-sans">{title}</h3>
      {children && <div className="text-[14px] text-slate-600 leading-[1.65] flex-1">{children}</div>}
      {href && (
        <div className="pt-5 mt-auto">
          <TextLink href={href}>{linkLabel || "Learn more"}</TextLink>
        </div>
      )}
    </div>
  );
}

export function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-[2px] text-slate-600 bg-slate-50 border border-slate-200">
      {children}
    </span>
  );
}

/* Small line icons (same stroke style as the Header icons). */
const iconBase = "w-5 h-5";
export const Icons = {
  bolt: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  code: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
  cloud: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>,
  check: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  pen: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536M9 13l6.232-6.232a2.5 2.5 0 113.536 3.536L12.536 16.536 9 17l.464-3.536z M4 20h16" /></svg>,
  grid: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  users: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  shield: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  chart: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  phone: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
  database: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3" strokeWidth={1.5} /><path strokeWidth={1.5} d="M20 12c0 1.66-3.58 3-8 3s-8-1.34-8-3M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" /></svg>,
  heart: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  building: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  cart: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  book: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
  globe: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  mail: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  pin: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  doc: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2zM9 9h3m-3 4h6m-6 4h6" /></svg>,
  headset: <svg className={iconBase} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" /></svg>,
};
