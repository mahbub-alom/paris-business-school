import React from "react";

const STATS = [
  {
    value: "+4,000",
    label: "Students per year",
    bg: "bg-[#0F5132]",
  },
  {
    value: "2015",
    label: "Creation of the Paris Business School brand",
    bg: "bg-[#D97706]",
  },
  {
    value: "+20,000",
    label: "Alumni worldwide",
    bg: "bg-black",
  },
];

const PORTRAITS = [
  {
    name: "Judith Franco",
    role: "Co-founder of Accounting Firm Efragex",
    image: "/images/portrait-judith.webp",
    quote: "I was driven by my desire for independence",
    excerpt:
      "After several years working at an accounting firm, I felt the need to build a project in my own image, aligned with my values and vision for the profession. Partnering with my brother-in-law Jérémy reinforced that decision...",
    href: "https://www.psbedu.paris/en/news/portraits/judith-franco",
  },
  {
    name: "Clara Zambuto",
    role: "Founder of Casa Del Doggo",
    image: "/images/portrait-clara.webp",
    quote: "My studies at Paris Business School were a true springboard",
    excerpt:
      "I have always had a passion for project management and creativity, and Paris Business School allowed me to connect with people who shared an entrepreneurial spirit. That environment sparked my desire to launch my own company...",
    href: "https://www.psbedu.paris/en/news/casa-del-doggo",
  },
  {
    name: "Jean-Marcel Touzet",
    role: "Co-founder and Marketing Director of Haiku",
    image: "/images/portrait-jean.webp",
    quote: "I have always been drawn to building and innovating",
    excerpt:
      "It was at Paris Business School that my entrepreneurial mindset truly took shape. The school gave me the right environment to sharpen my skills, learn new ones, and build a strong foundation alongside like-minded peers...",
    href: "https://www.psbedu.paris/en/news/portraits/jean-marcel-touzet",
  },
];

export default function InternationalStatsSection() {
  return (
    <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10 space-y-10">
      {/* International + Stats */}
      <div className="space-y-6">
        <div className="max-w-4xl space-y-3">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#D97706] tracking-tight">
            International Outlook
          </h2>
          <p className="text-base leading-relaxed text-neutral-800">
            The international ecosystem built by Paris Business School around
            student exchange programs, global partnerships, and strategic
            alliances encourages worldwide student mobility. Studying abroad is
            enriched by our multicultural campus dimension. Far beyond acquiring
            language skills, students experience diverse working methods that
            serve as a true career accelerator.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.value}
              className={`${stat.bg} text-white p-7 md:p-8 flex flex-col justify-center min-h-[140px]`}
            >
              <div className="text-4xl md:text-5xl font-semibold tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-white/90 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alumni Portraits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTRAITS.map((person) => (
          <article
            key={person.name}
            className="bg-[#F1F5F9] p-6 lg:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              {/* Header: Photo + Name/Role */}
              <div className="flex items-center gap-4">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-[115px] h-[142px] object-cover rounded-[10px] shrink-0"
                />
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-black leading-tight">
                    {person.name}
                  </h3>
                  <p className="text-xs md:text-sm text-neutral-700 leading-snug">
                    {person.role}
                  </p>
                </div>
              </div>

              {/* Quote & Excerpt */}
              <div className="space-y-3">
                <h4 className="text-lg md:text-xl font-medium text-[#0F5132] leading-snug">
                  {person.quote}
                </h4>
                <p className="text-sm leading-relaxed text-neutral-800">
                  {person.excerpt}
                </p>
              </div>
            </div>

            <div>
              <a
                href={person.href}
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-black-psb text-sm"
              >
                Read More
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
