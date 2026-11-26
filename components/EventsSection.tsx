import React from "react";

interface EventItem {
  dateShort: string;
  time: string;
  title: string;
  isFeatured?: boolean;
  ctaHref?: string;
}

const EVENTS: EventItem[] = [
  {
    dateShort: "12.12",
    time: "10am to 5pm",
    title: "12/12/2026 : Open House Day",
    isFeatured: true,
    ctaHref: "https://application.psbedu.paris/en/open-day-registration",
  },
  {
    dateShort: "11.28",
    time: "9am to 6pm",
    title: "11/28/2026 : Lycée Vauban Luxembourg",
  },
  {
    dateShort: "11.28",
    time: "10am to 5pm",
    title: "11/28/2026 : Studyrama Grandes Écoles Fair Paris",
  },
];

export default function EventsSection() {
  return (
    <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10 space-y-6">
      <div className="space-y-2">
        <h2 className="arrow-right-magenta text-3xl md:text-4xl font-medium tracking-tight">
          Discover the School
        </h2>
        <p className="text-base md:text-lg text-neutral-800">
          Open House Days, education fairs, webinars, workshops...{" "}
          <span className="font-medium">
            Find the dates for all our upcoming events.
          </span>
        </p>
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {EVENTS.map((ev) => (
          <div
            key={ev.title}
            className="bg-[#F1F5F9] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 min-h-[104px]"
          >
            <div className="flex items-center gap-4">
              <div
                className={`shrink-0 text-center pr-4 border-r border-neutral-300 ${
                  ev.isFeatured ? "text-[#D97706]" : "text-[#0F5132]"
                }`}
              >
                <div className="text-2xl font-semibold leading-none">
                  {ev.dateShort}
                </div>
                <div className="text-xs font-medium mt-1 whitespace-nowrap">
                  {ev.time}
                </div>
              </div>

              <div
                className={`text-sm md:text-[0.95rem] font-medium leading-snug ${
                  ev.isFeatured ? "text-[#D97706]" : "text-[#0F5132]"
                }`}
              >
                {ev.title}
              </div>
            </div>

            {ev.ctaHref && (
              <a
                href={ev.ctaHref}
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-magenta-psb text-xs px-4 py-1.5 shrink-0"
              >
                Register
              </a>
            )}
          </div>
        ))}
      </div>

      <div>
        <a
          href="https://www.psbedu.paris/en/school/meet-us"
          target="_blank"
          rel="noreferrer"
          className="cta-psb cta-black-psb"
        >
          View All Events
        </a>
      </div>
    </section>
  );
}
