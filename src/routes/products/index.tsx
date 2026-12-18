import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Wrench,
  Layers,
  Truck,
  Activity,
  Boxes,
  Clock,
  HeartHandshake,
  Target,
  ShoppingBag,
  Gift,
  FileBadge,
  Compass,
  FileCheck2,
  Landmark,
  Brain,
  FolderLock,
  Factory,
  Zap,
  Workflow,
  Mail,
  Phone,
  ChevronRight,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import {
  IndustrialSolutionsIcon,
  PeopleSolutionsIcon,
  CXSolutionsIcon,
  OfficeDigitizationIcon,
} from "../../components/ui/Icons";
import { ProductCardIcon } from "../../components/products/ProductIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      {
        title:
          "Enterprise Products & Proprietary IP Portfolio | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Explore Acceleron's 20 purpose-built digital enterprise platforms across Industrial Solutions, People Solutions, CX Solutions, and Office Digitization.",
      },
    ],
  }),
  component: ProductsHub,
});

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  overview: string;
  features: string[];
  href: string;
  icon: any;
  iconImage?: string;
  gradient: string;
}

export interface ProductCategory {
  id: string;
  anchorId: string;
  landingHref: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  icon: any;
  gradient: string;
  products: ProductItem[];
}

const PRODUCT_METRICS = [
  {
    value: "20 Platforms",
    label: "Proprietary Software Solutions",
    desc: "Purpose-built platforms across heavy industrial, shop-floor, workforce, and finance operations.",
    icon: Layers,
  },
  {
    value: "80+ Years",
    label: "Gainwell Industrial Pedigree",
    desc: "Battle-tested across high-scale mining, discrete manufacturing, and heavy machinery fleets.",
    icon: Factory,
  },
  {
    value: "100% Sync",
    label: "Seamless ERP Integration",
    desc: "Certified connectors for SAP S/4HANA, ECC, Zoho, and enterprise database systems.",
    icon: Workflow,
  },
  {
    value: "Weeks to Live",
    label: "Accelerated Deployment",
    desc: "Modular cloud-native microservice architecture delivering immediate operational ROI.",
    icon: Zap,
  },
];

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "industrial-solutions",
    anchorId: "industrial-solutions",
    landingHref: "/products/industrial-solutions",
    title: "Industrial Solutions",
    subtitle: "Plant Maintenance, In-Plant Flow & Quality Governance",
    badge: "INDUSTRIAL SOLUTIONS",
    description:
      "Purpose-engineered applications designed to uphold international manufacturing standards, streamline maintenance operations, synchronize in-plant material flow, and ensure fleet safety.",
    icon: IndustrialSolutionsIcon,
    gradient: "from-blue-600 to-indigo-700",
    products: [
      {
        id: "qms",
        name: "QMS - Quality Management System",
        subtitle: "Enterprise Quality Governance & ISO Compliance",
        badge: "Quality Governance",
        overview:
          "Standardized operating procedures, automated audit tracking, incoming supplier QA scorecards, and closed-loop CAPA workflows.",
        features: [
          "Standard Operating Procedures (SOPs) digital repository",
          "Automated audit scheduling & CAPA remediation workflows",
          "Supplier incoming QA inspection protocols & ISO readiness",
        ],
        href: "/products/qms",
        icon: Layers,
        gradient: "from-fuchsia-600 to-purple-700",
      },
      {
        id: "woms",
        name: "Work Order Management System (WOMS)",
        subtitle: "Field Technician Dispatch & Maintenance Tracking",
        badge: "Work Order System",
        overview:
          "Automated maintenance ticketing, intelligent technician skill matching, real-time spare parts ERP integration, and SLA adherence tracking.",
        features: [
          "Automated service ticketing via web, mobile & IoT triggers",
          "Skill, proximity & certification-based technician dispatch",
          "Real-time spare parts ERP inventory allocation & MTTR tracking",
        ],
        href: "/products/woms",
        icon: Wrench,
        gradient: "from-blue-600 to-indigo-700",
      },
      {
        id: "inplant-logistics",
        name: "Inplant Logistics",
        subtitle: "Shop-Floor Material & Fleet Flow Optimization",
        badge: "Internal Logistics",
        overview:
          "Internal material handling optimization, warehouse bin tracking, line-side JIT/JIS replenishment, and forklift/AGV fleet tracking.",
        features: [
          "Intelligent route planning & congestion reduction for AGVs",
          "Line-side replenishment (JIT / JIS) to prevent line starvation",
          "Direct integration with SAP ERP and plant MES systems",
        ],
        href: "/products/inplant-logistics",
        icon: Truck,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "tyre-health",
        name: "Tyre Health Management",
        subtitle: "Fleet Telematics & Lifecycle Cost Optimization",
        badge: "Fleet Telematics",
        overview:
          "Continuous wireless TPMS telematics, tread depth wear analytics, thermal alerts, and lifecycle Cost-Per-Hour (CPH) tracking.",
        features: [
          "Real-time wireless pressure & temperature TPMS sensors",
          "Digital tread wear profiling & alignment anomaly detection",
          "Comprehensive Cost-Per-Hour (CPH) lifecycle tracking",
        ],
        href: "/products/tyre-health",
        icon: Activity,
        gradient: "from-cyan-600 to-blue-700",
      },
      {
        id: "cwms",
        name: "Contractor Workforce Management (CWMS)",
        subtitle: "Statutory Labor Compliance & Gate Interlock",
        badge: "Contractor Workforce",
        overview:
          "Centralized contractor lifecycle management, statutory labor law compliance, biometric gate access control, and wage billing validation.",
        features: [
          "Digital contractor onboarding & statutory PF/ESI checks",
          "Biometric & RFID turnstiles linked to valid safety permits",
          "Reconciliation of vendor invoices against muster records",
        ],
        href: "/products/cwms",
        icon: Boxes,
        gradient: "from-teal-600 to-cyan-700",
      },
    ],
  },
  {
    id: "people-solutions",
    anchorId: "people-solutions",
    landingHref: "/products/people-solutions",
    title: "People Solutions",
    subtitle: "Labour Scheduling, Safety Governance & Performance Appraisal",
    badge: "PEOPLE SOLUTIONS",
    description:
      "Digital workforce platforms designed to maximize frontline productivity, instill a proactive zero-harm safety culture, automate attendance, and align employee growth.",
    icon: PeopleSolutionsIcon,
    gradient: "from-teal-600 to-emerald-700",
    products: [
      {
        id: "workforce-management",
        name: "Workforce Management",
        subtitle: "Labour Deployment & Rotational Rostering",
        badge: "Shift & Rostering",
        overview:
          "Automated rotational shift scheduling, task and activity allocation, labour utilization analytics, and frontline mobile access.",
        features: [
          "Dynamic algorithmic shift planning matching production schedules",
          "Real-time labour utilization dashboards & overtime alerts",
          "Frontline mobile portal for shift swaps & leave requests",
        ],
        href: "/products/workforce-management",
        icon: Compass,
        gradient: "from-blue-600 to-cyan-700",
      },
      {
        id: "suraksha",
        name: "Suraksha EHS Platform",
        subtitle: "Zero-Harm Safety, Near-Miss & Incident Governance",
        badge: "Safety & EHS",
        overview:
          "Comprehensive environmental health and safety platform with incident reporting, digital near-miss logging, and automated CAPA tracking.",
        features: [
          "Mobile photo/video incident capture with GPS geotagging",
          "Automated root-cause analysis & CAPA assignment workflows",
          "Digital Permit-to-Work (PTW) with multi-level safety sign-offs",
        ],
        href: "/products/suraksha",
        icon: ShieldCheck,
        gradient: "from-teal-600 to-emerald-700",
      },
      {
        id: "attendance-management",
        name: "Attendance Management",
        subtitle: "Touchless Biometrics, Geofencing & Shift Roster",
        badge: "Time & Attendance",
        overview:
          "Enterprise time and attendance system integrating facial recognition, geofenced mobile clock-ins, shift roasters, and automated payroll sync.",
        features: [
          "Touchless facial recognition & GPS-geofenced mobile punches",
          "Automated overtime, late-in & early-out rule calculations",
          "Seamless bi-directional sync with SAP SuccessFactors & HRMS",
        ],
        href: "/products/attendance-management",
        icon: Clock,
        gradient: "from-indigo-600 to-blue-700",
      },
      {
        id: "appraisal-management",
        name: "Appraisal Management",
        subtitle: "360-Degree Reviews, OKRs & Performance Tracking",
        badge: "Performance & OKRs",
        overview:
          "Performance appraisal framework supporting continuous feedback cycles, OKR goal alignment, self-evaluations, and calibration matrices.",
        features: [
          "Configurable review cycles (quarterly OKRs, annual reviews)",
          "Multi-rater 360-degree feedback with anonymous peer reviews",
          "Bell-curve calibration and merit-salary recommendation tools",
        ],
        href: "/products/appraisal-management",
        icon: Target,
        gradient: "from-purple-600 to-pink-700",
      },
      {
        id: "yogdaan",
        name: "Yogdaan - Employee Engagement & CSR",
        subtitle: "CSR Initiatives, Volunteerism & Community Impact",
        badge: "CSR & Engagement",
        overview:
          "Platform connecting employees to corporate social responsibility (CSR) initiatives, volunteer drives, social recognition, and wellness challenges.",
        features: [
          "Corporate volunteering event coordination & attendance tracking",
          "Peer-to-peer recognition points redeemable for charitable causes",
          "ESG compliance metric reporting for sustainability scorecards",
        ],
        href: "/products/yogdaan",
        icon: HeartHandshake,
        gradient: "from-rose-600 to-red-700",
      },
    ],
  },
  {
    id: "cx-solutions",
    anchorId: "cx-solutions",
    landingHref: "/products/cx-solutions",
    title: "CX Solutions",
    subtitle: "Field Service, Customer Loyalty, Warranty & Sales CRM",
    badge: "CX SOLUTIONS",
    description:
      "Customer-centric software platforms engineered to accelerate post-sales service, deepen channel partner loyalty, streamline commercial retail, and track warranty claims.",
    icon: CXSolutionsIcon,
    gradient: "from-amber-600 to-orange-700",
    products: [
      {
        id: "ifms",
        name: "iFMS - Intelligent Field Management",
        subtitle: "Field Service Automation, GPS Route & Job Tracking",
        badge: "Field Service",
        overview:
          "Field service management suite featuring GPS technician tracking, automated ticket dispatch, digital job cards, and customer signature capture.",
        features: [
          "Live GPS technician location & route optimization engine",
          "Offline-capable mobile job cards with photo attachment",
          "Automated customer feedback collection & digital e-signatures",
        ],
        href: "/products/ifms",
        icon: Truck,
        gradient: "from-amber-600 to-orange-700",
      },
      {
        id: "vanijya",
        name: "Vanijya POS & Retail Suite",
        subtitle: "Commercial Billing, Retail Inventory & GST Invoicing",
        badge: "Retail & POS",
        overview:
          "High-speed point-of-sale and retail billing software with multi-store inventory sync, statutory GST e-invoicing, and barcode scanning.",
        features: [
          "Rapid-checkout POS counter interface with barcode scanning",
          "Real-time multi-branch inventory tracking & auto-reorder points",
          "Automated GST e-invoice and e-way bill generation",
        ],
        href: "/products/vanijya",
        icon: ShoppingBag,
        gradient: "from-indigo-600 to-blue-700",
      },
      {
        id: "samriddhi",
        name: "Samriddhi Loyalty Platform",
        subtitle: "Channel Partner Rewards, Tier Milestones & QR Loyalty",
        badge: "Channel Loyalty",
        overview:
          "Channel partner and customer loyalty platform featuring instant QR-code scan rewards, tier milestone bonuses, and automated digital payouts.",
        features: [
          "Unique tamper-evident QR code product labeling & scanning",
          "Tiered incentive structures with automated points calculation",
          "Direct UPI and bank transfer cash rewards for influencers",
        ],
        href: "/products/samriddhi",
        icon: Gift,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "warranty-management",
        name: "Warranty Management System",
        subtitle: "Claims Verification, Replacement SLA & Defect Logs",
        badge: "Warranty Claims",
        overview:
          "End-to-end warranty lifecycle management, automated serial number validation, claim adjudication rules, and dealer credit note generation.",
        features: [
          "Serial number and barcode-based warranty period verification",
          "Rule-based claim approval engine minimizing warranty leakage",
          "Automated replacement parts dispatch & scrap verification",
        ],
        href: "/products/warranty-management",
        icon: FileBadge,
        gradient: "from-teal-600 to-cyan-700",
      },
      {
        id: "salesorbit",
        name: "SalesOrbit Enterprise CRM",
        subtitle: "Intelligent Sales Pipeline & CRM Platform",
        badge: "Enterprise CRM",
        overview:
          "Advanced sales automation and CRM platform for industrial solutions, tender bidding, opportunity stages, and revenue forecasting.",
        features: [
          "Centralized opportunity management with stage milestones",
          "Predictive sales forecasting & win/loss ratio analytics",
          "Mobile sales CRM for territory field representatives",
        ],
        href: "/products/salesorbit",
        icon: Compass,
        gradient: "from-rose-600 to-pink-700",
      },
    ],
  },
  {
    id: "office-digitization",
    anchorId: "office-digitization",
    landingHref: "/products/office-digitization",
    title: "Office Digitization",
    subtitle: "Enterprise Approvals, Treasury, AI & Supplier Portals",
    badge: "OFFICE DIGITIZATION",
    description:
      "Modern digital office platforms designed to automate administrative approvals, govern multi-bank treasury, apply cognitive AI, and synchronize vendor supply chains.",
    icon: OfficeDigitizationIcon,
    gradient: "from-purple-600 to-indigo-700",
    products: [
      {
        id: "approval-management",
        name: "Approval Management System",
        subtitle: "Enterprise Workflows & Delegation Sign-offs",
        badge: "Workflow Approvals",
        overview:
          "Dynamic approval hierarchies, mobile and web sign-offs, bottleneck SLA tracking, and audit-ready governance.",
        features: [
          "Dynamic multi-tier workflow designer based on capex limits",
          "One-click mobile & web executive approvals with comments",
          "Automated SLA tracking, reminders & escalation countdowns",
        ],
        href: "/products/approval-management",
        icon: FileCheck2,
        gradient: "from-blue-600 to-indigo-700",
      },
      {
        id: "treasury-management",
        name: "Treasury Management System",
        subtitle: "Liquidity & Multi-Bank Cash Flow Governance",
        badge: "Treasury & Cash Flow",
        overview:
          "Multi-bank cash visibility, automated statement reconciliation, predictive cash flow forecasting, and risk exposure governance.",
        features: [
          "Real-time aggregation across multi-bank cash positions",
          "Automated statement matching eliminating spreadsheets",
          "Predictive 30/60/90-day liquidity and cash flow models",
        ],
        href: "/products/treasury-management",
        icon: Landmark,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "acceledge-ai",
        name: "AccelEdge.ai",
        subtitle: "Intelligent Automation & Cognitive Framework",
        badge: "Cognitive AI",
        overview:
          "Combines computer vision IDP, predictive operational analytics, conversational enterprise assistants, and process mining.",
        features: [
          "Intelligent document processing (IDP) for invoices & contracts",
          "Predictive machine learning models for equipment telemetry",
          "Cognitive enterprise assistants grounded on company SOPs",
        ],
        href: "/products/acceledge-ai",
        icon: Brain,
        gradient: "from-purple-600 to-fuchsia-700",
      },
      {
        id: "edms",
        name: "E-Document Management System (EDMS)",
        subtitle: "Secure Digital Archiving & OCR Retrieval",
        badge: "Document Archiving",
        overview:
          "Centralized cloud document repository, full-text OCR indexing, version control, and regulatory compliance archiving.",
        features: [
          "Secure encrypted vault for engineering drawings & contracts",
          "Instant full-text OCR search across millions of pages",
          "Strict check-in/check-out version control & audit trails",
        ],
        href: "/products/edms",
        icon: FolderLock,
        gradient: "from-cyan-600 to-blue-700",
      },
      {
        id: "supplier-portal",
        name: "Supplier Portal",
        subtitle: "Collaborative Vendor Management & Order Tracking",
        badge: "Vendor Collaboration",
        overview:
          "Centralized B2B vendor collaboration for digital purchase orders, self-service e-invoicing, delivery tracking, and performance scorecards.",
        features: [
          "Digital PO acknowledgment, revision tracking & ASNs",
          "Self-service e-invoicing with automated 3-way matching",
          "Objective supplier delivery and quality performance ratings",
        ],
        href: "/products/supplier-portal",
        icon: Boxes,
        gradient: "from-amber-600 to-orange-700",
      },
    ],
  },
];

