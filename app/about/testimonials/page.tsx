"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CONTAINER, PageHero, SectionHeading, Reveal, CtaBand, PrimaryButton,
} from "@/components/site/ui";
import { ClientLogoStrip } from "@/components/site/cards";
import { testimonials, outcomes, featuredBuilds } from "@/components/site/data";

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="About · Testimonials"
        title="In the words of"
        highlight="those we build with"
        description={<p>What clients say after the work ships — and the numbers behind it.</p>}
        image="/images/hero-bg-ai-orig.png"
      >
        <PrimaryButton href="/success-stories">Read Our Success Stories</PrimaryButton>
      </PageHero>

      {/* Quotes */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="In their words" title="What clients say after the work ships" />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <figure className="relative h-full flex flex-col justify-between bg-[#0b1221] border border-[#1e293b] hover:border-[#2563eb] hover:bg-[#0f192e] p-8 lg:p-10 rounded-[4px] transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-6">
                    <svg className="w-10 h-10 text-[#2563eb]/70 group-hover:text-[#2563eb] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <span className="text-xs font-bold tracking-wider uppercase text-white/60">
                      {t.company} · {t.sector}
                    </span>
                  </div>
                  <blockquote className="text-lg lg:text-xl leading-relaxed text-gray-100 mb-8">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <span className="w-12 h-12 rounded-full bg-[#0a76db] text-white font-bold flex items-center justify-center">{t.initials}</span>
                    <span>
                      <span className="block font-bold text-white">{t.name}</span>
                      <span className="block text-sm text-gray-400">
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="w-full bg-[#f4f7f9] py-16 lg:py-24 border-b border-gray-200">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading eyebrow="The proof behind the praise" title="Results from real engagements" />
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
            {outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 80}>
                <div className="h-full bg-white border border-gray-200 rounded-[4px] p-6">
                  <div className="text-3xl lg:text-[2.4rem] font-extrabold text-[#0F6CFF] leading-none mb-3">{o.value}</div>
                  <div className="text-sm text-slate-700 leading-snug mb-2">{o.label}</div>
                  <div className="text-xs text-slate-400 font-medium">{o.source}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {featuredBuilds.map((b, i) => (
              <Reveal key={b.client} delay={i * 80}>
                <div className="h-full bg-white border border-gray-200 rounded-[4px] p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E86A2C]">{b.client}</span>
                  <p className="text-[15px] font-bold text-slate-900 leading-snug mt-2 mb-4">{b.title}</p>
                  <div className="flex gap-6">
                    {b.stats.map((s) => (
                      <div key={s.label}>
                        <div className="text-xl font-bold text-black">{s.value}</div>
                        <div className="text-xs text-slate-500">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <ClientLogoStrip />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Want results like these for your business?" />
      <Footer />
    </div>
  );
}
