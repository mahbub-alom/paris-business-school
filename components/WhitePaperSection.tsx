"use client";

import React, { useState } from "react";

const PROGRAMS = [
  "Master in Management (Grande École)",
  "Bachelor in International Management",
  "Bachelor in Tech for Management",
  "Master of Science in Management",
  "International MBA - Full Time",
];

export default function WhitePaperSection() {
  const [program, setProgram] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-[#F1F5F9] mt-8">
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-black leading-tight">
              &quot;International Experience: A Lever for Tomorrow&apos;s Leaders&quot;
            </h2>

            <div className="space-y-3 text-sm md:text-[0.95rem] leading-relaxed text-neutral-800">
              <p>
                Wondering whether studying <strong>abroad</strong> will truly
                make a difference on your resume?
              </p>
              <p>
                Produced with <strong>Le Figaro Étudiant</strong>, this{" "}
                <strong>White Paper</strong> breaks down the{" "}
                <strong>key skills</strong> sought by employers today:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Agility and adaptability</li>
                <li>Cross-cultural intelligence</li>
                <li>Mastery of technology and data challenges</li>
                <li>Sense of responsibility and global vision</li>
              </ul>
              <p>
                Discover why <strong>international experience</strong> has
                become a true <strong>career springboard</strong>.{" "}
                <strong>Download the White Paper</strong> and prepare for your
                future.
              </p>
            </div>

            {submitted ? (
              <div className="bg-white border-l-4 border-[#D97706] p-6 space-y-2 shadow-sm">
                <h3 className="text-lg font-semibold text-[#0F5132]">
                  Thank you, {firstName}!
                </h3>
                <p className="text-sm text-neutral-700">
                  Your request to download the White Paper{" "}
                  <strong>
                    &quot;International Experience: A Lever for Tomorrow&apos;s Leaders&quot;
                  </strong>{" "}
                  has been recorded for{" "}
                  <strong>{program || "your selected program"}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium text-[#D97706] underline cursor-pointer pt-1"
                >
                  Edit my request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-700 mb-1">
                    Program *
                  </label>
                  <select
                    required
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F5132]"
                  >
                    <option value="">Select a program</option>
                    {PROGRAMS.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-700 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-700 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone"
                      className="w-full bg-white border border-neutral-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#D97706]"
                  />
                  <span>
                    In accordance with data protection regulations, I agree to be
                    contacted by phone and other electronic means.
                  </span>
                </label>

                <button type="submit" className="cta-psb cta-magenta-psb">
                  Download the White Paper
                </button>

                <p className="text-[0.72rem] leading-relaxed text-neutral-600">
                  Paris Business School processes the collected data to
                  handle your information requests and guide your orientation.
                  By sharing your contact details, you consent to being
                  contacted by our advisors Monday through Friday from 9:30 AM
                  to 7:00 PM. Your data is retained for 3 years; please review
                  our{" "}
                  <a
                    href="https://www.psbedu.paris/en/personal-data"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-black"
                  >
                    Data Protection Policy
                  </a>{" "}
                  or email dpo@psbedu.paris.
                </p>
              </form>
            )}
          </div>

          {/* Right Book Mockups */}
          <div className="lg:col-span-6 flex flex-col gap-6 items-center">
            <img
              src="/images/livre-blanc-cover.webp"
              alt="White Paper Cover: International Experience"
              className="w-full max-w-[460px] h-auto object-contain drop-shadow-md"
            />
            <img
              src="/images/livre-blanc-inner.webp"
              alt="White Paper Inside Pages"
              className="w-full max-w-[480px] h-auto object-contain drop-shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
