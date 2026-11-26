"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/navigation";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const currentMenu = NAV_ITEMS.find((n) => n.id === activeMenu);
  const isMegaOpen = Boolean(currentMenu && currentMenu.columns);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-white border-b border-neutral-200/80"
      onMouseLeave={() => {
        setActiveMenu(null);
        setApplyOpen(false);
      }}
    >
      {/* Full-width Topbar */}
      <div className="w-full px-4 sm:px-6 lg:px-10 border-b border-neutral-100">
        {/* Top Row: Brand + Rankings + Actions */}
        <div className="flex items-center justify-between py-3 gap-4">
          {/* Left: Logo + Accreditations & Rankings */}
          <div className="flex items-center gap-4 lg:gap-6">
            <Link
              href="/"
              className="flex items-center shrink-0"
              title="Home - Paris Business School"
            >
              <img
                src="/images/logo.svg"
                alt="Paris Business School"
                className="h-9 lg:h-11 w-auto"
              />
            </Link>

            <div className="hidden md:flex items-center gap-3 pl-4 border-l border-neutral-200">
              <img
                src="/images/accreds-header.png"
                alt="EQUIS, AACSB, AMBA, CGE"
                className="h-8 lg:h-9 w-auto object-contain"
              />
              <img
                src="/images/qs-ranking.svg"
                alt="QS Ranking"
                className="h-8 lg:h-9 w-auto object-contain"
              />
              <img
                src="/images/ft-ranking.svg"
                alt="Financial Times Ranking"
                className="h-8 lg:h-9 w-auto object-contain"
              />
            </div>
          </div>

          {/* Right: Apply dropdown, Brochure, Phone, Contact */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Apply Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setApplyOpen((v) => !v)}
                className="cta-psb cta-magenta-psb text-sm px-5 py-2 flex items-center gap-2"
              >
                <span>Apply</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${applyOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`absolute right-0 mt-1.5 w-56 rounded-2xl bg-[#F1F5F9] shadow-lg py-2 z-50 border border-neutral-200 transition-all duration-200 ease-out origin-top ${
                  applyOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <a
                  href="https://application.psbedu.paris/en/catalogue"
                  target="_blank"
                  rel="noreferrer"
                  className="block px-4 py-2 text-sm text-black hover:text-[#D97706] font-medium transition-colors"
                >
                  Apply Online
                </a>
                <Link
                  href="/admissions/direct-admission"
                  className="block px-4 py-2 text-sm text-black hover:text-[#D97706] font-medium transition-colors"
                >
                  Application File
                </Link>
              </div>
            </div>

            <Link
              href="/admissions/master-in-management"
              className="cta-psb cta-blue-psb text-sm px-5 py-2"
            >
              Brochure
            </Link>

            <a
              href="https://application.psbedu.paris/en/request-personalized-appointment"
              target="_blank"
              rel="noreferrer"
              title="Book a Phone Appointment"
              className="p-1.5 text-black hover:text-[#D97706] transition-colors"
            >
              <i className="psb-icon icons-psb-telephone text-[1.75rem]" />
            </a>

            <Link
              href="/school/meet-us"
              title="Contact Us"
              className="p-1.5 text-black hover:text-[#D97706] transition-colors"
            >
              <i className="psb-icon icons-psb-contact text-[1.9rem]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href="https://application.psbedu.paris/en/catalogue"
              target="_blank"
              rel="noreferrer"
              className="cta-psb cta-magenta-psb text-xs px-3.5 py-1.5"
            >
              Apply Now
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation"
              className="p-2 text-black"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Contained Desktop Navigation Bar */}
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6">
        <nav className="hidden lg:flex items-center justify-between py-2">
          <ul className="w-full flex items-center justify-between gap-6 text-[0.95rem] font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeMenu === item.id;
              return (
                <li
                  key={item.id}
                  onMouseEnter={() => {
                    if (item.columns) setActiveMenu(item.id);
                    else setActiveMenu(null);
                  }}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`py-1.5 inline-block transition-colors duration-200 ${
                        item.isHighlight
                          ? "text-[#D97706] font-semibold hover:opacity-80"
                          : "text-black hover:text-[#D97706]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveMenu(isActive ? null : item.id)}
                      className={`group relative py-1.5 inline-flex items-center gap-1 cursor-pointer transition-colors duration-200 ${
                        isActive ? "text-[#D97706]" : "text-black hover:text-[#D97706]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`absolute left-0 bottom-0 h-[2px] bg-[#D97706] transition-all duration-200 ease-out ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Smoothly Animated Desktop Mega Menu Dropdown */}
      <div
        className={`hidden lg:block absolute left-0 right-0 w-full bg-white border-t border-b border-neutral-200 shadow-xl z-40 transition-all duration-200 ease-out origin-top ${
          isMegaOpen
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-2 pointer-events-none invisible"
        }`}
      >
        {currentMenu && currentMenu.columns && (
          <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-8">
            {currentMenu.columns.map((col, idx) => (
              <div key={idx} className="space-y-3">
                {col.heading && (
                  <h4 className="text-sm font-semibold text-[#0F5132] uppercase tracking-wide border-b border-neutral-200 pb-1.5">
                    {col.heading}
                  </h4>
                )}
                <ul className="space-y-2">
                  {col.items.map((link) => (
                    <li key={link.slug}>
                      <Link
                        href={link.href}
                        onClick={() => setActiveMenu(null)}
                        className="group flex items-center gap-1.5 text-sm text-neutral-800 hover:text-[#D97706] transition-all duration-150 hover:translate-x-1"
                      >
                        <span className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 text-[#D97706] transition-all duration-150">
                          →
                        </span>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 max-h-[80vh] overflow-y-auto px-4 py-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <div key={item.id} className="border-b border-neutral-100 pb-2">
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 font-semibold text-[#D97706]"
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.id ? null : item.id)
                    }
                    className="w-full flex items-center justify-between py-2 font-medium text-left"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#D97706]">
                      {mobileExpanded === item.id ? "−" : "+"}
                    </span>
                  </button>
                  {mobileExpanded === item.id && item.columns && (
                    <div className="pl-3 pb-2 space-y-3">
                      {item.columns.map((col, idx) => (
                        <div key={idx} className="space-y-1.5">
                          {col.heading && (
                            <p className="text-xs font-semibold text-[#0F5132] uppercase">
                              {col.heading}
                            </p>
                          )}
                          {col.items.map((link) => (
                            <Link
                              key={link.slug}
                              href={link.href}
                              onClick={() => setMobileOpen(false)}
                              className="block text-sm text-neutral-700 hover:text-[#D97706] py-0.5"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              href="/admissions/master-in-management"
              onClick={() => setMobileOpen(false)}
              className="cta-psb cta-blue-psb text-sm"
            >
              Brochure
            </Link>
            <a
              href="https://application.psbedu.paris/en/catalogue"
              target="_blank"
              rel="noreferrer"
              className="cta-psb cta-magenta-psb text-sm"
            >
              Apply Online
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
