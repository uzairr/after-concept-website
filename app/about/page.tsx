"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, InfoCard, PrimaryButton, GhostButton, Icons,
} from "@/components/site/ui";
import { ClientLogoStrip } from "@/components/site/cards";
import { company, pillars, outcomes, stats } from "@/components/site/data";

const explore = [
  { title: "Open Source Tech Expertise", desc: "Powered by Open Source through and through.", href: "/about/open-source", icon: Icons.code },
  { title: "Platform Expertise", desc: "Expertise that spans your stack.", href: "/about/platform-expertise", icon: Icons.cloud },
  { title: "Partners", desc: "Trusted partners across proven platforms.", href: "/about/partners", icon: Icons.check },
  { title: "Testimonials", desc: "In the words of those we build with.", href: "/about/testimonials", icon: Icons.heart },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="About After Concept"
        title="Concept is easy."
        highlight="After is the work."
        description={<p>{company.mission}</p>}
        image="/images/hero-bg-ai-orig.png"
      >
        <div className="flex flex-wrap gap-4">
          <PrimaryButton href="/contact">Start a Conversation</PrimaryButton>
          <GhostButton href="/how-we-work">See How We Work</GhostButton>
        </div>
      </PageHero>

      {/* Who we are */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={company.since}
                title="The team that owns the whole thing"
              />
            </Reveal>
            <Reveal className="lg:col-span-7 space-y-5 text-[15px] lg:text-base text-[#4B5563] leading-relaxed" delay={100}>
              <p>
                After Concept builds production-ready digital products. We work across design and engineering, from
                spec to production, so there is no handoff where the plot gets lost.
              </p>
              <p>{company.embedded}</p>
              <p>
                Our work spans stack modernization, new product development, managed services, AI gateways and
                enterprise AI. We have built quoting engines, data platforms, price intelligence systems and
                healthcare SaaS products.
              </p>
              <div className="flex items-start gap-3 pt-3 text-sm">
                <span className="text-[#0a76db] mt-0.5">{Icons.pin}</span>
                <span>
                  <strong className="text-slate-900">Our office:</strong> {company.office.city} —{" "}
                  <a href={company.office.map} target="_blank" rel="noopener noreferrer" className="hover:text-[#0a76db] transition-colors">
                    {company.office.address}
                  </a>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why AfterConcept — same content and treatment as the homepage section */}
      <section
        className="relative w-full overflow-hidden py-20 lg:py-28 bg-[#0a2f7d] bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/images/why-arbisoft-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#00256e]/40 via-transparent to-[#0a184a]/30 pointer-events-none" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <Reveal className="w-full mb-16 lg:mb-20 text-left max-w-4xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white tracking-tight font-sans">Why AfterConcept</h2>
            <p className="text-base sm:text-lg lg:text-[1.15rem] text-white/90 leading-relaxed">{company.mission}</p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12 w-full">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90} className="flex flex-col items-start text-left pt-6 border-t border-white/20">
                <div className="text-4xl sm:text-5xl lg:text-[4.5rem] font-bold text-white mb-2 lg:mb-3 tracking-tight leading-none">{stat.num}</div>
                <div className="text-sm sm:text-[15px] lg:text-base text-white/85 leading-snug max-w-[220px]">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="What defines us"
              title="Three pillars, one way of working"
              description="We lead with design, leverage open source, and accelerate with AI. These three pillars define who we are and how we go about our work."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <InfoCard title={p.title} icon={Icons[p.icon]}>
                  {p.body}
                </InfoCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="w-full bg-[#f4f7f9] py-16 lg:py-20 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="What clients gain" title="Outcomes That Matter" />
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 80}>
                <div className="h-full bg-white border border-gray-200 rounded-[4px] p-6">
                  <div className="text-3xl lg:text-[2.6rem] font-extrabold text-[#0F6CFF] leading-none mb-3">{o.value}</div>
                  <div className="text-sm text-slate-700 leading-snug mb-2">{o.label}</div>
                  <div className="text-xs text-slate-400 font-medium">{o.source}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <ClientLogoStrip />
          </Reveal>
        </div>
      </section>

      {/* Explore */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading title="Explore After Concept" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {explore.map((e, i) => (
              <Reveal key={e.href} delay={i * 80}>
                <InfoCard title={e.title} icon={e.icon} href={e.href} linkLabel="Explore">
                  {e.desc}
                </InfoCard>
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
