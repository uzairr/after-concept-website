"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CONTAINER, PageHero, SectionHeading, Reveal, CtaBand } from "./ui";
import { InsightGrid } from "./cards";
import { insights } from "./data";

type Filter = "all" | "Whitepaper" | "Executive Brief";

const tabs: { key: Filter; label: string; href: string }[] = [
  { key: "all", label: "All Insights", href: "/insights" },
  { key: "Whitepaper", label: "Whitepapers", href: "/insights/whitepapers" },
  { key: "Executive Brief", label: "Executive Briefs", href: "/insights/executive-briefs" },
];

const copy: Record<Filter, { eyebrow: string; title: string; highlight: string; description: string; heading: string }> = {
  all: {
    eyebrow: "Insights",
    title: "Ideas Worth",
    highlight: "Pondering",
    description: "Whitepapers and executive briefs from After Concept on data and AI, modernization, and the decisions technology leaders face.",
    heading: "Featured Insights",
  },
  Whitepaper: {
    eyebrow: "Insights · Whitepapers",
    title: "In-depth research",
    highlight: "and reports",
    description: "Long-form research on how organizations move data, insight and decisions to where they create value.",
    heading: "Whitepapers",
  },
  "Executive Brief": {
    eyebrow: "Insights · Executive Briefs",
    title: "Concise insights for",
    highlight: "decision makers",
    description: "Short, focused briefs that reframe technology choices as the business decisions they really are.",
    heading: "Executive Briefs",
  },
};

export default function InsightsListing({ filter }: { filter: Filter }) {
  const items = filter === "all" ? insights : insights.filter((i) => i.tagType === filter);
  const c = copy[filter];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Header />
      <PageHero eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} description={<p>{c.description}</p>} image="/images/hero-bg-data-orig.jpg" />

      <section className="w-full bg-white py-14 lg:py-20">
        <div className={CONTAINER}>
          <Reveal className="flex flex-wrap gap-2 mb-10">
            {tabs.map((t) => {
              const count = t.key === "all" ? insights.length : insights.filter((i) => i.tagType === t.key).length;
              const active = t.key === filter;
              return (
                <Link
                  key={t.key}
                  href={t.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    active ? "bg-[#0a76db] border-[#0a76db] text-white" : "border-slate-200 text-slate-600 hover:border-[#0a76db] hover:text-[#0a76db]"
                  }`}
                >
                  {t.label} <span className={active ? "text-white/70" : "text-slate-400"}>({count})</span>
                </Link>
              );
            })}
          </Reveal>
          <Reveal>
            <SectionHeading title={c.heading} />
          </Reveal>
          <InsightGrid items={items} />
        </div>
      </section>

      <CtaBand
        eyebrow="Put ideas into practice"
        title="Have a challenge these insights speak to?"
        description="Tell us about it. Our team will review your message, set up a discovery call, and come back with a proposal specific to what you're building."
        secondary={{ href: "/what-we-do/core-capabilities", label: "Explore Core Capabilities" }}
      />
      <Footer />
    </div>
  );
}
