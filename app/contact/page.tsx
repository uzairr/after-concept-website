"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { CONTAINER, PageHero, SectionHeading, Reveal, Icons } from "@/components/site/ui";
import { company, process } from "@/components/site/data";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />

      <PageHero
        eyebrow="Contact Us"
        title="How Can We Help"
        highlight="You Build?"
        description={
          <p>
            {company.tagline}. Tell us about your project and we&apos;ll take you from introduction to proposal in
            days.
          </p>
        }
        image="/images/creating-change-clean.png"
      />

      {/* Direct contact */}
      <section className="w-full bg-white py-12 lg:py-16 border-b border-gray-200">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            <Reveal>
              <a
                href={`mailto:${company.email}`}
                className="group h-full flex items-start gap-4 border border-slate-200 rounded-[4px] p-6 hover:border-blue-400/70 hover:shadow-md transition-all"
              >
                <span className="w-11 h-11 rounded-xl bg-[#E6F0FA] text-[#0a76db] flex items-center justify-center shrink-0 group-hover:bg-[#0a76db] group-hover:text-white transition-colors">
                  {Icons.mail}
                </span>
                <span>
                  <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email</span>
                  <span className="block text-lg font-bold text-slate-900 group-hover:text-[#0a76db] transition-colors">{company.email}</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={100}>
              <a
                href={company.office.map}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full flex items-start gap-4 border border-slate-200 rounded-[4px] p-6 hover:border-blue-400/70 hover:shadow-md transition-all"
              >
                <span className="w-11 h-11 rounded-xl bg-[#E6F0FA] text-[#0a76db] flex items-center justify-center shrink-0 group-hover:bg-[#0a76db] group-hover:text-white transition-colors">
                  {Icons.pin}
                </span>
                <span>
                  <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Our Office</span>
                  <span className="block text-lg font-bold text-slate-900">{company.office.city}</span>
                  <span className="block text-sm text-slate-500 group-hover:text-[#0a76db] transition-colors">{company.office.address}</span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Existing form + proposal steps */}
      <ContactSection />

      {/* What happens next */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div className={CONTAINER}>
          <Reveal>
            <SectionHeading
              eyebrow="After the proposal"
              title="Discover, design, build, scale"
              description="Once we start, the same embedded team stays accountable from first spec to post-launch growth."
            />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {process.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="h-full border-t-[3px] border-[#0a76db] bg-[#f4f7f9] p-6 rounded-b-[4px]">
                  <span className="text-sm font-bold text-[#0a76db]">{s.num}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-2 mb-2 font-sans">{s.title}</h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
