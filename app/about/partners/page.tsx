"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton, GhostButton, Icons,
} from "@/components/site/ui";
import { ClientLogoStrip } from "@/components/site/cards";
import { partners } from "@/components/site/data";

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="About · Partners"
        title="Trusted partners across"
        highlight="proven platforms"
        description={
          <p>
            From learning platforms and ERP to CRM, data and AI, we partner with the platforms our clients rely on —
            so what we build fits the systems you already run.
          </p>
        }
        image="/images/creating-change-clean.png"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Work With Us</PrimaryButton>
          <GhostButton href="/about/platform-expertise">Platform Expertise</GhostButton>
        </div>
      </PageHero>

      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Our partners" title="Six platforms, one team" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {partners.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <div
                  id={p.id}
                  className="scroll-mt-32 group h-full flex flex-col bg-white border border-slate-200 rounded-[4px] p-7 transition-all duration-300 hover:border-blue-400/70 hover:shadow-md hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-xl bg-[#041033] text-white flex items-center justify-center text-lg font-bold">
                      {p.name.charAt(0)}
                    </span>
                    {p.openSource && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E6F0FA] text-[#0a76db]">Open source</span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight font-sans">{p.name}</h3>
                  <span className="text-sm text-slate-500 mb-5">{p.category}</span>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2 text-[13px]">
                    <span className="text-[#0a76db]">{Icons.check}</span>
                    {p.service ? (
                      <span className="text-slate-700">
                        Service offered: <strong>{p.service}</strong>
                      </span>
                    ) : (
                      <span className="text-slate-700">After Concept partner</span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f7f9] py-14 lg:py-16 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading title="Clients who build with us" />
            <ClientLogoStrip label="Trusted by top platforms for our transformative solutions and exceptional results:" />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Running on one of these platforms?"
        description="Tell us what you're building on it. Our veterans review your requirements and come back with a proposal specific to your product."
        secondary={{ href: "/what-we-do/core-capabilities", label: "Explore Core Capabilities" }}
      />
      <Footer />
    </div>
  );
}
