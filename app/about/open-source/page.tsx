"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, InfoCard, PrimaryButton, GhostButton, Icons,
} from "@/components/site/ui";
import { CaseStudyCard } from "@/components/site/cards";
import { caseById, partners } from "@/components/site/data";

/* Open-source technologies used in the delivered case studies */
const ossGroups = [
  { group: "Front-End Frameworks", items: ["Angular", "React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Back-End & APIs", items: ["Node.js", "Python", "FastAPI"] },
  { group: "Data & Automation", items: ["PostgreSQL", "Playwright", "openpyxl"] },
  { group: "AI Tooling", items: ["LangChain", "RAG pipelines"] },
];

const reasons = [
  {
    title: "No lock-in",
    icon: Icons.shield,
    body: "Software built on open foundations stays yours. Any team can pick up the code, which is why our product sprints end in a technical plan you can hand to any team.",
  },
  {
    title: "Modernize without downtime",
    icon: Icons.bolt,
    body: "Our AI-accelerated methodology moves teams off outdated and outmoded software onto high-performance, open-source foundations without operational downtime risk.",
  },
  {
    title: "Proven at scale",
    icon: Icons.chart,
    body: "The same open stack powers the platforms we've shipped — from a contract intelligence dashboard spanning six US jurisdictions to fintech backends handling 10K+ daily transactions.",
  },
];

export default function OpenSourcePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="About · Open Source Tech Expertise"
        title="Powered by Open Source"
        highlight="through and through"
        description={
          <p>
            Leveraging open source is one of the three pillars that define how we work. It is the foundation we build
            new products on, and the destination when we modernize old ones.
          </p>
        }
        image="/assets/images/hero/hardware-circuit.webp"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/what-we-do/core-capabilities#stack-modernization">Stack Modernization</PrimaryButton>
          <GhostButton href="/about/platform-expertise">Platform Expertise</GhostButton>
        </div>
      </PageHero>

      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Why open source" title="Open foundations, lasting value" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 100}>
                <InfoCard title={r.title} icon={r.icon}>{r.body}</InfoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#041033] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute -bottom-40 -left-20 w-[520px] h-[520px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className={`${CONTAINER} relative`}>
          <Reveal>
            <SectionHeading light eyebrow="Our open-source stack" title="The tools behind our case studies" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {ossGroups.map((g, i) => (
              <Reveal key={g.group} delay={i * 90}>
                <div className="h-full rounded-[4px] border border-white/10 bg-white/[0.04] p-6 hover:border-[#87c5ff]/50 transition-colors">
                  <h3 className="text-base font-bold text-white mb-4 font-sans">{g.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <span key={t} className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-[#0a76db]/20 text-[#bde0fe] border border-[#87c5ff]/20">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <p className="text-sm text-white/70">
              Open-source platforms among our partners:{" "}
              {partners.filter((p) => p.openSource).map((p) => p.name).join(" and ")}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Open source in practice" title="Built on open foundations" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {["landdesign", "healthcare-react-fastapi-consultation", "internal-angular-frontend-project"].map((id, i) => (
              <Reveal key={id} delay={i * 100}>
                <CaseStudyCard item={caseById(id)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand secondary={{ href: "/about", label: "About After Concept" }} />
      <Footer />
    </div>
  );
}
