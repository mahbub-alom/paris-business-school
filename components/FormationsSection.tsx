import React from "react";

interface FormationCard {
  title: string;
  href: string;
  bgClass: string;
  textClass: string;
}

const ROW_1: FormationCard[] = [
  {
    title: "Master in Management – Undergraduate Cycle",
    href: "https://www.psbedu.paris/en/programs/master-in-management",
    bgClass: "bg-[#0F5132]",
    textClass: "text-white",
  },
  {
    title: "Master in Management – Master's Degree",
    href: "https://www.psbedu.paris/en/programs/masters",
    bgClass: "bg-[#D97706]",
    textClass: "text-white",
  },
  {
    title: "Bachelors",
    href: "https://www.psbedu.paris/en/programs/bachelors",
    bgClass: "bg-[#F1F5F9]",
    textClass: "text-black",
  },
];

const ROW_2: FormationCard[] = [
  {
    title: "MSc / Masters of Science",
    href: "https://www.psbedu.paris/en/programs/master-of-science",
    bgClass: "bg-[#1E293B]",
    textClass: "text-white",
  },
  {
    title: "Executive Education",
    href: "https://www.psbedu.paris/en/programs/executive-education",
    bgClass: "bg-black",
    textClass: "text-white",
  },
];

function FormationTile({ card }: { card: FormationCard }) {
  return (
    <a
      href={card.href}
      target="_blank"
      rel="noreferrer"
      className={`group relative flex flex-col justify-between p-7 md:p-8 min-h-[175px] md:min-h-[205px] transition-transform duration-200 hover:-translate-y-1 ${card.bgClass} ${card.textClass}`}
    >
      <h4 className="text-xl md:text-2xl font-medium leading-snug pr-4">
        {card.title}
      </h4>
      <div className="flex justify-end items-end mt-6">
        <span className="text-3xl leading-none transition-transform duration-200 group-hover:translate-x-1.5">
          →
        </span>
      </div>
    </a>
  );
}

export default function FormationsSection() {
  return (
    <section id="programs" className="max-w-[1320px] mx-auto px-4 lg:px-6 pt-12 pb-10 space-y-10">
      {/* Mobile accreditations image */}
      <div className="md:hidden flex justify-center">
        <img
          src="/images/accreds-colors.webp"
          alt="Accreditations"
          className="max-h-20 w-auto object-contain"
        />
      </div>

      {/* Section Title */}
      <div>
        <h2 className="arrow-right-magenta text-3xl md:text-4xl font-medium tracking-tight">
          Our Programs
        </h2>
      </div>

      {/* Program Cards Grid */}
      <div className="space-y-4">
        {/* Row 1: 3 equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ROW_1.map((card) => (
            <FormationTile key={card.title} card={card} />
          ))}
        </div>

        {/* Row 2: Offset 2-col spacer + 2 4-col cards (total 12-col grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="hidden md:block md:col-span-2" />
          {ROW_2.map((card) => (
            <div key={card.title} className="md:col-span-4">
              <FormationTile card={card} />
            </div>
          ))}
        </div>
      </div>

      {/* Program Finder Banner */}
      <div className="bg-[#0F5132] text-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-6 h-full">
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/pf-mobile.webp" />
              <img
                src="/images/pf-desktop.webp"
                alt="Paris Business School Program Finder"
                className="w-full h-full max-h-[340px] object-cover"
              />
            </picture>
          </div>
          <div className="md:col-span-6 p-7 md:p-10 lg:p-12 space-y-4">
            <h3 className="text-2xl md:text-3xl font-medium leading-tight">
              Which program is right for you?
            </h3>
            <p className="text-white/90 text-base leading-relaxed">
              Find the program that matches your career goals with our
              personalized orientation tool.
            </p>
            <div className="pt-2">
              <a
                href="https://quiz.psbedu.paris/programs-paris-school-of-business-en"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-magenta-psb hover:!text-white hover:!border-white"
              >
                Find Your Program
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
