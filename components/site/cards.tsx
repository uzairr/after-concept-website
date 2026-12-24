"use client";

import React from "react";
import Link from "next/link";
import { CaseStudy, Insight, clientLogos } from "./data";
import { Reveal, TagPill, TextLink } from "./ui";

/** Insight card — same interaction as the homepage "Featured Insights" cards. */
export function InsightCard({ card }: { card: Insight }) {
  const isWhitepaper = card.tagType === "Whitepaper";
  const tagNormalText = isWhitepaper ? "text-[#e86e35]" : "text-[#9e7f09]";
  const tagNormalBg = isWhitepaper ? "bg-[#fff1eb]" : "bg-[#fef9c3]";
  const tagBorder = isWhitepaper ? "border-l-2 border-[#e86e35]" : "border-l-2 border-[#9e7f09]";

  return (
    <Link
      href={`/insights/${card.slug}`}
      className="group relative flex flex-col h-[400px] sm:h-[415px] lg:h-[425px] bg-white border border-gray-200 overflow-hidden transition-colors duration-500 cursor-pointer shadow-sm hover:shadow-md"
      style={{ "--hover-bg": card.hoverBg } as React.CSSProperties}
    >
      <div
        className="w-full h-36 sm:h-40 lg:h-[155px] transition-all duration-500 group-hover:h-0 group-hover:opacity-0 bg-cover bg-center shrink-0 border-b-[3px]"
        style={{ backgroundImage: `url(${card.image})`, borderColor: card.hoverBg }}
      />
      <div className="p-5 sm:p-6 flex flex-col flex-1 transition-colors duration-500 group-hover:bg-[var(--hover-bg)]">
        <div className="mb-2.5 sm:mb-3">
          <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 transition-colors duration-500 ${tagNormalText} ${tagNormalBg} ${tagBorder} group-hover:bg-white group-hover:border-white`}>
            {card.tagType}
          </span>
        </div>
        <h3 className="text-base sm:text-lg lg:text-[18px] font-bold mb-2 sm:mb-2.5 leading-snug transition-colors duration-500 text-gray-900 group-hover:text-white line-clamp-2 font-sans">
          {card.title}
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed transition-colors duration-500 text-gray-500 group-hover:text-white/95 line-clamp-3">
          {card.description}
        </p>
        <div className="opacity-0 max-h-0 overflow-hidden transition-all duration-500 group-hover:opacity-100 group-hover:max-h-10 group-hover:mt-3">
          <span className="text-white font-medium flex items-center gap-1.5 text-xs sm:text-sm">
            Read more
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
        <div className="mt-auto pt-3 sm:pt-4 flex flex-wrap gap-1.5">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10.5px] sm:text-[11px] font-medium px-2 py-0.5 rounded-[2px] transition-colors duration-500 text-gray-500 bg-gray-50 border border-gray-200 group-hover:bg-white group-hover:text-gray-900 group-hover:border-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function InsightGrid({ items }: { items: Insight[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
      {items.map((card, i) => (
        <Reveal key={card.slug} delay={i * 90}>
          <InsightCard card={card} />
        </Reveal>
      ))}
    </div>
  );
}

/** Compact case-study card, styled like the /case-studies grid cells. */
export function CaseStudyCard({ item }: { item: CaseStudy }) {
  return (
    <div className="group h-full flex flex-col justify-between bg-white border border-slate-200 rounded-[4px] p-6 xl:p-7 transition-all duration-300 hover:border-blue-400/70 hover:shadow-md hover:-translate-y-1">
      <div>
        <span className="inline-flex items-center px-2.5 py-1 bg-[#E6F0FA] text-[#0a76db] text-[11px] font-semibold border-l-[3px] border-l-[#0a76db] rounded-r mb-4">
          {item.category}
        </span>
        <h3 className="text-[17px] xl:text-lg font-bold text-slate-900 tracking-tight leading-snug mb-2 font-sans">{item.name}</h3>
        <p className="text-[14px] text-slate-600 leading-[1.6] mb-5">{item.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {item.tags.map((t) => (
            <TagPill key={t}>{t}</TagPill>
          ))}
        </div>
      </div>
      <div className="mt-auto">
        <TextLink href={item.href}>View Case Study</TextLink>
      </div>
    </div>
  );
}

export function ClientLogoStrip({ label = "Trusted by top platforms for our transformative solutions and exceptional results:" }: { label?: string }) {
  return (
    <div>
      <p className="text-xs text-gray-600 mb-3 font-medium">{label}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {clientLogos.map((logo) => (
          <div
            key={logo.name}
            className="bg-white border border-gray-200 rounded-[3px] h-[56px] flex items-center justify-center gap-2 p-2 shadow-sm hover:shadow transition-shadow"
            title={logo.name}
          >
            <img src={logo.src} alt={logo.name} className="h-8 w-auto max-w-full object-contain" />
            {logo.name === "Samui Luxury Boats" && <span className="font-bold text-[11px] whitespace-nowrap">Samui Luxury Boats</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
