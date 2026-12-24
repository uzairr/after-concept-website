"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton, GhostButton, Icons,
} from "@/components/site/ui";
import { ClientLogoStrip } from "@/components/site/cards";
import { caseById } from "@/components/site/data";

type Evidence = { label: string; href?: string; note?: string };
type Domain = { name: string; icon: JSX.Element; summary: string; evidence: Evidence[] };

const cs = (id: string): Evidence => {
  const c = caseById(id);
  return { label: c.name, href: c.href };
};

/* Each domain lists only work and material that already exists on this site. */
const domains: Domain[] = [
  {
    name: "Healthcare",
    icon: Icons.heart,
    summary: "Healthcare SaaS engineering and consultation across React, Node.js and FastAPI, combined with AI consulting.",
    evidence: [
      cs("healthcare-saas-project"),
      cs("healthcare-react-fastapi-consultation"),
      { label: "Whitepaper: Intelligence Flow in Healthcare", href: "/insights/article-1" },
    ],
  },
  {
    name: "Finance & Fintech",
    icon: Icons.chart,
    summary: "Fintech backends and customer-facing products built for production load.",
    evidence: [
      { label: "Bultra Bank", note: "40% drop in onboarding drop-off after launch" },
      { label: "Fintech backend", note: "10K+ daily transactions handled" },
      { label: "Kindred Mortgage Group", note: "Client" },
    ],
  },
  {
    name: "Real Estate & Construction",
    icon: Icons.building,
    summary: "Data intelligence and estimation tools for the built environment.",
    evidence: [
      { ...cs("landdesign"), note: "6 US jurisdictions, 4,300+ projects tracked" },
      { label: "MBC — Intelligent Quoting Engine", note: "€17.2K revenue generated, 7+ active estimations" },
    ],
  },
  {
    name: "E-commerce & Retail",
    icon: Icons.cart,
    summary: "Price intelligence that tracks competitors at catalogue scale.",
    evidence: [{ label: "PriceWatch — Price Intelligence Engine", note: "120K+ products across 9+ retailers" }],
  },
  {
    name: "Education",
    icon: Icons.book,
    summary: "Education clients, and partnerships with the Open edX and Totara learning platforms.",
    evidence: [
      { label: "2U", note: "Client" },
      { label: "Open edX & Totara", href: "/about/partners", note: "Partners" },
    ],
  },
  {
    name: "Technology & Software",
    icon: Icons.code,
    summary: "Front-end engineering, integrations, data pipelines and design reviews for software teams.",
    evidence: [
      cs("internal-angular-frontend-project"),
      cs("connecting-apps-third-party-services-rest"),
      cs("data-download-transformation-stacking-bigquery"),
      cs("ui-ux-screen-review-consultation"),
    ],
  },
  {
    name: "Government Services",
    icon: Icons.doc,
    summary: "Data extraction, data entry and spreadsheet management for public-sector data.",
    evidence: [cs("government-data-processing")],
  },
  {
    name: "Customer Experience",
    icon: Icons.headset,
    summary: "Architecture consulting for customer service operations.",
    evidence: [cs("cx-customer-service-architecture-consultant")],
  },
  {
    name: "Travel",
    icon: Icons.globe,
    summary: "Modernizing legacy systems as a business decision, a theme we explore for travel and other industries.",
    evidence: [{ label: "Executive Brief: Modernizing Legacy Systems", href: "/insights/article-2" }],
  },
];

export default function DomainExpertisePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="What We Do · Domain Expertise"
        title="Our pedigree spans"
        highlight="every major vertical"
        description={
          <p>
            From education, healthcare and finance to travel, technology and e-commerce — 550+ collaborations across
            six verticals, and counting.
          </p>
        }
        image="/assets/images/hero/we-turn-data-into-edge-new.jpg"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Talk to Our Team</PrimaryButton>
          <GhostButton href="/success-stories">View Success Stories</GhostButton>
        </div>
      </PageHero>

      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="Industries"
              title="Where we've delivered"
              description="Each industry below links to the work we've done there."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {domains.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 90}>
                <div className="group h-full flex flex-col bg-white border border-slate-200 rounded-[4px] p-6 xl:p-7 transition-all duration-300 hover:border-blue-400/70 hover:shadow-md hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-xl bg-[#E6F0FA] text-[#0a76db] flex items-center justify-center transition-colors group-hover:bg-[#0a76db] group-hover:text-white">
                      {d.icon}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight font-sans">{d.name}</h3>
                  </div>
                  <p className="text-[14px] text-slate-600 leading-[1.6] mb-5">{d.summary}</p>
                  <ul className="mt-auto pt-4 border-t border-slate-100 space-y-2.5">
                    {d.evidence.map((e) => (
                      <li key={e.label} className="text-[13px] leading-snug">
                        {e.href ? (
                          <Link href={e.href} className="font-semibold text-[#0a76db] hover:text-[#085ab3] transition-colors">
                            {e.label} →
                          </Link>
                        ) : (
                          <span className="font-semibold text-slate-800">{e.label}</span>
                        )}
                        {e.note && <span className="block text-slate-500 mt-0.5">{e.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f7f9] py-14 lg:py-16 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <ClientLogoStrip />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Building in one of these industries?"
        secondary={{ href: "/what-we-do/core-capabilities", label: "Explore Core Capabilities" }}
      />
      <Footer />
    </div>
  );
}
