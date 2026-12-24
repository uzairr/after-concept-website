"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton, GhostButton, TextLink, Icons,
} from "@/components/site/ui";
import { capabilities, featuredBuilds } from "@/components/site/data";

export default function WhatWeDoPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="What We Do"
        title="Explore What We've Built"
        highlight="Across the Years"
        description={
          <p>
            We accelerate with AI, bridge hardware and software, and turn data into edge — delivering technical
            ingenuity and rapid innovation across industries.
          </p>
        }
        image="/assets/images/hero/we-turn-data-into-edge-new.jpg"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/what-we-do/core-capabilities">Core Capabilities</PrimaryButton>
          <GhostButton href="/what-we-do/domain-expertise">Domain Expertise</GhostButton>
        </div>
      </PageHero>

      {/* Two doors */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {[
              {
                href: "/what-we-do/domain-expertise",
                icon: Icons.globe,
                title: "Domain Expertise",
                body: "Our pedigree spans every major vertical, from education, healthcare and finance to travel, technology and e-commerce.",
              },
              {
                href: "/what-we-do/core-capabilities",
                icon: Icons.grid,
                title: "Core Capabilities",
                body: "From Stack Modernization, New Product Development, and Managed Services to AI Gateways and Enterprise AI, our capabilities offer everything a modern enterprise needs to modernize, build, and scale, under one roof.",
              },
            ].map((d, i) => (
              <Reveal key={d.href} delay={i * 100}>
                <Link
                  href={d.href}
                  className="group h-full flex flex-col p-8 lg:p-10 rounded-[4px] bg-[#041033] text-white relative overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="absolute -right-24 -top-24 w-72 h-72 bg-blue-600/25 rounded-full blur-[90px] transition-opacity group-hover:opacity-100 opacity-60" />
                  <div className="relative w-12 h-12 rounded-xl bg-white/10 text-[#87c5ff] flex items-center justify-center mb-6">{d.icon}</div>
                  <h2 className="relative text-2xl lg:text-3xl font-bold tracking-tight mb-3 font-sans text-white">{d.title}</h2>
                  <p className="relative text-white/80 leading-relaxed mb-8 max-w-lg">{d.body}</p>
                  <span className="relative mt-auto inline-flex items-center gap-2 text-[#87c5ff] font-semibold text-sm">
                    Explore {d.title}
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities summary */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading title="Core Capabilities" description="Delivering technical ingenuity and rapid innovation across industries." />
          </Reveal>
          <div className="border-t border-gray-200">
            {capabilities.map((c, i) => (
              <Reveal key={c.id} delay={i * 60}>
                <Link
                  href={`/what-we-do/core-capabilities#${c.id}`}
                  className="group flex items-start gap-5 sm:gap-8 py-6 border-b border-gray-200 hover:bg-slate-50/60 transition-colors px-1"
                >
                  <span className="w-8 text-lg font-bold text-[#9CA3AF] group-hover:text-black transition-colors shrink-0">{c.num}</span>
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-black mb-1.5 font-sans">{c.title}</h3>
                    <p className="text-[14px] text-[#4B5563] leading-relaxed max-w-3xl">{c.content}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#F3F4F6] group-hover:bg-[#0a76db] group-hover:text-white text-[#374151] flex items-center justify-center shrink-0 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured builds */}
      <section className="w-full bg-[#11458A] py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading light eyebrow="Why market leaders trust us" title="Featured Builds" />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            {featuredBuilds.map((b, i) => (
              <Reveal key={b.client} delay={i * 100}>
                <div className="h-full flex flex-col bg-white shadow-md hover:shadow-xl transition-shadow duration-300 group">
                  <div className="aspect-[16/10] bg-[#F9F6F0] overflow-hidden">
                    <img src={b.image} alt={b.title} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E86A2C] mb-2">{b.client}</span>
                    <h3 className="text-lg font-bold text-black leading-snug mb-5 font-sans">{b.title}</h3>
                    <div className="grid grid-cols-2 gap-4 mt-auto">
                      {b.stats.map((s) => (
                        <div key={s.label} className="pl-3 border-l border-gray-300">
                          <div className="text-2xl font-bold text-black leading-none">{s.value}</div>
                          <div className="text-xs text-gray-500 mt-1.5 leading-snug">{s.label}</div>
                        </div>
                      ))}
                    </div>
                    {b.href && (
                      <div className="pt-5">
                        <TextLink href={b.href}>Read the case study</TextLink>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <Footer />
    </div>
  );
}
