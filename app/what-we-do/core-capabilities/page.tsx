"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton, GhostButton, Icons,
} from "@/components/site/ui";
import { CaseStudyCard } from "@/components/site/cards";
import { capabilities, caseById, serviceGroups } from "@/components/site/data";

/* Delivered work that demonstrates each capability (from the case studies) */
const proof: Record<string, string[]> = {
  "stack-modernization": ["angular-project-new-features", "connecting-apps-third-party-services-rest"],
  "new-product-development": ["landdesign", "healthcare-saas-project"],
  "managed-services": ["internal-angular-project", "fliplet-event-app-script"],
  "ai-gateways": [],
  "enterprise-ai": ["healthcare-saas-project"],
};

const extra: Record<string, string> = {
  "stack-modernization": "Modernization is sequenced as a business decision, not just a technical one: we identify which systems are the biggest bottlenecks and move them to open-source foundations first.",
  "new-product-development": "Every build follows the same path — Discover, Design, Build, Scale — with focused two-week sprints, weekly demos and transparent progress tracking.",
  "managed-services": "After launch is where most agencies disappear. We stay embedded, monitoring, optimising and iterating so your product keeps compounding.",
  "ai-gateways": "We connect LLMs to the systems you already run, so AI capabilities sit inside your existing infrastructure rather than beside it.",
  "enterprise-ai": "We work with LLMs, RAG and LangChain to ship assistants and automation workflows that deliver measurable outcomes.",
};

export default function CoreCapabilitiesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="What We Do · Core Capabilities"
        title="Modernize, build, and scale,"
        highlight="under one roof"
        description={
          <p>
            From Stack Modernization, New Product Development, and Managed Services to AI Gateways and Enterprise AI,
            our capabilities offer everything a modern enterprise needs.
          </p>
        }
        image="/images/hero-bg-ai-orig.png"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Discuss Your Project</PrimaryButton>
          <GhostButton href="/what-we-do/domain-expertise">Domain Expertise</GhostButton>
        </div>
      </PageHero>

      {/* Jump nav */}
      <div className="w-full bg-white border-b border-gray-200">
        <div className={`${CONTAINER} flex gap-2 overflow-x-auto py-3`}>
          {capabilities.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-medium text-slate-600 border border-slate-200 hover:border-[#0a76db] hover:text-[#0a76db] transition-colors"
            >
              {c.title}
            </a>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      {capabilities.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          className={`w-full py-16 lg:py-20 scroll-mt-24 border-b border-gray-200 ${i % 2 ? "bg-[#f4f7f9]" : "bg-white"}`}
        >
          <div className={CONTAINER}>
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`}>
              <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <span className="text-sm font-bold text-[#0a76db]">{c.num}</span>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-black tracking-tight leading-[1.15] mt-2 mb-4 font-sans">{c.title}</h2>
                <p className="text-[15px] lg:text-base text-[#4B5563] leading-relaxed mb-4">{c.content}</p>
                <p className="text-[15px] lg:text-base text-[#4B5563] leading-relaxed">{extra[c.id]}</p>
              </Reveal>
              <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : ""}`} delay={120}>
                <div className="rounded-[4px] overflow-hidden bg-gray-100 shadow-sm aspect-[16/10] group">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
            </div>

            {proof[c.id].length > 0 && (
              <div className="mt-10">
                <Reveal>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4">Related work</div>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                  {proof[c.id].map((id, j) => (
                    <Reveal key={id} delay={j * 100}>
                      <CaseStudyCard item={caseById(id)} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Services */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="Everything we can help you build"
              description="The full range of services you can request when you book a discovery call."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {serviceGroups.map((g, i) => (
              <Reveal key={g.group} delay={i * 80}>
                <div className="h-full border border-slate-200 rounded-[4px] p-6 hover:border-blue-400/70 transition-colors">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-10 h-10 rounded-xl bg-[#E6F0FA] text-[#0a76db] flex items-center justify-center">{Icons[g.icon]}</span>
                    <h3 className="text-lg font-bold text-slate-900 font-sans">{g.group}</h3>
                  </div>
                  <ul className="space-y-2">
                    {g.items.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-[13.5px] text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0a76db] mt-[7px] shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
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