const ACCENT_ICON_COLORS = [
  "text-blue-600",
  "text-emerald-600",
  "text-amber-600",
  "text-indigo-600",
] as const;

const DIFFERENTIATORS = [
  {
    title: "Industrial Field-Tested",
    desc: "Built and battle-tested across Gainwell Group's heavy engineering, mining, and manufacturing operating environments.",
    icon: Factory,
  },
  {
    title: "Rapid Time-to-Value",
    desc: "Modular cloud-native architectures allow go-live in weeks rather than multi-year custom build cycles.",
    icon: Zap,
  },
  {
    title: "Deep ERP Connectivity",
    desc: "Pre-built integration connectors for SAP S/4HANA, ECC, Zoho, and enterprise legacy databases.",
    icon: Workflow,
  },
];

const FAQS = [
  {
    q: "Can Acceleron’s products be customized for our specific company workflows?",
    a: "Yes. All Acceleron products feature modular microservice architectures that can be configured to match your internal business rules, delegation matrices, and industry compliance mandates.",
  },
  {
    q: "Are these products available on a cloud/SaaS model or on-premise?",
    a: "Our products support flexible deployment models including dedicated cloud SaaS (AWS/Azure), private cloud infrastructure, and air-gapped on-premise hosting for sensitive plant operations.",
  },
  {
    q: "How do products like WOMS, iFMS, and Supplier Portal integrate with our ERP?",
    a: "We provide pre-built REST API middleware and certified connectors that automatically sync work orders, inventory, purchase orders, and invoices in real time with SAP, Oracle, and other ERP cores.",
  },
  {
    q: "How does Acceleron ensure security and statutory compliance?",
    a: "Our applications adhere to bank-grade encryption (TLS 1.3 / AES-256), ISO 27001 data protection protocols, role-based access control (RBAC), and full compliance with national tax, labour, and safety mandates.",
  },
];

