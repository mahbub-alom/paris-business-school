export interface NavLinkItem {
  label: string;
  slug: string;
  href: string;
  summary: string;
  highlights: string[];
}

export interface NavColumn {
  heading?: string;
  items: NavLinkItem[];
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  isHighlight?: boolean;
  columns?: NavColumn[];
}

function makeItem(
  section: string,
  slug: string,
  label: string,
  summary: string,
  highlights: string[]
): NavLinkItem {
  return {
    label,
    slug,
    href: `/${section}/${slug}`,
    summary,
    highlights,
  };
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "school",
    label: "School",
    columns: [
      {
        items: [
          makeItem(
            "school",
            "who-we-are",
            "About Us",
            "Founded in 2015, Paris Business School is a triple-accredited business and management school located in the heart of Paris.",
            [
              "Member of the Conférence des Grandes Écoles (CGE)",
              "Interdisciplinary curriculum blending business, tech, and design",
              "Over 4,000 students and 20,000 alumni worldwide",
            ]
          ),
          makeItem(
            "school",
            "accreditations",
            "Accreditations & Labels",
            "Paris Business School holds the prestigious triple crown of international business school accreditations: EQUIS, AACSB, and AMBA.",
            [
              "EQUIS accredited for academic rigor and international impact",
              "AACSB accredited among the top 6% of business schools globally",
              "AMBA accredited for MBA and executive management excellence",
            ]
          ),
          makeItem(
            "school",
            "rankings",
            "Rankings",
            "Recognized in France and internationally by the Financial Times, QS, and Le Figaro Étudiant for academic quality and graduate employability.",
            [
              "Top 20 worldwide in Financial Times Masters in Management",
              "6th place in Le Figaro 2026 Bachelor in Management ranking",
              "High international mobility and salary progression scores",
            ]
          ),
          makeItem(
            "school",
            "campus",
            "The New Campus",
            "Campus Delta in Paris's 5th arrondissement provides collaborative learning spaces, innovation labs, and student hubs.",
            [
              "Located at 16 rue Claude Bernard, 75005 Paris",
              "Modern amphitheaters, co-working zones, and media studios",
              "Designed for cross-disciplinary synergy and sustainability",
            ]
          ),
          makeItem(
            "school",
            "meet-us",
            "Our Events",
            "Meet our admissions advisors, faculty, and current students at Open House Days, international fairs, and online webinars.",
            [
              "On-campus Open House Days every semester",
              "Live Q&A webinars for international applicants",
              "1-on-1 personalized campus tours available year-round",
            ]
          ),
        ],
      },
      {
        items: [
          makeItem(
            "school",
            "csr-approach",
            "Our CSR Approach",
            "Paris Business School integrates sustainability, ethics, and social responsibility across every curriculum and campus initiative.",
            [
              "Dedicated CSR & Sustainability core modules",
              "Active student-led social and environmental associations",
              "Low-carbon campus operations and inclusive admissions",
            ]
          ),
          makeItem(
            "school",
            "news",
            "News",
            "Follow the latest achievements, rankings, research breakthroughs, and student stories from Paris Business School.",
            [
              "Institutional announcements and accreditation milestones",
              "Faculty insights on global markets and AI",
              "Alumni and student entrepreneurial spotlights",
            ]
          ),
          makeItem(
            "school",
            "networks",
            "Partnerships & Network",
            "Connected to over 150 partner universities and leading global corporations across five continents.",
            [
              "Dual-degree and exchange agreements worldwide",
              "Backed by the Galileo Global Education network",
              "Strong corporate advisory board shaping curricula",
            ]
          ),
          makeItem(
            "school",
            "faq-glossary",
            "Glossary",
            "Understand key French and international higher-education terms, degree levels, and accreditation standards.",
            [
              "Grade de Master, RNCP Level 6 & 7 explained",
              "ECTS credits and Bologna Process equivalency",
              "Work-study, apprenticeship, and internship tracks",
            ]
          ),
          makeItem(
            "school",
            "faq-careers",
            "Career Paths",
            "Explore the high-impact careers our graduates pursue in finance, consulting, marketing, data, and entrepreneurship.",
            [
              "92% employment rate within 6 months of graduation",
              "Dedicated Career Services coaching from Year 1",
              "Global alumni mentoring network",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "faculty-research",
    label: "Faculty & Research",
    columns: [
      {
        heading: "Faculty",
        items: [
          makeItem(
            "faculty-research",
            "faculty-members",
            "Faculty Members",
            "Our permanent international faculty combines academic excellence with real-world executive and consulting experience.",
            [
              "Over 80 permanent research-active professors",
              "International backgrounds across 25+ nationalities",
              "Mentorship-driven small-group seminars",
            ]
          ),
        ],
      },
      {
        heading: "Research at Paris Business School",
        items: [
          makeItem(
            "faculty-research",
            "about-research",
            "About Research",
            "Research at Paris Business School drives innovation in management, digital transformation, sustainable finance, and energy.",
            [
              "Peer-reviewed publications in top FT50 & CNRS journals",
              "Direct integration of research into classroom case studies",
              "Collaborative European research grants",
            ]
          ),
          makeItem(
            "faculty-research",
            "researchers",
            "Faculty Researchers",
            "Meet the scholars leading high-impact research chairs and academic publications at Paris Business School.",
            [
              "Specialists in AI, Risk Management, and Corporate Governance",
              "Regular contributors to international policy forums",
              "PhD and DBA doctoral supervision",
            ]
          ),
          makeItem(
            "faculty-research",
            "research-news",
            "Research News",
            "Recent academic papers, conference keynotes, and media appearances by our research faculty.",
            [
              "Monthly research highlights and working papers",
              "Cross-institutional symposia in Paris",
              "Open-access executive summaries",
            ]
          ),
          makeItem(
            "faculty-research",
            "awards",
            "Awards",
            "Academic distinctions and best-paper awards earned by Paris Business School researchers.",
            [
              "International Academy of Management distinctions",
              "Best Paper Awards in Finance and Sustainability",
              "National doctoral thesis prizes",
            ]
          ),
          makeItem(
            "faculty-research",
            "grants",
            "Active Grants",
            "Funded research initiatives supported by European, national, and corporate partners.",
            [
              "Horizon Europe and ANR collaborative projects",
              "Industry-sponsored innovation chairs",
              "Seed funding for emerging faculty research",
            ]
          ),
          makeItem(
            "faculty-research",
            "seminars",
            "Seminars",
            "Weekly academic seminars welcoming visiting scholars from leading universities worldwide.",
            [
              "Open to faculty, doctoral candidates, and MSc students",
              "Interdisciplinary workshops on Economics and Strategy",
              "Hybrid format from Campus Delta",
            ]
          ),
        ],
      },
      {
        heading: "Paris Business School Perspectives",
        items: [
          makeItem(
            "faculty-research",
            "perspectives-topics",
            "Perspectives by Topic",
            "Expert analysis and thought leadership on AI, sustainable finance, leadership, and geopolitical risk.",
            [
              "Actionable insights for business leaders",
              "Curated by thematic research clusters",
              "Updated weekly by faculty contributors",
            ]
          ),
          makeItem(
            "faculty-research",
            "faculty-in-the-news",
            "Faculty in the News",
            "Media interviews, op-eds, and commentary by Paris Business School professors in leading outlets.",
            [
              "Featured in Financial Times, Les Échos, and Le Monde",
              "Expert commentary on macroeconomic trends",
              "Podcast and broadcast appearances",
            ]
          ),
          makeItem(
            "faculty-research",
            "research-events",
            "Research Events",
            "Conferences, roundtables, and annual research days hosted on our Paris campus.",
            [
              "Annual International Finance & Risk Symposium",
              "Executive roundtables with corporate leaders",
              "Doctoral research colloquium",
            ]
          ),
        ],
      },
      {
        heading: "Chairs & Centers",
        items: [
          makeItem(
            "faculty-research",
            "newpic",
            "NewPIC",
            "The NewPIC Chair explores new paradigms in innovation, creativity, and digital business models.",
            [
              "Focus on AI-driven entrepreneurship and design thinking",
              "Corporate partnerships with tech leaders",
              "Student innovation challenges",
            ]
          ),
          makeItem(
            "faculty-research",
            "living-health",
            "Living Health",
            "The Living Health Chair investigates management, ethics, and innovation in healthcare ecosystems.",
            [
              "Collaboration with hospitals and med-tech startups",
              "Policy and organizational resilience studies",
              "Specialized electives for Master students",
            ]
          ),
          makeItem(
            "faculty-research",
            "crecc",
            "Energy & Climate Change Research Center",
            "CRECC conducts quantitative and policy research on energy transition, carbon markets, and climate finance.",
            [
              "Internationally recognized climate economics research",
              "Advisory input for European energy policy",
              "Annual Energy & Climate conference in Paris",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "programs",
    label: "Programs",
    columns: [
      {
        heading: "Master in Management (Grande École)",
        items: [
          makeItem(
            "programs",
            "master-in-management",
            "5-Year Curriculum",
            "Our flagship state-recognized Master in Management (Grade de Master) combining strong fundamentals with global immersion.",
            [
              "Years 1–3: Core business, international exchange, and internships",
              "Years 4–5: Specialization in English or French + work-study option",
              "Triple-accredited degree (EQUIS, AACSB, AMBA)",
            ]
          ),
          makeItem(
            "programs",
            "masters-in-finance",
            "Masters in Finance",
            "Specialized Master tracks in Corporate Finance, Risk Management, Audit, and Wealth Management.",
            [
              "CFA-aligned quantitative finance curriculum",
              "Trading room simulations and Bloomberg access",
              "Available in full-time or work-study format",
            ]
          ),
          makeItem(
            "programs",
            "masters-in-management",
            "Masters in Management",
            "Develop strategic leadership, consulting, and organizational management skills for global enterprises.",
            [
              "Real-world consulting projects with partner firms",
              "International study trips and dual-degree options",
              "Tailored career coaching for leadership roles",
            ]
          ),
          makeItem(
            "programs",
            "masters-in-marketing-data",
            "Masters in Marketing & Data",
            "Bridge creative brand strategy with data analytics, digital marketing, and consumer intelligence.",
            [
              "Hands-on analytics tools and AI marketing labs",
              "Luxury, retail, and tech industry case studies",
              "Strong placement in top agencies and tech firms",
            ]
          ),
          makeItem(
            "programs",
            "masters-in-business-entrepreneurship",
            "Masters in Business & Entrepreneurship",
            "Launch your venture or lead business development with incubator support and venture-creation workshops.",
            [
              "Access to the Paris Business School startup incubator",
              "Pitching sessions with angel investors and VCs",
              "International business development modules",
            ]
          ),
        ],
      },
      {
        heading: "Bachelors",
        items: [
          makeItem(
            "programs",
            "bachelor-international-management",
            "Bachelor in International Management",
            "A 3-year undergraduate degree focused on global business fundamentals, languages, and multicultural teamwork.",
            [
              "100% English or bilingual track options",
              "Mandatory international semester or internship",
              "3rd-year work-study option available",
            ]
          ),
          makeItem(
            "programs",
            "bachelor-tech-management",
            "Bachelor in Tech for Management",
            "A 3-year hybrid program uniting management foundations with data, coding, and digital product skills.",
            [
              "Built for future tech product managers and analysts",
              "Project-based learning with tech partners",
              "Direct pathway to MSc or Master in Management",
            ]
          ),
        ],
      },
      {
        heading: "Master of Science in Management",
        items: [
          makeItem(
            "programs",
            "msc-data-management",
            "Data Management",
            "Master data governance, analytics, and business intelligence to drive data-informed corporate strategy.",
            [
              "Work-study track available",
              "Python, SQL, and cloud data architecture",
              "High-demand roles in consulting and tech",
            ]
          ),
          makeItem(
            "programs",
            "msc-ai-business-analytics-cybersecurity",
            "AI, Business Analytics & Cybersecurity",
            "Taught in English, preparing leaders at the intersection of artificial intelligence, analytics, and enterprise security.",
            [
              "Applied machine learning for business decisions",
              "Cybersecurity risk and governance frameworks",
              "Industry certification preparation",
            ]
          ),
          makeItem(
            "programs",
            "msc-art-cultural-management",
            "Arts & Cultural Management",
            "Combine business acumen with deep expertise in museums, galleries, auction houses, and creative industries.",
            [
              "Taught in the cultural capital of Paris",
              "Visits and projects with leading cultural institutions",
              "Curatorial and arts-market economics",
            ]
          ),
          makeItem(
            "programs",
            "msc-international-finance",
            "International Finance",
            "Master corporate finance, M&A, financial markets, and international risk management in an English-taught MSc.",
            [
              "Bloomberg terminal training",
              "Preparation for CFA Level I & II",
              "Global banking and corporate treasury careers",
            ]
          ),
          makeItem(
            "programs",
            "msc-luxury-and-fashion-management",
            "Luxury & Fashion Management",
            "Immerse yourself in Parisian luxury, brand heritage, retail innovation, and sustainable fashion strategy.",
            [
              "Masterclasses with luxury maison executives",
              "Omnichannel retail and clienteling strategy",
              "Strong alumni network in LVMH, Kering, and Hermès",
            ]
          ),
          makeItem(
            "programs",
            "msc-marketing-analytics",
            "Marketing Analytics & Data Intelligence",
            "Transform customer data into winning growth strategies using predictive modeling and digital attribution.",
            [
              "CRM, e-commerce, and growth hacking labs",
              "Live client data consulting projects",
              "Global career placement support",
            ]
          ),
          makeItem(
            "programs",
            "msc-supply-chain-management",
            "Supply Chain Management",
            "Design resilient, sustainable global supply chains, procurement strategies, and logistics operations.",
            [
              "ERP simulation and lean operations",
              "Sustainable sourcing and green logistics",
              "High employability in multinational firms",
            ]
          ),
        ],
      },
      {
        heading: "Executive Education",
        items: [
          makeItem(
            "programs",
            "international-mba",
            "MBA - Master of Business Administration",
            "An intensive full-time MBA in Paris designed to accelerate international leadership careers.",
            [
              "AMBA accredited program",
              "Diverse cohort of experienced professionals",
              "Executive coaching and global study trip",
            ]
          ),
          makeItem(
            "programs",
            "mba-part-time",
            "MBA Part-time",
            "Flexible executive MBA format tailored for working managers seeking strategic advancement.",
            [
              "Weekend and evening executive schedule",
              "Immediate application to your organization",
              "Peer-to-peer executive network",
            ]
          ),
          makeItem(
            "programs",
            "executive-dba",
            "DBA - Doctorate of Business Administration",
            "The highest management qualification for senior executives conducting applied doctoral research.",
            [
              "Supervised by senior research faculty",
              "Flexible hybrid residency in Paris",
              "Publishable executive thesis",
            ]
          ),
          makeItem(
            "programs",
            "executive-programs",
            "Other Executive Programs",
            "Custom corporate training and short executive certificates for organizations and leaders.",
            [
              "Tailored in-company leadership academies",
              "Digital transformation and AI for executives",
              "Qualiopi certified training provider",
            ]
          ),
          makeItem(
            "programs",
            "short-programs",
            "Short Programs",
            "Intensive Summer and Winter Schools in Paris for international visiting students.",
            [
              "2- to 4-week credit-bearing modules",
              "Luxury, Entrepreneurship, and European Business tracks",
              "Cultural visits across Paris included",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    columns: [
      {
        heading: "Admissions by Program",
        items: [
          makeItem(
            "admissions",
            "master-in-management",
            "Master in Management",
            "Entry routes for 1st-year high school graduates (SESAME) and parallel admissions (Years 2, 3, 4).",
            [
              "Rolling admissions for international candidates",
              "Motivation interview on campus or online",
              "Personalized guidance from admissions advisors",
            ]
          ),
          makeItem(
            "admissions",
            "bachelor",
            "Bachelor",
            "Join our 3-year Bachelor programs via Parcoursup or direct international application.",
            [
              "File review + individual motivation interview",
              "Two intakes available: September and Spring",
              "Merit and diversity scholarships",
            ]
          ),
          makeItem(
            "admissions",
            "msc",
            "MSc",
            "Direct online application for 1-year and 2-year Master of Science specializations.",
            [
              "Open to 3-year or 4-year Bachelor degree holders",
              "English proficiency proof for English-taught tracks",
              "Fast admissions decision within 2 weeks",
            ]
          ),
          makeItem(
            "admissions",
            "mba",
            "MBA",
            "Selective admission for professionals with 3+ years of managerial or industry experience.",
            [
              "CV, academic transcripts, and recommendation letters",
              "Executive interview with the MBA Program Director",
              "Early-bird tuition waivers available",
            ]
          ),
          makeItem(
            "admissions",
            "dba",
            "DBA",
            "Doctoral admission based on executive experience and a preliminary research proposal.",
            [
              "Master's degree + significant executive experience",
              "Research proposal review by the Doctoral Committee",
              "Individual interview with the DBA Director",
            ]
          ),
        ],
      },
      {
        heading: "Admission Tracks",
        items: [
          makeItem(
            "admissions",
            "parcoursup",
            "Parcoursup",
            "Step-by-step guide for applying to our Bachelor programs through the French Parcoursup platform.",
            [
              "Key Parcoursup calendar milestones",
              "Tips for preparing your application file",
              "Oral interview preparation workshops",
            ]
          ),
          makeItem(
            "admissions",
            "sesame",
            "SESAME Exam",
            "Everything you need to know about the Concours SESAME entrance exam for 1st-year Master in Management.",
            [
              "Common written tests across 16 top schools",
              "Campus oral interviews at Paris Business School",
              "Free online preparation sessions",
            ]
          ),
          makeItem(
            "admissions",
            "direct-admission",
            "Direct Admission",
            "Parallel entry into Years 2, 3, or 4 for students transferring from universities or preparatory classes.",
            [
              "100% online application dossier",
              "English and motivation assessment",
              "Credit transfer evaluation",
            ]
          ),
          makeItem(
            "admissions",
            "tuition-and-financing",
            "Tuition & Financing",
            "Transparent tuition schedules, scholarships, student loans, and work-study funding options.",
            [
              "Merit-based and need-based scholarships",
              "Zero-tuition cost under work-study contracts",
              "Partner bank preferential student loans",
            ]
          ),
          makeItem(
            "admissions",
            "faq-admissions",
            "Admissions FAQ",
            "Answers to common questions about deadlines, visas, language requirements, and interviews.",
            [
              "Visa & Campus France support for international students",
              "Application fee waiver policies",
              "Deferred enrollment options",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "student-life",
    label: "Student Life",
    columns: [
      {
        heading: "Career Readiness",
        items: [
          makeItem(
            "student-life",
            "internships",
            "Internships",
            "Mandatory and optional internships each year to build hands-on experience in France or abroad.",
            [
              "Dedicated internship portal with 5,000+ annual offers",
              "CV and LinkedIn optimization workshops",
              "Academic credit validation",
            ]
          ),
          makeItem(
            "student-life",
            "work-study",
            "Work-Study Programs",
            "Combine paid corporate experience with academic study through apprenticeship and professionalization contracts.",
            [
              "Tuition fully covered by the host company",
              "Monthly salary while earning your degree",
              "Available in Bachelor Year 3, Master, and MSc",
            ]
          ),
          makeItem(
            "student-life",
            "partner-companies",
            "Partner Companies",
            "Collaborate with leading multinational corporations, consulting firms, and high-growth startups.",
            [
              "Annual Career Fairs on Campus Delta",
              "Company-sponsored business challenges",
              "Direct recruitment pipelines",
            ]
          ),
          makeItem(
            "student-life",
            "career-services",
            "Career Services",
            "Individualized career coaching from day one to help you define and achieve your professional goals.",
            [
              "1-on-1 mock interviews and assessment centers",
              "Salary negotiation and personal branding",
              "Lifetime alumni career support",
            ]
          ),
        ],
      },
      {
        heading: "Student Experience",
        items: [
          makeItem(
            "student-life",
            "hub",
            "The HUB",
            "A central student support desk for academic advising, international mobility, and campus well-being.",
            [
              "Dedicated student life coordinators",
              "Health, counseling, and disability support",
              "Administrative and visa assistance",
            ]
          ),
          makeItem(
            "student-life",
            "associations",
            "Student Associations",
            "Join over 30 active student clubs spanning sports, arts, finance, humanitarian aid, and entrepreneurship.",
            [
              "Student Union (BDE), Sports (BDS), and Arts (BDA)",
              "Junior Enterprise consulting projects",
              "Annual gala, ski trip, and cultural festivals",
            ]
          ),
          makeItem(
            "student-life",
            "housing",
            "Student Housing",
            "Practical guidance and partner residences to help you find accommodation in Paris.",
            [
              "Partnerships with Studapart and private residences",
              "Guarantor solutions for international students",
              "Neighborhood guides around the 5th arrondissement",
            ]
          ),
          makeItem(
            "student-life",
            "financing",
            "Financing Your Studies",
            "Explore scholarships, grants, campus jobs, and work-study opportunities.",
            [
              "CROUS and Erasmus+ mobility grants",
              "Paris Business School Excellence Scholarships",
              "Flexible installment payment plans",
            ]
          ),
          makeItem(
            "student-life",
            "diversity-inclusion",
            "Diversity & Inclusion",
            "Our commitment to equal opportunity, accessibility, and an inclusive campus culture.",
            [
              "Zero-tolerance charter against discrimination",
              "Dedicated disability accommodation officer",
              "Scholarships for underrepresented backgrounds",
            ]
          ),
          makeItem(
            "student-life",
            "star-label",
            "The STAR Label",
            "Recognizing student commitment to associative, civic, and entrepreneurial projects.",
            [
              "Official recognition on academic transcripts",
              "Mentorship for student-led initiatives",
              "Annual awards ceremony",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "international",
    label: "International",
    columns: [
      {
        items: [
          makeItem(
            "international",
            "overview",
            "International Overview",
            "Over 150 partner universities and a multicultural student body representing 80+ nationalities in Paris.",
            [
              "Mandatory international experience in core programs",
              "English-taught tracks from Bachelor to DBA",
              "Global alumni chapters in major financial hubs",
            ]
          ),
          makeItem(
            "international",
            "scholarships-financing",
            "Scholarships & Grants",
            "Financial support for outgoing exchange students and incoming international talent.",
            [
              "Erasmus+ mobility funding",
              "International Excellence tuition reductions",
              "Country-specific merit grants",
            ]
          ),
          makeItem(
            "international",
            "partners",
            "Partner Universities",
            "Study abroad at accredited partner institutions across Europe, North America, Asia, and Latin America.",
            [
              "150+ bilateral exchange agreements",
              "Double-degree opportunities in the UK, US, and Asia",
              "Seamless ECTS credit recognition",
            ]
          ),
          makeItem(
            "international",
            "international-students",
            "International Students",
            "Comprehensive welcome services for incoming exchange and degree-seeking students in Paris.",
            [
              "Orientation week and French language classes",
              "Buddy program pairing with local students",
              "Visa renewal and bank-account guidance",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "corporate",
    label: "Corporate",
    columns: [
      {
        items: [
          makeItem(
            "corporate",
            "corporate-relations",
            "Corporate Relations Office",
            "Partner with Paris Business School to recruit top talent, co-design courses, and sponsor research.",
            [
              "Recruit interns, apprentices, and graduates",
              "Host company-specific case challenges",
              "Apprenticeship tax (Taxe d'apprentissage) partnerships",
            ]
          ),
          makeItem(
            "corporate",
            "events",
            "Corporate Events",
            "Connect with our students and faculty through career fairs, executive talks, and networking breakfasts.",
            [
              "Annual Finance, Luxury, and Tech Career Days",
              "Executive guest-speaker series",
              "On-campus recruitment booths",
            ]
          ),
        ],
      },
    ],
  },
  {
    id: "open-day",
    label: "Open Day Dec 12",
    href: "/school/meet-us",
    isHighlight: true,
  },
];

export function getAllSubmenuParams(): { section: string; slug: string }[] {
  const params: { section: string; slug: string }[] = [];
  for (const item of NAV_ITEMS) {
    if (!item.columns) continue;
    for (const col of item.columns) {
      for (const link of col.items) {
        params.push({ section: item.id, slug: link.slug });
      }
    }
  }
  return params;
}

export function findSubmenuPage(section: string, slug: string) {
  const navItem = NAV_ITEMS.find((n) => n.id === section);
  if (!navItem || !navItem.columns) return null;

  for (const col of navItem.columns) {
    const found = col.items.find((i) => i.slug === slug);
    if (found) {
      return {
        sectionLabel: navItem.label,
        sectionId: navItem.id,
        columnHeading: col.heading,
        page: found,
        siblings: navItem.columns.flatMap((c) => c.items),
      };
    }
  }
  return null;
}
