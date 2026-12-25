import React from "react";

const testimonials = [
  {
    name: "Ed Zarecor",
    role: "Director of Engineering",
    companyLogo: "edX",
    quote: "Arbisoft has been a valued partner to edX since 2013. We work with their engineers day in and day out to advance the Open edX platform and support our learners across the world.",
    image: "/section2.png" 
  },
  {
    name: "Miki Goyal",
    role: "VP Of Engineering",
    companyLogo: "Reify HEALTH",
    quote: "Working with this team has dramatically improved our product delivery timeline and quality.",
    image: "/section2.png"
  },
  {
    name: "Jake Peters",
    role: "CEO & Co-Founder",
    companyLogo: "payperks",
    quote: "An incredible experience from start to finish. They truly understand our business needs.",
    image: "/section2.png"
  },
  {
    name: "Jane Doe",
    role: "Product Manager",
    companyLogo: "TechCorp",
    quote: "The best engineering partner we have ever worked with. Highly recommended for any complex project.",
    image: "/section2.png"
  }
];

export default function TestimonialsCarousel() {
  return (
    <section className="ac-section w-full bg-slate-50 border-b border-slate-200 relative overflow-hidden font-sans">
      <div className="ac-container relative">
        <h2 className="ac-h2 text-slate-900 mb-10 lg:mb-12 text-left max-w-2xl">
          In The Words of Those We Build With
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 w-full">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="relative bg-[#0b1221] border border-[#1e293b] hover:border-[#0a76db] flex flex-col justify-between p-6 sm:p-7 rounded-2xl shadow-[0_8px_24px_-12px_rgba(15,23,42,0.35)] hover:shadow-[0_16px_32px_-12px_rgba(10,118,219,0.35)] transition-all duration-300 group min-h-[300px] sm:min-h-[340px] lg:aspect-[3/4] lg:min-h-0 w-full cursor-default"
            >
              {/* Top: Quote Icon & Company Logo */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <svg 
                  className="w-7 h-7 text-[#0a76db]/80 group-hover:text-[#0a76db] transition-colors" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <span className="text-[13px] sm:text-sm font-semibold tracking-tight text-white/75 group-hover:text-white transition-colors">
                  {t.companyLogo}
                </span>
              </div>

              {/* Middle: Testimonial Quote */}
              <div className="flex-1 flex items-center py-2">
                <p className="text-[15px] leading-relaxed text-slate-200 line-clamp-6 m-0 font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Bottom: Author Info */}
              <div className="pt-4 border-t border-white/10 mt-auto">
                <div className="font-display text-[15px] font-semibold text-white mb-1 truncate leading-tight">
                  {t.name}
                </div>
                <div className="text-[13px] text-slate-400 truncate leading-tight">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

