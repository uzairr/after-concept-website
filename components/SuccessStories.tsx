import React from 'react';

const stories = [
  {
    title: "MBC",
    image: "/images/project-mbc-card.jpg",
    link: "#"
  },
  {
    title: "LandDesign",
    image: "/images/project-landdesign-card.jpg",
    link: "/case-studies/landdesign"
  },
  {
    title: "PriceWatch",
    image: "/images/project-pricewatch-card.jpg",
    link: "#"
  },
  {
    title: "Internal Angular Project",
    image: "/images/case-studies/angular-case-study-cover.jpg",
    link: "/success-stories/internal-angular-project"
  }
];

export default function SuccessStories() {
  return (
    <section className="ac-section w-full bg-[#11458A] flex flex-col overflow-hidden box-border font-sans">
      <div className="ac-container flex flex-col">
        
        <h2 className="ac-h2 text-white mb-10 lg:mb-12 shrink-0 max-w-3xl">
          Our Success Stories, Creating Change For The Better
        </h2>
        
        <ul className="w-full !ml-0 !pl-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stories.map((story, i) => (
            <li 
              key={i} 
              className="flex flex-col bg-white w-full rounded-2xl overflow-hidden shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-auto"
            >
              <div className="relative w-full aspect-[5/4] overflow-hidden bg-gray-200 shrink-0">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-white px-5 sm:px-6 py-5 flex flex-col justify-center border-t border-slate-100 shrink-0">
                <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-2">{story.title}</h3>
                <a href={story.link} className="flex items-center gap-2 text-[#0a76db] hover:text-[#085ab3] transition-colors font-semibold text-xs uppercase tracking-wider">
                  Read More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </li>
          ))}
        </ul>
        
      </div>
    </section>
  );
}
