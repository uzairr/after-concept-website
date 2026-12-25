"use client";

import React, { useState } from "react";
import Image from "next/image";

const capabilities = [
  {
    num: "01",
    title: "Stack Modernization",
    content: "Our AI-accelerated development methodology allows us to rapidly transition away from outdated and outmoded software to the high-performance, open-source foundations without operational downtime risk.",
    image: "/core-capabilities-mini-1-v3.png"
  },
  {
    num: "02",
    title: "New Product Development",
    content: "We build scalable web platforms, internal tools, and backend systems designed around your business logic, not a generic SaaS template.",
    image: "/core-capabilities-mini-2.png"
  },
  {
    num: "03",
    title: "Managed Services",
    content: "We provide ongoing support and maintenance to ensure your systems remain performant, secure, and up-to-date.",
    image: "/core-capabilities-test.png"
  },
  {
    num: "04",
    title: "AI Gateways",
    content: "Integrate large language models into your existing infrastructure safely and securely.",
    image: "/core-capabilities-test.png"
  },
  {
    num: "05",
    title: "Enterprise AI",
    content: "Production AI, not demos. We build custom LLM assistants, RAG pipelines, and automation workflows that handle real user load.",
    image: "/core-capabilities-mini-5.png"
  }
];

export default function CoreCapabilities() {
  const [expanded, setExpanded] = useState<number>(0);

  return (
    <section id="capabilities" className="ac-section w-full bg-white border-t border-b border-slate-200">
      <div className="ac-container">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-16 xl:gap-20">
          
          {/* Left Column */}
          <div className="w-full lg:w-[44%] shrink-0">
            <h2 className="ac-h2 text-slate-900 mb-3">
              Core Capabilities
            </h2>
            <p className="ac-lead text-slate-600 mb-8 max-w-md">
              Delivering technical ingenuity and rapid innovation across industries.
            </p>
            <div className="w-full max-w-[520px] aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 cursor-pointer group shadow-[0_12px_32px_-12px_rgba(15,23,42,0.25)]">
              <img
                src="/core-capabilities-main.png"
                alt="Core Capabilities"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[52%] flex-1 border-t border-slate-200">
            {capabilities.map((cap, index) => {
              const isExpanded = expanded === index;
              return (
                <div 
                  key={index} 
                  className="border-b border-slate-200 transition-colors"
                >
                  <div 
                    onClick={() => setExpanded(isExpanded ? -1 : index)}
                    className={`flex items-start justify-between gap-4 sm:gap-6 cursor-pointer select-none transition-all ${
                      isExpanded ? "py-5 sm:py-6" : "py-4 sm:py-5"
                    }`}
                  >
                    {/* Left: Number + Title + Description */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3.5 sm:gap-5">
                        <span className={`w-7 sm:w-8 font-display text-[15px] sm:text-base tabular-nums shrink-0 transition-colors ${
                          isExpanded ? "font-bold text-[#0a76db]" : "font-medium text-slate-400"
                        }`}>
                          {cap.num}
                        </span>
                        <h3 className={`text-[17px] sm:text-lg tracking-tight transition-colors ${
                          isExpanded ? "font-bold text-slate-900" : "font-semibold text-slate-800 hover:text-[#0a76db]"
                        }`}>
                          {cap.title}
                        </h3>
                      </div>

                      {/* Description when expanded */}
                      {isExpanded && (
                        <div className="pl-[42px] sm:pl-[52px] pt-3 pr-2">
                          <p className="text-[14px] sm:text-[15px] text-slate-600 leading-relaxed max-w-[440px]">
                            {cap.content}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right: Thumbnail image when expanded, or Downward Arrow when collapsed */}
                    {isExpanded ? (
                      <div className="w-[90px] h-[68px] sm:w-[120px] sm:h-[88px] rounded-lg overflow-hidden shrink-0 group cursor-pointer shadow-sm mt-0.5">
                        <img
                          src={cap.image}
                          alt={cap.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-[#eaf3fd] transition-colors flex items-center justify-center shrink-0">
                        <svg 
                          width="13" 
                          height="13" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="#374151" 
                          strokeWidth="2.2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        >
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <polyline points="19 12 12 19 5 12"></polyline>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

