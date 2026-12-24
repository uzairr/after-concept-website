"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton, GhostButton, TextLink, Icons,
} from "@/components/site/ui";
import { techStack, partners, caseById } from "@/components/site/data";

/* Platforms with delivered work on this site */
const deliveredOn = [
  { name: "Angular", id: "internal-angular-frontend-project", note: "Front-end architecture, new features and team leadership across several Angular engagements." },
  { name: "React & Node.js", id: "healthcare-saas-project", note: "A scalable healthcare SaaS solution combining AI consulting with React + Node.js engineering." },
  { name: "React & FastAPI", id: "healthcare-react-fastapi-consultation", note: "Consultation on a healthcare system built with React and FastAPI." },
  { name: "Google BigQuery", id: "data-download-transformation-stacking-bigquery", note: "Download, transformation and stacking of source data into a unified table for BigQuery upload." },
  { name: "Fliplet", id: "fliplet-event-app-script", note: "App scripting support for the Fliplet Event App." },
  { name: "RESTful APIs", id: "connecting-apps-third-party-services-rest", note: "Connecting existing applications to third-party services and troubleshooting integrations." },
];

export default function PlatformExpertisePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="About · Platform Expertise"
        title="Expertise that"
        highlight="spans your stack"
        description={
          <p>
            Front-end frameworks, back-end services, data platforms, AI and enterprise systems — our 750+ experts in
            Engineering, Data, AI, Design &amp; QA work across the platforms your business runs on.
          </p>
        }
        image="/images/hero-bg-data-orig.jpg"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Discuss Your Stack</PrimaryButton>
          <GhostButton href="/about/partners">Our Partners</GhostButton>
        </div>
      </PageHero>

      {/* Delivered on */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Proven in delivery" title="Platforms we've shipped on" description="Every platform below is backed by a published case study." />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {deliveredOn.map((p, i) => {
              const c = caseById(p.id);
              return (
                <Reveal key={p.name} delay={(i % 3) * 90}>
                  <div className="group h-full flex flex-col border border-slate-200 rounded-[4px] p-6 xl:p-7 transition-all duration-300 hover:border-blue-400/70 hover:shadow-md hover:-translate-y-1">
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2 font-sans">{p.name}</h3>
                    <p className="text-[14px] text-slate-600 leading-[1.6] mb-5">{p.note}</p>
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <TextLink href={c.href}>{c.name}</TextLink>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="w-full bg-[#f4f7f9] py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Technology" title="Our working stack" />
          </Reveal>
          <div className="bg-white border border-slate-200 rounded-[4px] divide-y divide-slate-200">
            {techStack.map((g, i) => (
              <Reveal key={g.group} delay={i * 60} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 p-5 md:p-6">
                <div className="md:col-span-3 font-bold text-slate-900">{g.group}</div>
                <div className="md:col-span-9 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="text-[12.5px] font-medium px-2.5 py-1 rounded-full bg-[#E6F0FA] text-[#0a76db]">{t}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise platforms */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="Enterprise platforms"
              title="Partner platforms"
              description="We work with trusted partners across proven platforms."
            />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <a
                  href={`/about/partners#${p.id}`}
                  className="h-full flex flex-col items-center justify-center text-center gap-1 border border-slate-200 rounded-[4px] p-5 hover:border-[#0a76db] hover:shadow-sm transition-all"
                >
                  <span className="text-[#0a76db] mb-1">{Icons.cloud}</span>
                  <span className="font-bold text-slate-900">{p.name}</span>
                  <span className="text-[11.5px] text-slate-500">{p.category}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand secondary={{ href: "/about/open-source", label: "Open Source Expertise" }} />
      <Footer />
    </div>
  );
}
