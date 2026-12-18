import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, type ComponentType } from "react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { getAssetUrl } from "../lib/assets";
import {
  SAPLogo,
  ZohoLogo,
  ITInfrastructureIcon,
  AppliedAIIcon,
} from "../components/ui/Icons";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Layers,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Our Strategic Partners & Global Alliances — Acceleron Solutions" },
      {
        name: "description",
        content:
          "Discover our trusted ecosystem of certified enterprise partners, including SAP S/4HANA, RISE with SAP, Zoho Suite, AWS Cloud, Microsoft, and Trimble.",
      },
    ],
  }),
  component: PartnersPage,
});

type PartnerCategory =
  | "Enterprise ERP"
  | "Enterprise Automation"
  | "Cloud & Infrastructure"
  | "Industrial Telematics";

interface PartnerItem {
  id: string;
  name: string;
  tier: string;
  category: PartnerCategory;
  logo: string;
  logoScaleClass?: string;
  blendMultiply?: boolean;
  description: string;
  competencies: string[];
  ctaHref: string;
  ctaLabel: string;
}

interface AllianceDomain {
  id: PartnerCategory;
  title: PartnerCategory;
  overview: string;
  tags: string[];
  primaryHref: string;
  Icon: ComponentType<{ className?: string }>;
}

const PARTNER_METRICS = [
  {
    value: "6+",
    label: "Global Technology Alliances",
    desc: "Certified partnerships across SAP, Zoho, AWS, Microsoft, and industrial telemetry platforms.",
    icon: Layers,
    iconColor: "text-[#0070F2]",
  },
  {
    value: "250+",
    label: "Certified Solution Engineers",
    desc: "Dedicated architects spanning SAP S/4HANA, BTP, Zoho, AWS, and Microsoft ecosystems.",
    icon: Users,
    iconColor: "text-[#059669]",
  },
  {
    value: "80+",
    label: "Years Industrial Lineage",
    desc: "Gainwell Group heritage delivering mission-critical engineering and enterprise systems.",
    icon: Building2,
    iconColor: "text-[#D97706]",
  },
  {
    value: "99.8%",
    label: "SLA Operational Availability",
    desc: "Sustained high-availability multi-cloud governance and 24/7 enterprise AMS support.",
    icon: ShieldCheck,
    iconColor: "text-[#0284C7]",
  },
];

const ALLIANCE_DOMAINS: AllianceDomain[] = [
  {
    id: "Enterprise ERP",
    title: "Enterprise ERP",
    overview:
      "Clean-core SAP S/4HANA modernization, RISE with SAP cloud transformation, and 24/7 SLA-backed AMS operations.",
    tags: ["S/4HANA", "RISE with SAP", "BTP Clean Core"],
    primaryHref: "/services/sap",
    Icon: SAPLogo,
  },
  {
    id: "Enterprise Automation",
    title: "Enterprise Automation",
    overview:
      "Unified front-office, GST finance, and low-code operational automation across Zoho One, CRM Plus, Creator, and Books.",
    tags: ["Zoho One", "Low-Code Creator", "CRM & Books"],
    primaryHref: "/services/zoho",
    Icon: ZohoLogo,
  },
  {
    id: "Cloud & Infrastructure",
    title: "Cloud & Infrastructure",
    overview:
      "Enterprise landing zones, SAP on AWS workloads, Azure hybrid infrastructure, and zero-trust identity governance.",
    tags: ["AWS Landing Zones", "Microsoft Azure", "Zero-Trust IAM"],
    primaryHref: "/services/it-infrastructure",
    Icon: ITInfrastructureIcon,
  },
  {
    id: "Industrial Telematics",
    title: "Industrial Telematics",
    overview:
      "Connected site positioning, heavy machine telemetry, mining fleet monitoring, and real-time IoT sensor integrations.",
    tags: ["Connected Site", "Machine Telemetry", "Fleet IoT"],
    primaryHref: "/products/inplant-logistics",
    Icon: AppliedAIIcon,
  },
];

