"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, InfoCard, PrimaryButton, Icons,
} from "@/components/site/ui";
import { CaseStudyCard } from "@/components/site/cards";
import { caseById } from "@/components/site/data";

/* Engagement models offered in the site's contact form */
const models = [
  {
    title: "Team Augmentation",
    icon: Icons.users,
    body: "Add After Concept engineers to your existing team. Our UI + Angular Team Lead engagement is an example: technical leadership embedded in a client's product development team to keep it aligned and on track.",
  },
  {
    title: "Dedicated Teams",
    icon: Icons.grid,
    body: "A team dedicated to a single project. Many of our engagements — Angular front-end work, healthcare SaaS, app scripting — were run as dedicated support for one product, with a single focus.",
  },
  {
    title: "Project Outsourcing",
    icon: Icons.check,
    body: "Hand us a defined outcome and we own delivery end to end — Discover, Design, Build, and the Scale work after launch — the way we automated contract data collection across six US jurisdictions for LandDesign.",
  },
];

/* "A ladder, not a leap" from the original After Concept site */
const ladder = [
  {
    num: "01",
    title: "Discovery call",
    meta: "30 min · No obligation",
    body: "A 30-minute conversation on your idea, your constraints, and whether we're the right technical co-pilot for it.",
    who: "Founders with a validated idea and a question about what building it actually takes.",
  },
  {
    num: "02",
    title: "Product sprint",
    meta: "2–3 weeks · Fixed price",
    body: "A fixed-scope, fixed-price sprint — information architecture, UI, and a technical plan you can hand to any team.",
    who: "Founders who need a concrete, fundable plan before committing to a full build.",
    featured: true,
  },
  {
    num: "03",
    title: "Full build",
    meta: "Custom scope · In production",
    body: "Embedded team delivery of your product end to end — Discover, Design, Build, and the Scale work after launch.",
    who: "Founders ready to build and ship, with or without in-house engineers.",
  },
];

export default function EngagementModelsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="Engagement Models"
        title="A ladder,"
        highlight="not a leap"
        description={
          <p>
            Wherever you are — just validating an idea or ready to build — there&apos;s a next step sized to match,
            and a way of working with us that fits your team.
          </p>
        }
        image="/images/creating-change-clean.png"
      >
        <PrimaryButton href="/contact">Book a Free Discovery Call</PrimaryButton>
      </PageHero>

      {/* Ladder */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="How we work together" title="Start where you are" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {ladder.map((step, i) => (
              <Reveal key={step.title} delay={i * 110}>
                <div
                  className={`relative h-full flex flex-col rounded-[6px] p-7 border transition-shadow ${
                    step.featured ? "border-[#0F6CFF] shadow-[0_10px_25px_-5px_rgba(15,108,255,0.18)]" : "border-slate-200 hover:shadow-md"
                  }`}
                >
                  {step.featured && (
                    <span className="absolute -top-3 left-7 px-2.5 py-0.5 rounded-full bg-[#0F6CFF] text-white text-[11px] font-semibold">Most popular</span>
                  )}
                  <span className="text-sm font-bold text-slate-400">{step.num}</span>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight mt-2 mb-1 font-sans">{step.title}</h3>
                  <span className="text-xs font-semibold text-[#0a76db] mb-4">{step.meta}</span>
                  <p className="text-[14.5px] text-slate-600 leading-relaxed mb-5">{step.body}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Who it&apos;s for</div>
                    <p className="text-[13.5px] text-slate-700 leading-relaxed">{step.who}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="w-full bg-[#f4f7f9] py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="Ways to engage"
              title="Three engagement models"
              description="Pick the model that matches how much of the work you want to own. All three are available when you book a discovery call."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {models.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <InfoCard title={m.title} icon={m.icon}>{m.body}</InfoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="In practice" title="Engagements we've delivered" />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {["ui-angular-team-lead", "healthcare-saas-project", "landdesign"].map((id, i) => (
              <Reveal key={id} delay={i * 100}>
                <CaseStudyCard item={caseById(id)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which model fits?"
        description="Start with a discovery call. Our veterans review your requirements and come back with a proposal specific to what you're building."
        secondary={{ href: "/how-we-work", label: "See How We Work" }}
      />
      <Footer />
    </div>
  );
}
