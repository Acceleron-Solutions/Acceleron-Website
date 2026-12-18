import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { OFFICIAL_HQ } from "../../constants/company";
import { getAssetUrl } from "../../lib/assets";

export const GAINWELL_GROUP_LOGO = "/Gainwell_Group_SVG_logo file.svg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white pt-16 sm:pt-20 pb-12 border-t border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-16 border-b border-neutral-800">
          {/* Brand & Lineage Column */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-5">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block cursor-pointer"
              aria-label="Acceleron Solutions Home"
            >
              <img
                src={getAssetUrl("/Acceleronwhitelogo.png")}
                alt="Acceleron Solutions"
                className="w-52 sm:w-60 lg:w-64 max-w-full h-auto object-contain opacity-95 transition-opacity hover:opacity-100"
              />
            </Link>
            <p className="text-neutral-200 text-xs sm:text-sm leading-relaxed max-w-sm">
              Acceleron Solutions is the enterprise technology arm of the Gainwell Group, engineering high-impact digital transformation through SAP, Zoho, predictive AI, and mission-critical cloud software.
            </p>

            <div className="pt-2">
              <div className="inline-flex max-w-full items-stretch rounded-md border border-neutral-800 bg-neutral-950 overflow-hidden">
                <div className="bg-white px-2.5 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-center shrink-0">
                  <img
                    src={getAssetUrl(GAINWELL_GROUP_LOGO)}
                    alt="Gainwell Group"
                    className="h-5 sm:h-7 w-auto object-contain"
                  />
                </div>
                <div className="border-l border-neutral-800 px-2.5 sm:px-3.5 py-2 sm:py-2.5 flex flex-col justify-center min-w-0">
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-neutral-300">
                    A Gainwell Group Company
                  </div>
                  <div className="text-[11px] sm:text-xs text-white font-medium">
                    80+ Years Industrial Legacy
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Practices &amp; Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-200">
              <li>
                <Link to="/services/sap" className="hover:text-white transition-colors">
                  SAP S/4HANA &amp; Cloud ERP
                </Link>
              </li>
              <li>
                <Link to="/services/zoho" className="hover:text-white transition-colors">
                  Zoho Enterprise Automation
                </Link>
              </li>
              <li>
                <Link to="/services/manageengine" className="hover:text-white transition-colors">
                  ITSM &amp; ManageEngine Operations
                </Link>
              </li>
              <li>
                <Link
                  to="/services/$category/$service"
                  params={{ category: "software-development", service: "custom-software-application-development" }}
                  className="hover:text-white transition-colors"
                >
                  Custom Software Engineering
                </Link>
              </li>
              <li>
                <Link
                  to="/services/$category/$service"
                  params={{ category: "software-development", service: "custom-ai-application-development" }}
                  className="hover:text-white transition-colors"
                >
                  Applied AI &amp; Analytics
                </Link>
              </li>
              <li>
                <Link
                  to="/services/$category/$service"
                  params={{ category: "it-infrastructure", service: "network-security-implementation" }}
                  className="hover:text-white transition-colors"
                >
                  Cyber Security &amp; Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Industries & Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Industries
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-200">
              <li>
                <Link to="/industries/mining" className="hover:text-white transition-colors">
                  Mining &amp; Heavy Fleet
                </Link>
              </li>
              <li>
                <Link to="/industries/discrete-manufacturing" className="hover:text-white transition-colors">
                  Discrete Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/industries/capital-goods" className="hover:text-white transition-colors">
                  Capital Goods &amp; ETO
                </Link>
              </li>
              <li>
                <Link to="/industries/transportation-services-logistics" className="hover:text-white transition-colors">
                  Logistics &amp; Supply Chain
                </Link>
              </li>
              <li>
                <Link to="/industries/healthcare" className="hover:text-white transition-colors">
                  Healthcare &amp; Life Sciences
                </Link>
              </li>
              <li>
                <Link to="/industries/engineering-construction-operations" className="hover:text-white transition-colors">
                  Engineering &amp; Construction
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Headquarters & Direct Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Global Headquarters
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-200">
              <div>
                <div>
                  <span className="font-semibold text-white block">
                    {OFFICIAL_HQ.company}
                  </span>
                  <span className="text-xs leading-relaxed text-neutral-200">
                    {OFFICIAL_HQ.address}
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={`mailto:${OFFICIAL_HQ.email}`}
                  className="hover:text-brand-red transition-colors text-xs font-medium text-white"
                >
                  {OFFICIAL_HQ.email}
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  hash="form"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-red-400 transition-colors"
                >
                  <span>Connect with practice leaders</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Legal, Compliance & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-300 text-center md:text-left">
          <p>© {currentYear} Acceleron Solutions Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 sm:gap-6">
            <Link to="/about" className="hover:text-white transition-colors">
              About Acceleron
            </Link>
            <Link to="/culture" className="hover:text-white transition-colors">
              Culture &amp; Careers
            </Link>
            <Link to="/csr" className="hover:text-white transition-colors">
              CSR
            </Link>
            <Link to="/contact" hash="form" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <a href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
