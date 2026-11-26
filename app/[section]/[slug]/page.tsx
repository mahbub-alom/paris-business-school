import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { findSubmenuPage, getAllSubmenuParams } from "@/lib/navigation";

export function generateStaticParams() {
  return getAllSubmenuParams();
}

export default async function SubmenuPage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;
  const data = findSubmenuPage(section, slug);

  if (!data) {
    notFound();
  }

  const { sectionLabel, columnHeading, page, siblings } = data;

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Header />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-[#0F5132] text-white py-14 md:py-20">
          <div className="max-w-[1320px] mx-auto px-4 lg:px-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/80 font-medium">
              <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                Home
              </Link>
              <span>/</span>
              <span>{sectionLabel}</span>
              {columnHeading && (
                <>
                  <span>/</span>
                  <span>{columnHeading}</span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              {page.label}
            </h1>
            <p className="text-base sm:text-lg text-white/90 max-w-3xl leading-relaxed">
              {page.summary}
            </p>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="max-w-[1320px] mx-auto px-4 lg:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Content Column */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-[#F1F5F9] p-7 md:p-9 space-y-5">
                <h2 className="arrow-right-magenta text-2xl font-semibold text-black">
                  Key Highlights
                </h2>
                <ul className="space-y-3">
                  {page.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base text-neutral-800 leading-relaxed"
                    >
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#D97706] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 text-base text-neutral-800 leading-relaxed">
                <h3 className="text-xl font-semibold text-[#0F5132]">
                  Paris Business School — Excellence in Management Education
                </h3>
                <p>
                  At Paris Business School, every academic and student-life
                  initiative is designed to connect rigorous scholarship with
                  real-world corporate impact. Located in Paris&apos;s 5th
                  arrondissement at Campus Delta, our community brings together
                  international faculty, ambitious students, and global industry
                  partners.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href="https://application.psbedu.paris/en/catalogue"
                    target="_blank"
                    rel="noreferrer"
                    className="cta-psb cta-magenta-psb"
                  >
                    Apply Online
                  </a>
                  <Link href="/" className="cta-psb cta-blue-psb">
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar: Sibling Pages */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#F1F5F9] p-6 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F5132] border-b border-neutral-300 pb-2">
                  More in {sectionLabel}
                </h3>
                <ul className="space-y-2.5">
                  {siblings.map((sib) => {
                    const isCurrent = sib.slug === page.slug;
                    return (
                      <li key={sib.slug}>
                        <Link
                          href={sib.href}
                          className={`block text-sm py-1 transition-colors ${
                            isCurrent
                              ? "font-semibold text-[#D97706]"
                              : "text-neutral-700 hover:text-[#D97706]"
                          }`}
                        >
                          {sib.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
