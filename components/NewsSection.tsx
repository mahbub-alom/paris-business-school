"use client";

import React, { useState } from "react";

interface NewsItem {
  date: string;
  title: string;
  category: string;
  image: string;
  href: string;
}

const FEATURED_NEWS: NewsItem = {
  date: "December 15, 2025",
  title: "Paris Business School Achieves EQUIS Accreditation for the First Time",
  category: "School Life",
  image: "/images/news-equis.webp",
  href: "https://www.psbedu.paris/en/news/school-life/paris-school-business-equis-accreditation",
};

const SECONDARY_NEWS: NewsItem[] = [
  {
    date: "September 9, 2026",
    title:
      "Financial Times 2026: Paris Business School Enters the Global Top 20 Masters in Management",
    category: "School Life",
    image: "/images/news-ft.webp",
    href: "https://www.psbedu.paris/en/news/school-life/financial-times-ranking-2026",
  },
  {
    date: "January 27, 2026",
    title:
      "Paris Business School Ranked 6th in Le Figaro 2026 Bachelor in Management Ranking",
    category: "School Life",
    image: "/images/news-figaro.webp",
    href: "https://www.psbedu.paris/en/news/le-figaro-bachelors-ranking-2026",
  },
  {
    date: "February 23, 2026",
    title: "Thaïs Larché: Balancing High Performance and Commitment",
    category: "Student Portrait",
    image: "/images/news-thais.webp",
    href: "https://www.psbedu.paris/en/news/portraits/thais-larche",
  },
  {
    date: "April 14, 2026",
    title:
      "Risk Management: High-Demand Careers Facing New Financial Risks",
    category: "Our Expertise",
    image: "/images/news-risk.webp",
    href: "https://www.psbedu.paris/en/news/expertise/risk-management",
  },
];

export default function NewsSection() {
  const [playDeanVideo, setPlayDeanVideo] = useState(false);

  return (
    <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10 space-y-10">
      <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
        School News
      </h2>

      {/* Dean's Conversation Video Block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#F1F5F9]/60 p-4 md:p-6">
        <div className="md:col-span-4 aspect-video bg-black relative overflow-hidden">
          {playDeanVideo ? (
            <iframe
              src="https://www.youtube.com/embed/JCW-9MIcxig?autoplay=1"
              title="Dean's Conversation #3 | Why is research at the heart of a Business School?"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlayDeanVideo(true)}
              aria-label="Play Dean's Conversation video"
              className="group relative w-full h-full block cursor-pointer"
            >
              <img
                src="/images/video-dean-thumb.webp"
                alt="Dean's Conversation #3"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            </button>
          )}
        </div>

        <div className="md:col-span-8 p-2 md:p-4 space-y-3">
          <h3 className="arrow-right-magenta text-2xl font-medium">
            Dean&apos;s Conversation
          </h3>
          <p className="text-sm md:text-base text-neutral-800 leading-relaxed">
            Dean’s Conversation gives the floor to Olivier Aptel, Dean of Paris Business School, on the major challenges shaping higher education
            and the modern workplace today.
          </p>
          <p className="text-sm md:text-base text-neutral-800 leading-relaxed">
            Through this short and direct video series, he shares his vision,
            convictions, and perspective on how student journeys are evolving.
          </p>
          <p className="text-sm md:text-base font-medium text-[#0F5132]">
            In this episode: Why is research at the heart of Business Schools?
          </p>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Featured Left Card */}
        <a
          href={FEATURED_NEWS.href}
          target="_blank"
          rel="noreferrer"
          className="group lg:col-span-6 bg-[#F1F5F9] flex flex-col overflow-hidden"
        >
          <div className="overflow-hidden aspect-[552/400]">
            <img
              src={FEATURED_NEWS.image}
              alt={FEATURED_NEWS.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-6 flex flex-col justify-between flex-1 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-medium text-neutral-600">
                {FEATURED_NEWS.date}
              </span>
              <h3 className="text-xl md:text-2xl font-medium text-black group-hover:text-[#D97706] transition-colors leading-snug">
                {FEATURED_NEWS.title}
              </h3>
            </div>
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wider text-[#0F5132] border-b border-[#0F5132] pb-0.5">
              {FEATURED_NEWS.category}
            </span>
          </div>
        </a>

        {/* Secondary 2x2 Grid */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SECONDARY_NEWS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-[#F1F5F9] flex flex-col overflow-hidden"
            >
              <div className="overflow-hidden aspect-[260/177]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-neutral-600">
                    {item.date}
                  </span>
                  <h3 className="text-sm md:text-[0.95rem] font-medium text-black group-hover:text-[#D97706] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-block w-fit text-[0.7rem] font-semibold uppercase tracking-wider text-[#0F5132] border-b border-[#0F5132] pb-0.5">
                  {item.category}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* All News CTA */}
      <div className="text-center pt-2">
        <a
          href="https://www.psbedu.paris/en/news"
          target="_blank"
          rel="noreferrer"
          className="cta-psb cta-black-psb"
        >
          All News
        </a>
      </div>
    </section>
  );
}
