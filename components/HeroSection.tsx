import React from "react";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[calc(100dvh-64px)] lg:min-h-[calc(100dvh-110px)] overflow-hidden flex justify-center"
    >
      {/* Background Image (Responsive) */}
      <picture className="absolute inset-0 w-full h-full -z-0">
        <source media="(max-width: 767px)" srcSet="/images/hero-mobile.webp" />
        <img
          src="/images/hero-desktop.webp"
          alt="Paris Business School - Delta Campus"
          className="w-full h-full object-cover brightness-[84%]"
        />
      </picture>

      {/* Main Content (w-85 centered, matching psbedu.paris/en) */}
      <div className="relative z-10 w-[85%] flex flex-col pt-12 lg:pt-24 pb-6">
        {/* Heading */}
        <div className="text-white font-medium text-[2.5rem] leading-[2.5rem] md:text-[3.75rem] md:leading-[3.75rem] lg:text-[6rem] lg:leading-[6rem] tracking-[-0.06em] mb-2">
          <p className="m-0">
            Paris
            <br />
            Business
            <br />
            School
          </p>
        </div>

        {/* Subtitle */}
        <h1 className="text-white font-semibold text-[1.2rem] leading-[0.93] md:text-[1.5rem] md:leading-[1.6rem] lg:text-[2.5rem] lg:leading-[2.6rem] tracking-[-0.04em] m-0">
          School of Business &amp; Management
        </h1>

        {/* Desktop CTAs (w-80 centered, 3 equal-width buttons) */}
        <div className="hidden lg:flex self-center justify-center w-[80%] my-[6%]">
          <div className="w-full flex gap-8 justify-center">
            <div className="flex-1">
              <a
                href="https://www.psbedu.paris/en/programs"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-blue-psb !w-full !py-[1.3rem] !text-[1.5rem] !font-semibold"
              >
                Our programs
              </a>
            </div>
            <div className="flex-1">
              <a
                href="https://application.psbedu.paris/en/catalog"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-magenta-psb !w-full !py-[1.3rem] !text-[1.5rem] !font-semibold"
              >
                Apply online
              </a>
            </div>
            <div className="flex-1">
              <a
                href="https://www.psbedu.paris/en/international/international-campus-paris"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-black-psb !w-full !py-[1.3rem] !text-[1.5rem] !font-semibold"
              >
                Our new campus
              </a>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet CTAs (w-80 centered, 2 stacked buttons) */}
        <div className="flex lg:hidden self-center justify-center w-[80%] my-[24%] sm:my-[16%]">
          <div className="w-full flex flex-col gap-4">
            <a
              href="https://www.psbedu.paris/en/programs"
              target="_blank"
              rel="noreferrer"
              className="cta-psb cta-blue-psb !w-full !py-[0.6rem] !text-[1rem] !font-semibold"
            >
              Our programs
            </a>
            <a
              href="https://application.psbedu.paris/en/catalog"
              target="_blank"
              rel="noreferrer"
              className="cta-psb cta-magenta-psb !w-full !py-[0.6rem] !text-[1rem] !font-semibold"
            >
              Apply online
            </a>
          </div>
        </div>

        {/* Desktop Circular Scroll-Down Arrow */}
        <a
          href="#programs"
          aria-label="Explore our programs"
          className="hidden lg:flex self-center justify-center items-center mt-auto w-12 h-12 rounded-full border-[3px] border-white animate-bounce cursor-pointer"
        >
          <img
            src="/images/arrow-down-white.svg"
            alt="Arrow down"
            className="w-6 h-6"
          />
        </a>
      </div>
    </section>
  );
}