const PARTNERS: PartnerItem[] = [
  {
    id: "sap-s4hana",
    name: "SAP S/4HANA",
    tier: "Certified SAP Silver Partner",
    category: "Enterprise ERP",
    logo: "/sap_s4hana-transparentbg.png",
    description:
      "Empower your business with next-generation ERP capabilities. As a certified SAP partner backed by Gainwell's 80-year industrial pedigree, we deliver comprehensive end-to-end Greenfield implementations, Brownfield conversions, and 24/7 SLA-backed AMS governance.",
    competencies: [
      "Clean-Core Architecture",
      "Greenfield & Brownfield S/4HANA",
      "BTP Integration Suite",
      "24/7 Managed AMS SLAs",
    ],
    ctaHref: "/services/sap",
    ctaLabel: "Explore SAP Practice",
  },
  {
    id: "rise-with-sap",
    name: "RISE with SAP",
    tier: "Strategic Cloud Transformation",
    category: "Enterprise ERP",
    logo: "/vital-wires-Rise-with-SAP-3.png",
    logoScaleClass: "scale-[1.06]",
    description:
      "Accelerate your transition to the cloud with RISE with SAP. We deliver tailored Business-Transformation-as-a-Service, optimizing license utilization, clean-core governance, and cloud infrastructure with zero operational disruption.",
    competencies: [
      "Transformation as a Service",
      "Cloud Infrastructure Optimization",
      "Zero-Disruption Cutover",
      "Clean-Core Governance",
    ],
    ctaHref: "/services/sap/rise-with-s-4hana-implementation",
    ctaLabel: "Explore RISE with SAP",
  },
  {
    id: "zoho-suite",
    name: "Zoho Suite",
    tier: "Premium Implementation Partner",
    category: "Enterprise Automation",
    logo: "/ZOHO_logo_2023.svg_.png",
    logoScaleClass: "scale-[1.08]",
    description:
      "Unify front-office, middle-tier, and back-office operations with Zoho's comprehensive 55+ business application suite. As a Zoho Premium Implementation Partner, we architect, customize, and deploy turnkey solutions across Zoho One, CRM Plus, Creator, and Books.",
    competencies: [
      "Zoho One Enterprise Architecture",
      "Low-Code Creator Applications",
      "CRM & Sales Workflow Automation",
      "Bi-Directional ERP Connectors",
    ],
    ctaHref: "/services/zoho",
    ctaLabel: "Explore Zoho Practice",
  },
  {
    id: "aws-cloud",
    name: "Amazon Web Services (AWS)",
    tier: "Advanced Cloud Consulting Partner",
    category: "Cloud & Infrastructure",
    logo: "/AWS_Logo.png",
    blendMultiply: true,
    description:
      "Scale your infrastructure reliably with Amazon Web Services. We engineer enterprise landing zones, SAP on AWS workloads, hardened perimeter security, and highly available multi-region disaster recovery systems.",
    competencies: [
      "Enterprise Landing Zones",
      "SAP on AWS Workloads",
      "Well-Architected Reviews",
      "Automated DR & High Availability",
    ],
    ctaHref: "/services/it-infrastructure",
    ctaLabel: "Explore Cloud Practice",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    tier: "Cloud & Workplace Solutions Partner",
    category: "Cloud & Infrastructure",
    logo: "/Microsoft_logo.png",
    blendMultiply: true,
    description:
      "Enhance productivity, enterprise identity, and cyber defense across Microsoft Azure, Microsoft 365, and Windows Server infrastructure. We build secure hybrid environments and zero-trust perimeter governance.",
    competencies: [
      "Azure Hybrid Infrastructure",
      "Microsoft 365 Tenant Governance",
      "Active Directory & IAM Security",
      "Zero-Trust Identity Defense",
    ],
    ctaHref: "/services/it-infrastructure",
    ctaLabel: "Explore Infrastructure Practice",
  },
  {
    id: "trimble",
    name: "Trimble",
    tier: "Strategic Telemetry & IoT Partner",
    category: "Industrial Telematics",
    logo: "/TRIMBLE.png",
    description:
      "Leverage advanced positioning, machine telemetry, and connected site technologies for heavy industry, mining, and civil construction. Our deep partnership with Trimble enables real-time asset telemetry and predictive health integrations.",
    competencies: [
      "Connected Site Technology",
      "Heavy Machine Telemetry",
      "Mining Fleet Monitoring",
      "IoT Real-Time Sensor Telemetry",
    ],
    ctaHref: "/products/inplant-logistics",
    ctaLabel: "Explore Telemetry Solutions",
  },
];

