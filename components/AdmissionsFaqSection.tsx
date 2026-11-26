"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  content: React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I choose a business school in Paris / Île-de-France?",
    content: (
      <p>
        It is essential to evaluate accreditations, degree recognition,
        international exposure, and corporate connections. Paris Business School is{" "}
        <a
          href="https://www.psbedu.paris/en/school/accreditations"
          target="_blank"
          rel="noreferrer"
          className="cta-link"
        >
          triple-accredited
        </a>{" "}
        by EQUIS, AACSB, and AMBA—placing it among the top 1% of business
        schools worldwide—and relies on a global network of partner universities
        as well as close corporate ties to boost student employability.
      </p>
    ),
  },
  {
    question: "What careers can you pursue after a business school?",
    content: (
      <div className="space-y-4">
        <p>
          A business school prepares graduates for careers in marketing,
          finance, consulting, entrepreneurship, or management across diverse
          industries. At Paris Business School, specialized tracks equip
          graduates for strategic roles in France and internationally.
        </p>
        <a
          href="https://www.psbedu.paris/en/faq-careers"
          target="_blank"
          rel="noreferrer"
          className="cta-psb cta-magenta-psb text-sm"
        >
          Discover Careers at Paris Business School
        </a>
      </div>
    ),
  },
  {
    question:
      "What are the guarantees of employability and degree recognition?",
    content: (
      <p>
        State-recognized degrees and international accreditations provide strong
        guarantees of academic quality and recognition. Paris Business School
        is triple-accredited (AACSB, EQUIS, AMBA) and a member of the
        Conférence des Grandes Écoles, attesting to its academic excellence and
        graduate career outcomes.
      </p>
    ),
  },
  {
    question: "How can I finance my tuition at a business school?",
    content: (
      <p>
        Financing can rely on scholarships, student loans, public grants, or
        work-study (apprenticeship) tracks. Paris Business School offers
        personalized support and{" "}
        <a
          href="https://www.psbedu.paris/en/student-life/financing"
          target="_blank"
          rel="noreferrer"
          className="cta-link"
        >
          various financing solutions
        </a>{" "}
        tailored to student profiles, including work-study programs that combine
        a salary with academic study.
      </p>
    ),
  },
  {
    question: "Is it possible to do a work-study program in Paris?",
    content: (
      <div className="space-y-4">
        <p>
          At Paris Business School, work-study (apprenticeship) tracks are
          available across several programs, including the Master in Management
          (Grande École), Bachelor programs, and our MSc Data Management.
        </p>
        <a
          href="https://www.psbedu.paris/en/career/work-study"
          target="_blank"
          rel="noreferrer"
          className="cta-psb cta-magenta-psb text-sm"
        >
          Work-Study at Paris Business School
        </a>
      </div>
    ),
  },
];

export default function AdmissionsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10 space-y-12">
      {/* Admissions */}
      <div className="space-y-6">
        <h2 className="arrow-right-magenta text-3xl md:text-4xl font-medium tracking-tight">
          How to Join the School?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
          {/* Card 1 */}
          <div className="lg:col-span-3 bg-[#F1F5F9] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-[#0F5132] leading-snug">
                1<sup>st</sup> Year Master in Management
              </h3>
              <p className="text-sm leading-relaxed text-neutral-800">
                Applications are submitted on Parcoursup via the{" "}
                <a
                  href="https://www.psbedu.paris/en/admissions/sesame"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-link"
                >
                  SESAME Exam
                </a>
                . It consists of a common written exam across 16 top business
                schools followed by an oral interview held on the Paris Business School campus.
              </p>
            </div>
            <div className="text-center">
              <a
                href="https://www.psbedu.paris/en/admissions/master-in-management"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-black-psb text-sm"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="lg:col-span-3 bg-[#F1F5F9] p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-[#0F5132] leading-snug">
                1<sup>st</sup> Year Bachelor Program
              </h3>
              <p className="text-sm leading-relaxed text-neutral-800">
                Applications are submitted through{" "}
                <a
                  href="https://www.psbedu.paris/en/admissions/parcoursup"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-link"
                >
                  Parcoursup
                </a>{" "}
                or directly online for international applicants. It includes an
                application review followed by an oral interview on campus.
              </p>
            </div>
            <div className="text-center">
              <a
                href="https://www.psbedu.paris/en/admissions/bachelor"
                target="_blank"
                rel="noreferrer"
                className="cta-psb cta-black-psb text-sm"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="md:col-span-2 lg:col-span-6 bg-[#F1F5F9] p-6 space-y-4">
            <h3 className="text-xl font-semibold text-[#0F5132]">
              Joining Our Other Programs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm leading-relaxed text-neutral-800">
              <div className="space-y-1.5">
                <p className="font-semibold text-black">1. Application</p>
                <p>
                  Applications are submitted via the{" "}
                  <a
                    href="https://application.psbedu.paris/en/catalogue"
                    target="_blank"
                    rel="noreferrer"
                    className="cta-link"
                  >
                    Apply Online
                  </a>{" "}
                  portal on our website.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-black">2. Interview</p>
                <p>
                  Once eligible, candidates are invited for a motivation
                  interview on the Paris Business School campus or online.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-black">3. Enrollment</p>
                <p>
                  Once admitted, future students finalize their enrollment by
                  completing the Registration File sent by our Admissions team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ + Phone Appointment */}
      <div className="space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#D97706] uppercase tracking-wide">
            Questions about our school and programs
          </p>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
            FAQ - Frequently Asked Questions
          </h2>
        </div>

        {/* Phone Appointment Banner */}
        <div className="bg-[#F1F5F9] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h3 className="arrow-right-magenta text-xl md:text-2xl font-medium">
              Book a Phone Appointment
            </h3>
            <p className="text-sm md:text-base text-neutral-800">
              For any questions regarding our school and our programs, our teams
              are available to speak with you one-on-one.
            </p>
          </div>
          <a
            href="https://application.psbedu.paris/en/request-personalized-appointment"
            target="_blank"
            rel="noreferrer"
            className="cta-psb cta-magenta-psb shrink-0"
          >
            Book a Personalized Call
          </a>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left py-2 cursor-pointer"
                >
                  <h3 className="text-base md:text-lg font-semibold text-black">
                    {item.question}
                  </h3>
                  <span className="text-2xl font-light text-[#D97706] shrink-0 w-6 text-center">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-2 pb-3 text-sm md:text-[0.95rem] leading-relaxed text-neutral-800 max-w-4xl">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
