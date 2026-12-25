"use client";

import React, { useState, useEffect } from "react";

const dummyCards = [
  {
    id: 1,
    tag: "Why Market Leaders Trust Us",
    title:
      "Built an Intelligent Quoting Engine for Construction & Renovation Projects",
    stats: [
      {
        value: "€17.2K",
        label: "Revenue Generated",
      },
      {
        value: "7+",
        label: "Active Estimations",
      },
    ],
    image: "/images/project-mbc-v3.jpg",
  },
  {
    id: 2,
    tag: "Why Market Leaders Trust Us",
    title:
      "Unified Analytics Platform Connecting Cities, Projects, and Development Data",
    stats: [
      {
        value: "6+",
        label: "Active Jurisdictions",
      },
      {
        value: "4,300+",
        label: "Projects Tracked",
      },
    ],
    image: "/images/project-landdesign-v4.jpg",
  },
  {
    id: 3,
    tag: "Why Market Leaders Trust Us",
    title:
      "Built a Price Intelligence Engine Tracking 120K+ Products Across 9 Retailers",
    stats: [
      {
        value: "120K+",
        label: "Products Monitored",
      },
      {
        value: "9+",
        label: "Competitor Retailers Tracked",
      },
    ],
    image: "/images/project-pricewatch-v4.jpg",
  },
];

export default function CarouselSection() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const goToSlide = (nextIndex: number) => {
    setCurrent(nextIndex);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % dummyCards.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + dummyCards.length) % dummyCards.length);
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // Auto-play effect: advances slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % dummyCards.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="w-full bg-white pt-14 md:pt-20 pb-12 md:pb-16 relative overflow-hidden">
      {/* Inner Container */}
      <div className="ac-container relative flex flex-col">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-1 sm:left-2 lg:left-3 top-[45%] -translate-y-1/2 w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:border-[#0a76db] hover:text-[#0a76db] z-10 shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition-colors cursor-pointer text-slate-800"
          aria-label="Previous slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-current"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-1 sm:right-2 lg:right-3 top-[45%] -translate-y-1/2 w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:border-[#0a76db] hover:text-[#0a76db] z-10 shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition-colors cursor-pointer text-slate-800"
          aria-label="Next slide"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-current"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        {/* Sliding Track with horizontal flex layout */}
        <div
          className="w-full overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {dummyCards.map((card) => (
              <div key={card.id} className="w-full flex-shrink-0 min-w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 items-center px-8 sm:px-12 lg:px-16">
                  {/* Left Content */}
                  <div className="flex flex-col">
                    <div className="inline-flex items-center px-3 py-1 bg-[#eaf3fd] text-[#0a76db] text-[12px] font-semibold tracking-wide uppercase border-l-[3px] border-l-[#0a76db] mb-4 rounded-r self-start">
                      {card.tag}
                    </div>

                    <h2 className="ac-h2 text-slate-900 max-w-[560px]">
                      {card.title}
                    </h2>

                    <div className="grid grid-cols-2 gap-6 sm:gap-10 mt-8 md:mt-10 max-w-[420px]">
                      {card.stats?.map((stat, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex flex-col pl-4 border-l-2 border-[#0a76db]/25"
                        >
                          <span className="font-display text-[28px] md:text-[32px] font-bold text-slate-900 leading-none tracking-tight">
                            {stat.value}
                          </span>
                          <span className="text-[13px] md:text-[14px] text-slate-500 font-normal leading-snug mt-2">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Image Box */}
                  <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] flex items-center justify-center bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-contain p-4 md:p-0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 3 Dots */}
        <div className="flex items-center justify-center gap-[12px] mt-10">
          {dummyCards.map((_, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className="flex items-center justify-center focus:outline-none p-0.5 cursor-pointer"
                aria-label={`Go to slide ${idx + 1}`}
              >
                {isActive ? (
                  <div className="w-[22px] h-[22px] rounded-full border-[1.8px] border-[#0a76db] flex items-center justify-center">
                    <div className="w-[7px] h-[7px] bg-[#0a76db] rounded-full" />
                  </div>
                ) : (
                  <div className="w-[9px] h-[9px] rounded-full bg-[#B8D8F8] hover:bg-[#8EC2F5] transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