const ALLIANCE_PILLARS = [
  {
    icon: Building2,
    iconColor: "text-[#0070F2]",
    title: "Domain Mastery & Gainwell Pedigree",
    subtitle: "Heavy Industry DNA",
    desc: "Our alliance practices combine world-class enterprise software with 80 years of hands-on industrial expertise in heavy equipment, mining, manufacturing, and supply chains.",
  },
  {
    icon: ShieldCheck,
    iconColor: "text-[#059669]",
    title: "Certified Full-Lifecycle Delivery",
    subtitle: "End-to-End Governance",
    desc: "From initial enterprise architecture and Greenfield implementation to custom middleware, cloud migration, and 24/7 SLA-backed AMS support.",
  },
  {
    icon: CheckCircle2,
    iconColor: "text-[#D97706]",
    title: "Outcome-Driven Co-Innovation",
    subtitle: "Measurable Impact",
    desc: "We co-innovate with platform partners to build proprietary industry connectors, automated compliance frameworks, and applied AI systems.",
  },
];

function AllianceDomainCard({
  domain,
  partners,
  onSelectCategory,
}: {
  domain: AllianceDomain;
  partners: PartnerItem[];
  onSelectCategory: (category: PartnerCategory) => void;
}) {
  const DomainIcon = domain.Icon;

  return (
    <div className="group rounded-md bg-neutral-100/75 p-5 sm:p-6 h-full flex flex-col justify-between">
      <div>
        {/* Top Row: Domain Title + Brand Mark */}
        <div className="flex items-start justify-between gap-3 mb-2.5 min-h-[36px]">
          <h3 className="text-lg sm:text-xl font-bold text-black leading-snug">
            {domain.title}
          </h3>
          <div className="h-7 inline-flex items-center justify-end shrink-0 mt-0.5">
            <DomainIcon className="h-7 w-auto" />
          </div>
        </div>

        <p className="text-xs text-neutral-700 mb-3.5 line-clamp-2 leading-relaxed">
          {domain.overview}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1 mb-4">
          {domain.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium bg-white text-black px-2 py-0.5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Partner Links List */}
        <div className="space-y-1 pt-3 border-t border-neutral-200/70">
          {partners.map((partner) => (
            <Link
              key={partner.id}
              to={partner.ctaHref as any}
              className="card-link group/item flex items-center justify-between rounded-sm px-2 py-1.5 text-xs font-medium text-black hover:bg-white transition-colors"
            >
              <span className="flex items-center gap-2 truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-black shrink-0" />
                <span className="truncate tcs-underline-subtle">{partner.name}</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-black group-hover/item:translate-x-0.5 transition-transform shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-neutral-200/70 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectCategory(domain.id)}
          className="btn bg-black hover:bg-neutral-800 text-white btn-sm flex-1 justify-center"
        >
          <span>Filter Alliances</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <Link
          to={domain.primaryHref as any}
          className="card-link btn btn-secondary btn-sm px-2.5 text-black hover:bg-white"
          title={`Open ${domain.title} practice`}
          aria-label={`Open ${domain.title} practice`}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function PartnerCardItem({ item }: { item: PartnerItem }) {
  return (
    <article className="tcs-card group relative rounded-md bg-neutral-100/75 p-6 h-full flex flex-col justify-between">
      <div>
        {/* Card Header: Partner Logo + Plain Editorial Category Label */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 min-h-[44px]">
          <div className="h-11 inline-flex items-center justify-start shrink-0 max-w-[175px] xl:max-w-[200px]">
            <img
              src={getAssetUrl(item.logo)}
              alt={`${item.name} logo`}
              loading="lazy"
              decoding="async"
              className={`h-8 sm:h-9 w-auto max-w-full object-contain ${
                item.blendMultiply ? "mix-blend-multiply" : ""
              } ${item.logoScaleClass || ""}`}
            />
          </div>

          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-700">
            {item.category}
          </span>
        </div>

        {/* Name & Partnership Tier */}
        <h3 className="text-base sm:text-lg font-bold text-black mb-1 leading-snug">
          <Link
            to={item.ctaHref as any}
            className="card-link text-black tcs-underline after:absolute after:inset-0 focus:outline-none"
          >
            {item.name}
          </Link>
        </h3>
        <div className="text-xs font-semibold text-neutral-700 mb-3">
          {item.tier}
        </div>

        {/* Description */}
        <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Certified Competencies Block */}
        <div className="space-y-2 p-3.5 rounded-md bg-white mb-5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 flex items-center justify-between pb-1.5 border-b border-neutral-200/70">
            <span>Certified Competencies</span>
            <span className="text-[10px] font-mono text-black font-bold">
              {item.competencies.length} Scopes
            </span>
          </div>
          {item.competencies.map((comp) => (
            <div
              key={comp}
              className="flex items-start gap-2 text-xs text-black leading-snug"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-black shrink-0 mt-1.5"
                aria-hidden="true"
              />
              <span>{comp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="pt-3.5 border-t border-neutral-200/80 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black">
          <span className="tcs-underline-subtle">{item.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-black transition-transform duration-200 group-hover:translate-x-1" />
        </span>
        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600">
          Verified
        </span>
      </div>
    </article>
  );
}

function PartnersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categoryCounts = useMemo(() => {
    const counts = new Map<PartnerCategory, number>();
    for (const domain of ALLIANCE_DOMAINS) {
      counts.set(domain.id, 0);
    }
    for (const partner of PARTNERS) {
      counts.set(partner.category, (counts.get(partner.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredPartners = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return PARTNERS.filter((partner) => {
      const matchesCategory =
        selectedCategory === "all" || partner.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        partner.name.toLowerCase().includes(q) ||
        partner.tier.toLowerCase().includes(q) ||
        partner.category.toLowerCase().includes(q) ||
        partner.description.toLowerCase().includes(q) ||
        partner.competencies.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const isFiltering =
    selectedCategory !== "all" || searchQuery.trim().length > 0;

  const handleDomainSelect = (category: PartnerCategory) => {
    setSelectedCategory(category);
    document.getElementById("partners-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ SECTION 1: FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="WHO WE ARE • STRATEGIC ALLIANCES"
        title="Global Technology Alliances & Ecosystem"
        subtitle="We partner with the world's leading enterprise platforms and technology innovators to engineer scalable, mission-critical digital systems with certified expertise."
        breadcrumbs={[
          { label: "Who We Are", href: "/about" },
          { label: "Partners" },
        ]}
        image={getAssetUrl(
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=75&w=1200&auto=format&fit=crop",
        )}
        ctaText="Explore Alliances"
        ctaHref="#partner-navigation"
        secondaryCtaText="Consult With Leadership"
        secondaryCtaHref="/contact#form"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1.5: KEY METRICS STRIP ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Key Metrics Driving Alliance Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Certified technology partnerships combining Gainwell's industrial heritage with enterprise cloud &amp; ERP execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PARTNER_METRICS.map((metric, idx) => {
                const MetricIcon = metric.icon;
                return (
                  <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                    <div className="rounded-md bg-neutral-50/90 p-5 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3 pb-3 border-b border-neutral-200/80">
                          <span className="text-xl sm:text-2xl font-bold font-mono text-black tracking-tight">
                            {metric.value}
                          </span>
                          <MetricIcon className={`h-6 w-6 shrink-0 ${metric.iconColor}`} />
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

        {/* ═══════════════════ STICKY DISCOVERY & FILTER BAR ═══════════════════ */}
        <div
          id="partner-navigation"
          className="sticky top-14 lg:top-16 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-md py-3 shadow-xs"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-3">
            {/* Top Row: Search Input + Direct Anchor Links */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchQuery("");
                    }
                  }}
                  placeholder="Search alliances (e.g. SAP, Zoho, AWS, Azure, Trimble)..."
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-md border border-neutral-300 bg-white text-black placeholder:text-neutral-500 focus:outline-none focus:border-black transition-all"
                  aria-label="Search strategic technology alliances"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded cursor-pointer"
                    aria-label="Clear search query"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Quick Jumps */}
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth shrink-0 py-0.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 hidden xl:inline shrink-0 mr-1">
                  Jump to:
                </span>
                {!isFiltering && (
                  <a
                    href="#alliance-domains"
                    className="card-link inline-flex items-center rounded-md border border-neutral-200 bg-white hover:bg-black hover:text-white hover:border-black px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-black transition-colors shrink-0"
                  >
                    <span>Domains</span>
                  </a>
                )}
                <a
                  href="#partners-grid"
                  className="card-link inline-flex items-center rounded-md border border-neutral-200 bg-white hover:bg-black hover:text-white hover:border-black px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-black transition-colors shrink-0"
                >
                  <span>Partners</span>
                </a>
                <a
                  href="#why-partner"
                  className="card-link inline-flex items-center rounded-md border border-neutral-200 bg-white hover:bg-black hover:text-white hover:border-black px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-black transition-colors shrink-0"
                >
                  <span>Why Acceleron</span>
                </a>
                <a
                  href="#engage"
                  className="card-link inline-flex items-center rounded-md border border-neutral-200 bg-white hover:bg-black hover:text-white hover:border-black px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-black transition-colors shrink-0"
                >
                  <span>Partner With Us</span>
                </a>
              </div>
            </div>

            {/* Bottom Row: Filter Tabs & Results Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-neutral-200/70">
              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 w-full sm:w-auto">
                <span className="text-[11px] font-semibold text-neutral-600 mr-1 hidden sm:inline">
                  Filter:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                    selectedCategory === "all"
                      ? "bg-black text-white"
                      : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 hover:text-black border border-neutral-200"
                  }`}
                >
                  All Alliances ({PARTNERS.length})
                </button>
                {ALLIANCE_DOMAINS.map((domain) => {
                  const isSelected = selectedCategory === domain.id;
                  const count = categoryCounts.get(domain.id) ?? 0;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => setSelectedCategory(domain.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                        isSelected
                          ? "bg-black text-white"
                          : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 hover:text-black border border-neutral-200"
                      }`}
                    >
                      {domain.title} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Live Filter Indicator */}
              {isFiltering && (
                <div className="flex items-center gap-2 text-xs text-neutral-700">
                  <span>
                    Showing <strong className="text-black">{filteredPartners.length}</strong> of{" "}
                    {PARTNERS.length} alliances
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="text-xs font-bold text-black hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ═══════════════════ SECTION 2: EXECUTIVE ALLIANCE DIRECTORY ═══════════════════ */}
        {!isFiltering && (
          <section
            id="alliance-domains"
            className="bg-white relative z-10 py-12 sm:py-16 md:py-20 border-b border-neutral-200 scroll-mt-28"
          >
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 leading-tight">
                    Certified Platforms Powering Enterprise Modernization
                  </h2>
                  <p className="text-neutral-700 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
                    Delivering deep competencies, certified solution architects, and continuous co-innovation across global technology leaders.
                  </p>
                </div>
              </Reveal>

              {/* 4 ALLIANCE DOMAIN SUMMARY CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {ALLIANCE_DOMAINS.map((domain, idx) => {
                  const domainPartners = PARTNERS.filter(
                    (p) => p.category === domain.id,
                  );
                  return (
                    <div key={domain.id} className="h-full">
                      <Reveal delay={idx * 0.08} className="h-full">
                        <AllianceDomainCard
                          domain={domain}
                          partners={domainPartners}
                          onSelectCategory={handleDomainSelect}
                        />
                      </Reveal>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════ SECTION 3: PARTNERS DIRECTORY GRID ═══════════════════ */}
        <section
          id="partners-grid"
          className="bg-white container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-14 sm:py-20 scroll-mt-32"
        >
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
              <div className="max-w-3xl space-y-3">
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black leading-tight">
                  {selectedCategory === "all"
                    ? "Strategic Technology Alliances"
                    : selectedCategory}
                </h2>
                <p className="text-neutral-700 text-sm sm:text-base md:text-lg leading-relaxed">
                  Certified enterprise platforms engineered, integrated, and managed end-to-end by Acceleron practice specialists.
                </p>
              </div>

              <div className="shrink-0 flex flex-wrap items-center gap-2 sm:gap-3">
                <Link
                  to="/services"
                  className="card-link btn btn-secondary btn-sm text-black hover:bg-neutral-100"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/contact"
                  hash="form"
                  className="btn bg-black hover:bg-neutral-800 text-white btn-sm"
                >
                  Consult Specialists
                </Link>
              </div>
            </div>
          </Reveal>

          {filteredPartners.length === 0 ? (
            <div className="max-w-3xl mx-auto py-8 text-center">
              <div className="rounded-md bg-neutral-100/75 p-6 sm:p-10">
                <h3 className="text-xl font-bold text-black mb-2">
                  No matching alliances found
                </h3>
                <p className="text-neutral-700 text-sm mb-6 max-w-md mx-auto">
                  We couldn't find any technology partners matching "{searchQuery}". Try searching for terms like "SAP", "Zoho", "AWS", "Microsoft", or "Trimble".
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    Clear Search &amp; Filters
                  </button>
                  <Link
                    to="/contact"
                    hash="form"
                    className="btn bg-black hover:bg-neutral-800 text-white btn-sm"
                  >
                    Discuss Custom Integration
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-7">
              {filteredPartners.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06} className="h-full">
                  <PartnerCardItem item={item} />
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* ═══════════════════ SECTION 4: WHY PARTNER WITH ACCELERON ═══════════════════ */}
        <section
          id="why-partner"
          className="bg-white text-black border-y border-neutral-200 py-14 sm:py-18 md:py-22 relative z-10 scroll-mt-28"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  Why Global Technology Leaders Partner with Acceleron
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  We bridge enterprise software platforms with heavy industrial realities, accelerating adoption and ensuring long-term operational value.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {ALLIANCE_PILLARS.map((pillar, idx) => {
                const PillarIcon = pillar.icon;
                return (
                  <div key={pillar.title} className="h-full">
                    <Reveal delay={idx * 0.08} className="h-full">
                      <div className="rounded-md bg-neutral-50/90 p-5 sm:p-6 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <PillarIcon className={`h-6 w-6 ${pillar.iconColor}`} />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                              {pillar.subtitle}
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-bold text-black mb-1.5">
                            {pillar.title}
                          </h3>
                          <p className="text-xs text-neutral-700 leading-relaxed">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 5: BOTTOM CTA BANNER ═══════════════════ */}
        <section
          id="engage"
          className="border-t border-border/80 bg-gradient-to-br from-card via-card to-brand-red/5 py-14 sm:py-18 md:py-22 scroll-mt-28"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Interested in Partnering with Acceleron Solutions?
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed">
                We welcome technology providers, cloud platforms, independent software vendors (ISVs), and industrial OEMs to expand their enterprise market presence across India and global delivery markets.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-muted-foreground mb-7 sm:mb-8">
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-black shrink-0"
                    aria-hidden="true"
                  />
                  <span>Dedicated Alliance Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-black shrink-0"
                    aria-hidden="true"
                  />
                  <span>Joint Go-To-Market &amp; Co-Selling</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-black shrink-0"
                    aria-hidden="true"
                  />
                  <span>Certified COE Enablement</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
                <Link
                  to="/contact"
                  hash="form"
                  className="btn btn-primary btn-lg shadow-md shadow-brand-red/20"
                >
                  <span>Schedule Alliance Briefing</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="btn btn-secondary btn-lg inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Our Heritage</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}
