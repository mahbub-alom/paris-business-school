import React from "react";

const QUICK_LINKS = [
  { label: "Admissions", href: "https://www.psbedu.paris/en/admissions" },
  { label: "Paris Business School Rankings", href: "https://www.psbedu.paris/en/school/rankings" },
  { label: "SESAME Exam", href: "https://www.psbedu.paris/en/admissions/sesame" },
  { label: "Data Management", href: "https://www.psbedu.paris/en/programs/msc-data-management" },
  { label: "Work-Study Programs (Master's)", href: "https://www.psbedu.paris/en/programs/masters" },
  { label: "Parcoursup", href: "https://www.psbedu.paris/en/admissions/parcoursup" },
  { label: "Master in Management", href: "https://www.psbedu.paris/en/programs/master-in-management" },
  { label: "Spring Intake 2026-2027", href: "https://www.psbedu.paris/en/admissions/spring-intake" },
  { label: "All News", href: "https://www.psbedu.paris/en/news" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/psbeduparis/?locale=en_US",
    icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@parisschoolofbusiness?_t=8qynQoVuc6a&_r=1",
    icon: "M9 12a4 4 0 104 4V4a5 5 0 005 5",
  },
  {
    name: "LinkedIn",
    href: "https://fr.linkedin.com/school/paris-school-of-business",
    icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/psbeduparis/",
    icon: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@PSBeduparis",
    icon: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z M9.75 15.02l5.75-3.27-5.75-3.27v6.54z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#233568] text-white">
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-12 space-y-10">
        {/* Top Row: Tagline + Social */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/15 pb-8">
          <p className="text-2xl md:text-3xl font-medium tracking-tight leading-tight">
            Build bridges,
            <br />
            shape a better world
          </p>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#D97706] hover:bg-[#D97706] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d={s.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1: Logo + Description + Address */}
          <div className="md:col-span-4 space-y-4">
            <div className="bg-white p-3 rounded-sm w-fit">
              <img
                src="/images/logo-blue.svg"
                alt="Paris Business School Logo"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">
              Paris Business School is a private higher education institution
              recognized by the French State. A triple-accredited business and
              management school (EQUIS, AACSB, and AMBA), offering programs from
              Bachelor to Doctorate level in full-time or work-study tracks.
            </p>
            <div className="text-sm text-neutral-200 space-y-1 pt-2">
              <p>16 rue Claude Bernard 75005 - Paris</p>
              <p>+33 (0)1 53 36 44 00</p>
              <a
                href="https://www.psbedu.paris/en/map"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D97706] font-medium hover:underline pt-1"
              >
                <span>→</span>
                <span>Campus Map</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-base font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#D97706] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: GGE + Qualiopi + Accreditations */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <img
                src="/images/gge-logo.webp"
                alt="Galileo Global Education"
                className="h-10 w-auto object-contain"
              />
              <p className="text-xs text-neutral-400 leading-relaxed">
                Paris Business School is a member of the Galileo Global
                Education France network — Simplified Joint-Stock Company with a
                share capital of €102,691,775 — 752 994 566 R.C.S Paris
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-200">
                Qualiopi Certified Training Organization
              </p>
              <div className="flex items-start gap-4">
                <img
                  src="/images/qualiopi-white.webp"
                  alt="Qualiopi"
                  className="h-12 w-auto object-contain shrink-0"
                />
                <div className="text-xs text-neutral-400 leading-relaxed">
                  The{" "}
                  <a
                    href="https://www.psbedu.paris/en/qualiopi-certification"
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-white hover:text-[#D97706]"
                  >
                    Qualiopi
                  </a>{" "}
                  certification has been awarded for the following categories of
                  actions: Training programs and Apprenticeship training
                  programs.
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-200">
                Accreditations
              </p>
              <div className="bg-white/95 p-2.5 rounded-sm w-fit">
                <img
                  src="/images/accreds-footer.webp"
                  alt="Paris Business School Accreditations"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.psbedu.paris/en/legal-notices"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Legal Notices
            </a>
            <a
              href="https://www.psbedu.paris/en/accessibility"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Accessibility: Partially Compliant
            </a>
          </div>
          <p>Copyright © 2026 Paris Business School</p>
        </div>
      </div>
    </footer>
  );
}
