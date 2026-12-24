"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTAINER, PageHero, Reveal } from "@/components/site/ui";
import { capabilities, caseStudies, insights, partners } from "@/components/site/data";

const groups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Open Source Tech Expertise", href: "/about/open-source" },
      { label: "Platform Expertise", href: "/about/platform-expertise" },
      { label: "Partners", href: "/about/partners" },
      { label: "Testimonials", href: "/about/testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "How We Work",
    links: [
      { label: "How We Work", href: "/how-we-work" },
      { label: "Engagement Models", href: "/engagement-models" },
    ],
  },
  {
    title: "What We Do",
    links: [
      { label: "What We Do", href: "/what-we-do" },
      { label: "Domain Expertise", href: "/what-we-do/domain-expertise" },
      { label: "Core Capabilities", href: "/what-we-do/core-capabilities" },
      ...capabilities.map((c) => ({ label: c.title, href: `/what-we-do/core-capabilities#${c.id}` })),
    ],
  },
  {
    title: "Partners",
    links: partners.map((p) => ({ label: p.name, href: `/about/partners#${p.id}` })),
  },
  {
    title: "Insights",
    links: [
      { label: "All Insights", href: "/insights" },
      { label: "Whitepapers", href: "/insights/whitepapers" },
      { label: "Executive Briefs", href: "/insights/executive-briefs" },
      ...insights.map((i) => ({ label: i.title, href: `/insights/${i.slug}` })),
    ],
  },
  {
    title: "Success Stories",
    links: [{ label: "All Success Stories", href: "/success-stories" }, ...caseStudies.map((c) => ({ label: c.name, href: c.href }))],
  },
];

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />
      <PageHero eyebrow="Sitemap" title="Every page," highlight="in one place" description={<p>Find your way around After Concept.</p>} />
      <section className="w-full bg-white py-16 lg:py-20">
        <div className={`${CONTAINER} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10`}>
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 80}>
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200 font-sans">{g.title}</h2>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[14px] text-slate-600 hover:text-[#0a76db] transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
