"use client";

import React, { useState } from "react";

export default function ExcellenceSection() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Blue Block with Video */}
        <div className="lg:col-span-7 bg-[#0F5132] text-white p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-6">
          <h2 className="text-3xl md:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.08]">
            A School of
            <br />
            Excellence in Paris
          </h2>

          <div className="relative w-full aspect-video bg-black overflow-hidden rounded-sm shadow-lg">
            {playVideo ? (
              <iframe
                src="https://www.youtube.com/embed/QaCmUA7aK_Q?autoplay=1"
                title="Paris Business School: One Campus, Worlds Collide"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlayVideo(true)}
                aria-label="Play campus presentation video"
                className="group relative w-full h-full block cursor-pointer"
              >
                <img
                  src="/images/video-campus-thumb.webp"
                  alt="Paris Business School: One Campus, Worlds Collide"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right Accreditations & Copy */}
        <div className="lg:col-span-5 flex flex-col justify-center px-2 lg:px-4 py-4 space-y-6">
          <div className="flex justify-center md:justify-start">
            <img
              src="/images/accreds-4.webp"
              alt="Paris Business School Accreditations"
              className="w-full max-w-[360px] h-auto object-contain"
            />
          </div>

          <div className="space-y-4 text-[0.95rem] leading-relaxed text-neutral-800">
            <p>
              Founded in 2015, Paris Business School is a triple-accredited
              Grande École business school recognized by EQUIS, AACSB, and AMBA.
              It is recognized both in France and internationally, and is a
              member of the Conférence des Grandes Écoles (CGE).
            </p>
            <p>
              Backed by the prestigious network of schools within Galileo Global
              Education (Art, Design, Tech, and more), it stands out through a
              unique pedagogical approach combining interdisciplinary skills and
              multicultural experiences.
            </p>
            <p>
              Located in the heart of Paris&apos;s 5th arrondissement at Campus
              Delta, its Paris campus offers an innovative learning environment
              that fosters cross-disciplinary synergies, creativity, and global
              openness.
            </p>
            <p>
              This distinctive combination empowers students to stand out and
              bring forward innovative ideas for a lasting impact on business
              and society.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
