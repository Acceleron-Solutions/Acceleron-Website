import { ArrowUpRight } from "lucide-react";
import { BreadcrumbBar, type BreadcrumbItem } from "./Breadcrumbs";
import { Reveal } from "./Animations";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { getAssetUrl } from "../../lib/assets";

export type PageHeroProps = {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  image: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  gradient?: string;
  icon?: ReactNode;
  imagePosition?: string;
  contentMaxWidth?: string;
  split?: boolean;
  splitOnMobile?: boolean;
  children?: ReactNode;
};

const HERO_TITLE_CLASS =
  "text-2xl sm:text-3xl md:text-[44px] lg:text-[52px] font-bold tracking-tight text-white mb-3 sm:mb-5 leading-[1.12] break-words [text-shadow:0_2px_16px_rgba(0,0,0,0.35)]";
const HERO_PRIMARY_CTA_CLASS =
  "group inline-flex items-center justify-center gap-1.5 sm:gap-2.5 rounded-md bg-brand-red hover:bg-brand-red-dark px-4 sm:px-7 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all";
const HERO_SECONDARY_CTA_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 hover:border-white/40 px-4 sm:px-7 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all";

/**
 * Shared hero CTA button pair with compact mobile sizing and wrap behavior.
 */
function HeroActions({
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
}: {
  ctaText: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}) {
  const arrowIcon = (
    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
      {ctaHref?.startsWith("#") ? (
        <a href={ctaHref} className={HERO_PRIMARY_CTA_CLASS}>
          <span>{ctaText}</span>
          {arrowIcon}
        </a>
      ) : (
        <Link
          to={(ctaHref === "/contact" || !ctaHref ? "/contact" : ctaHref) as any}
          hash={ctaHref === "/contact" || !ctaHref ? "form" : undefined}
          className={HERO_PRIMARY_CTA_CLASS}
        >
          <span>{ctaText}</span>
          {arrowIcon}
        </Link>
      )}
      {secondaryCtaText &&
        (secondaryCtaHref?.startsWith("#") ? (
          <a href={secondaryCtaHref} className={HERO_SECONDARY_CTA_CLASS}>
            {secondaryCtaText}
          </a>
        ) : (
          <Link
            to={
              (secondaryCtaHref === "/contact"
                ? "/contact"
                : secondaryCtaHref || "/services") as any
            }
            hash={secondaryCtaHref === "/contact" ? "form" : undefined}
            className={HERO_SECONDARY_CTA_CLASS}
          >
            {secondaryCtaText}
          </Link>
        ))}
    </div>
  );
}

export function PageHero({
  badge: _badge,
  title,
  subtitle,
  breadcrumbs,
  image,
  ctaText = "Talk to Our Experts",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  gradient = "from-[oklch(0.14_0.06_265)] to-[oklch(0.22_0.09_265)]",
  imagePosition,
  contentMaxWidth,
  split = false,
  children,
}: PageHeroProps) {
  return (
    <>
      {/* ═══════════════════ TCS-STYLE FIXED HERO BANNER ═══════════════════ */}
      {split ? (
        /* Split Hero Layout (Left: Text, Right: Framed Image) */
        <section className="tcs-sticky-hero sticky top-0 z-0 min-h-[380px] sm:min-h-[500px] lg:min-h-[580px] lg:max-h-[700px] flex items-center overflow-hidden bg-black text-white pt-20 lg:pt-24 pb-10 sm:pb-16 w-full">
          {/* Ambient Lighting & Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-red/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-[5] pointer-events-none" />
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-15 mix-blend-multiply pointer-events-none`} />

          <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Mobile Image (Rendered on top on mobile screens) */}
              {image && (
                <div className="lg:hidden w-full">
                  <Reveal>
                    <div className="relative rounded-lg overflow-hidden shadow-md border border-white/15 aspect-[16/10] bg-black/60">
                      <img
                        src={getAssetUrl(image)}
                        alt={title}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-full object-cover ${imagePosition || "object-[center_20%]"}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </Reveal>
                </div>
              )}

              {/* Text Column */}
              <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start">
                <Reveal>
                  <div className="flex flex-col items-start">
                    <h1 className={HERO_TITLE_CLASS}>
                      {title}
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed mb-5 sm:mb-8 max-w-xl">
                      {subtitle}
                    </p>
                    <HeroActions
                      ctaText={ctaText}
                      ctaHref={ctaHref}
                      secondaryCtaText={secondaryCtaText}
                      secondaryCtaHref={secondaryCtaHref}
                    />
                  </div>
                </Reveal>
              </div>

              {/* Desktop Framed Image Column */}
              {image && (
                <div className="hidden lg:block lg:col-span-5 xl:col-span-6">
                  <Reveal delay={0.15}>
                    <div className="relative rounded-lg overflow-hidden shadow-lg border border-white/15 aspect-[16/10] bg-black/60 group">
                      <img
                        src={getAssetUrl(image)}
                        alt={title}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-full object-cover ${imagePosition || "object-[center_20%]"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </Reveal>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* Full-Bleed Standard Hero Banner (TCS / Wipro Aesthetic) */
        <section className="tcs-sticky-hero sticky top-0 z-0 w-full overflow-hidden bg-black flex flex-col justify-end min-h-[380px] sm:min-h-[500px] lg:min-h-[580px] lg:max-h-[700px] pt-20 lg:pt-24 pb-10 sm:pb-16">
          {/* Full-Bleed Background Image - Crisp, vivid, and clearly visible */}
          {image && (
            <div className="absolute inset-0 z-0">
              <img
                src={getAssetUrl(image)}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${imagePosition || "object-center"} opacity-95`}
              />
            </div>
          )}

          {/* Subtle top scrim for navbar contrast */}
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/60 via-black/25 to-transparent z-[5] pointer-events-none" />

          {/* Feathered left blur + directional scrim: high legibility on left while keeping right focal artwork clear */}
          <div className="hero-left-blur z-[5]" aria-hidden="true" />
          <div className="hero-left-scrim z-[6]" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent z-[6] pointer-events-none" />

          {/* Banner Content Container */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className={`flex flex-col items-start ${contentMaxWidth || "max-w-4xl"}`}>
                <h1 className={HERO_TITLE_CLASS}>
                  {title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed mb-5 sm:mb-8 max-w-2xl [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
                  {subtitle}
                </p>
                <HeroActions
                  ctaText={ctaText}
                  ctaHref={ctaHref}
                  secondaryCtaText={secondaryCtaText}
                  secondaryCtaHref={secondaryCtaHref}
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ═══════════════════ TCS CURTAIN SHEET TOP (With Unified Breadcrumbs) ═══════════════════ */}
      {/* Slides UP over the sticky hero section when the user scrolls */}
      <div className="tcs-curtain-sheet relative z-10 bg-background shadow-[0_-25px_60px_rgba(0,0,0,0.35)] border-t border-border/80 w-full">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <BreadcrumbBar items={breadcrumbs} />
        )}
        {children}
      </div>
    </>
  );
}

export function PageContentWrapper({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`tcs-curtain-sheet relative z-10 bg-background shadow-[0_-25px_60px_rgba(0,0,0,0.35)] border-t border-border/80 w-full ${className}`}
    >
      {children}
    </div>
  );
}
