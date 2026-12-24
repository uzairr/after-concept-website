"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, InfoCard, PrimaryButton, GhostButton, TextLink, Icons,
} from "@/components/site/ui";
import { company, pillars, process, proposalSteps, practices } from "@/components/site/data";

export default function HowWeWorkPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="Our Methodology"
        title="How We"
        highlight="Work"
        description={
          <p>
            We lead with design, leverage open source, and accelerate with AI — the three pillars that define who we
            are and how we go about our work.
          </p>
        }
        image="/assets/images/hero/hardware-circuit.webp"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Book a Free Discovery Call</PrimaryButton>
          <GhostButton href="/engagement-models">Engagement Models</GhostButton>
        </div>
      </PageHero>

      {/* Pillars */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="The three pillars" title="What we bring to every engagement" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="h-full border-t-[3px] border-[#0a76db] bg-[#f4f7f9] p-7 rounded-b-[4px]">
                  <span className="text-sm font-bold text-[#0a76db]">0{i + 1}</span>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-3 mb-3 font-sans">{p.title}</h3>
                  <p className="text-[14.5px] text-slate-600 leading-[1.65]">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="w-full bg-[#041033] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute -top-40 right-0 w-[520px] h-[520px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className={`${CONTAINER} relative`}>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Discover, design, build, scale"
              title="Four stages, no handoff between them"
              description="The same team stays accountable from first spec to post-launch growth."
            />
          </Reveal>
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            <div className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-white/15" />
            {process.map((step, i) => (
              <Reveal key={step.title} delay={i * 140} className="relative">
                <div className="w-12 h-12 rounded-full border border-[#87c5ff]/40 bg-[#0a76db] text-white flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(15,108,255,0.45)] relative z-10">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mt-5 mb-2 font-sans text-white">{step.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded team */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <SectionHeading eyebrow="One embedded team" title="A technical co-pilot, not a relay of subcontractors" />
              <p className="text-[15px] lg:text-base text-[#4B5563] leading-relaxed mb-4">{company.embedded}</p>
              <p className="text-[15px] lg:text-base text-[#4B5563] leading-relaxed mb-6">
                You focus on vision; we bring the product to life. Delivery runs in focused two-week sprints with
                weekly demos and transparent progress tracking, so there are no surprises at release time.
              </p>
              <TextLink href="/success-stories">See it in our success stories</TextLink>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-[4px] overflow-hidden shadow-sm bg-gray-100 aspect-[16/10]">
                <img src="/core-capabilities-main.png" alt="After Concept delivery team at work" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="w-full bg-[#f4f7f9] py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="What we build"
              title="Four practices, one embedded team"
              description="Not a generic template. Software built around your business logic, from first sprint to the growth work that comes after launch."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {practices.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <InfoCard title={p.title} icon={[Icons.code, Icons.bolt, Icons.pen, Icons.chart][i]}>
                  <p className="mb-4">{p.body}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[11px] font-medium px-2 py-0.5 rounded-[2px] text-[#0a76db] bg-[#E6F0FA]">{t}</span>
                    ))}
                  </div>
                </InfoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Intro to proposal */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="Getting started" title="From Introduction to Proposal in Days" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {proposalSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="h-full p-7 border border-slate-200 rounded-[4px] hover:border-blue-400/70 transition-colors">
                  <div className="text-5xl font-extrabold text-[#E6F0FA] leading-none mb-3">{i + 1}</div>
                  <h3 className="text-[#0d6efd] font-bold text-lg mb-2 font-sans">{s.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to build something great?"
        secondary={{ href: "/engagement-models", label: "Explore Engagement Models" }}
      />
      <Footer />
    </div>
  );
}