function ProductsHub() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="PROPRIETARY ENTERPRISE IP &amp; INDUSTRY PLATFORMS"
        title="Purpose-Built Industrial Platforms Engineered for Operational Scale"
        subtitle="Explore Acceleron's comprehensive portfolio of 20 digital enterprise solutions organized across Industrial Solutions, People Solutions, Customer Experience, and Office Digitization. Engineered to solve concrete operational bottlenecks and deliver immediate bottom-line P&L value."
        breadcrumbs={[{ label: "Products" }]}
        image="/products/Industrial Solutions - Acceleron Solutions.png"
        ctaText="Explore Product Directory"
        ctaHref="#directory"
        secondaryCtaText="Request Solution Demo"
        secondaryCtaHref="/contact#form"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: KEY METRICS ═══════════════════ */}
        <section className="relative bg-white text-black py-10 sm:py-14 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-neutral-200/80 gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-black">
                  Key Metrics Driving Enterprise Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md">
                Field-tested across heavy manufacturing, logistics, and multi-entity commercial operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PRODUCT_METRICS.map((metric, idx) => {
                const MetricIcon = metric.icon;
                const iconColor = ACCENT_ICON_COLORS[idx % ACCENT_ICON_COLORS.length];
                return (
                  <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                    <div className="rounded-md bg-neutral-50/90 p-5 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3 pb-3 border-b border-neutral-200/80">
                          <span className="text-xl sm:text-2xl font-bold font-mono text-black tracking-tight">
                            {metric.value}
                          </span>
                          <MetricIcon className={`h-6 w-6 shrink-0 ${iconColor}`} aria-hidden="true" />
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-black mb-1">
                          {metric.label}
                        </div>
                        <p className="text-[11px] sm:text-xs text-neutral-700 leading-relaxed">
                          {metric.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 2: 4 SPECIALIZED PRODUCT ECOSYSTEMS ═══════════════════ */}
        <section
          id="directory"
          className="relative py-12 sm:py-16 bg-white text-black border-b border-neutral-200 scroll-mt-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black tracking-tight">
                  Explore Our 4 Product Ecosystems
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 max-w-2xl mx-auto">
                  Each solution ecosystem features a dedicated master landing page detailing architectural pillars, industry sector applications, and integrated sub-platforms.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PRODUCT_CATEGORIES.map((cat, cIdx) => {
                const CatIcon = cat.icon;
                return (
                  <Reveal key={cat.id} delay={cIdx * 0.05} className="h-full">
                    <div className="group rounded-md bg-neutral-100/75 p-5 sm:p-6 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h3 className="text-lg sm:text-xl font-bold text-black leading-snug">
                            {cat.title}
                          </h3>
                          <CatIcon className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" aria-hidden="true" />
                        </div>

                        <p className="text-xs text-neutral-700 leading-relaxed mb-4">
                          {cat.subtitle}
                        </p>

                        <div className="space-y-1 pt-3 border-t border-neutral-200/70">
                          {cat.products.map((p) => (
                            <Link
                              key={p.id}
                              to={p.href as any}
                              className="group/item flex items-center justify-between py-1.5 text-xs font-medium text-black hover:text-brand-red transition-colors"
                            >
                              <span className="truncate pr-2 tcs-underline-subtle">{p.name.split(" - ")[0]}</span>
                              <ChevronRight className="h-3.5 w-3.5 text-black group-hover/item:text-brand-red group-hover/item:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-neutral-200/70 flex items-center gap-2">
                        <Link
                          to={cat.landingHref as any}
                          className="btn bg-black hover:bg-neutral-800 text-white btn-sm flex-1 justify-center"
                        >
                          <span>Dedicated Hub</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={`#${cat.anchorId}`}
                          className="card-link btn btn-secondary btn-sm px-2.5 text-black hover:bg-white"
                          title={`Jump to ${cat.title} section`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 3: 4 DEDICATED CATEGORY DEEP-DIVES ═══════════════════ */}
        {PRODUCT_CATEGORIES.map((cat) => (
          <section
            key={cat.id}
            id={cat.anchorId}
            className="relative py-12 sm:py-20 bg-white text-black border-b border-neutral-200 scroll-mt-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-neutral-200/80 gap-4">
                  <div className="max-w-3xl space-y-2">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-wrap items-center gap-2 sm:gap-3">
                    <Link
                      to={cat.landingHref as any}
                      className="card-link btn btn-secondary btn-sm text-black hover:bg-neutral-100"
                    >
                      <span>Explore Dedicated Hub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      hash="form"
                      className="btn bg-black hover:bg-neutral-800 text-white btn-sm"
                    >
                      Schedule Demo
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* 5 Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {cat.products.map((prod, pIdx) => (
                  <Reveal key={prod.id} delay={pIdx * 0.05} className="h-full">
                    <article className="tcs-card group relative rounded-md bg-neutral-100/75 p-5 sm:p-6 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 min-h-[44px]">
                          <ProductCardIcon
                            href={prod.href}
                            name={prod.name}
                            FallbackIcon={prod.icon}
                            gradient={prod.gradient}
                            iconImage={prod.iconImage}
                          />
                          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                            {prod.badge}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-black mb-1 leading-snug">
                          <Link
                            to={prod.href as any}
                            className="card-link text-black tcs-underline after:absolute after:inset-0 focus:outline-none"
                          >
                            {prod.name}
                          </Link>
                        </h3>
                        <div className="text-xs font-semibold text-neutral-700 mb-3">
                          {prod.subtitle}
                        </div>

                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-4">
                          {prod.overview}
                        </p>

                        <div className="space-y-2 p-3.5 rounded-md bg-white mb-5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 flex items-center justify-between pb-1.5 border-b border-neutral-200/70">
                            <span>Core Capabilities</span>
                            <span className="text-[10px] font-mono text-black font-bold">
                              {prod.features.length} Modules
                            </span>
                          </div>
                          {prod.features.map((feat, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2 text-xs text-black leading-snug"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-black shrink-0 mt-1.5" aria-hidden="true" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-neutral-200/80 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black">
                          <span className="tcs-underline-subtle">Explore Solution &amp; Demo</span>
                          <ArrowRight className="h-3.5 w-3.5 text-black transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-neutral-600 uppercase">
                          Acceleron IP
                        </span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* ═══════════════════ SECTION 5: WHY ACCELERON PROPRIETARY IP ═══════════════════ */}
        <section className="relative bg-white text-black py-12 sm:py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black tracking-tight">
                  Why Enterprise Leaders Partner with Acceleron
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto">
                  Solving mission-critical operational bottlenecks with modular software frameworks built on Gainwell Group’s 80+ years of industrial leadership.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {DIFFERENTIATORS.map((diff, idx) => {
                const DiffIcon = diff.icon;
                const iconColor = ACCENT_ICON_COLORS[idx % ACCENT_ICON_COLORS.length];
                return (
                  <Reveal key={diff.title} delay={idx * 0.05} className="h-full">
                    <div className="rounded-md bg-neutral-100/75 p-6 h-full flex flex-col justify-between">
                      <div>
                        <div className="mb-4">
                          <DiffIcon className={`h-6 w-6 ${iconColor}`} aria-hidden="true" />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-black mb-2">
                          {diff.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                          {diff.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 6: FREQUENTLY ASKED QUESTIONS ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Frequently Asked Questions
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Key considerations regarding deployment models, customization, and enterprise ERP integration.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <Accordion type="single" collapsible>
                {FAQS.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* ═══════════════════ SECTION 7: EXECUTIVE CONSULTATION PANEL ═══════════════════ */}
        <section className="relative py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-xl border border-border bg-card p-5 sm:p-12 text-center shadow-xs">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">
                  Ready to Deploy Acceleron’s Proprietary Platforms?
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Schedule an architecture consultation with our product specialists and enterprise solution architects to map our digital platforms to your operational goals.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    <span>Request Product Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                  <a
                    href="mailto:enquiry@acceleronsolutions.io"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background hover:bg-muted px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-colors"
                  >
                    <span>enquiry@acceleronsolutions.io</span>
                  </a>
                </div>

                <div className="pt-6 mt-6 border-t border-border/70 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span>Gainwell Lineage</span>
                  <span>•</span>
                  <span>20 Proprietary Platforms</span>
                  <span>•</span>
                  <span>Direct Dial: +91 33 3534 6222</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}
