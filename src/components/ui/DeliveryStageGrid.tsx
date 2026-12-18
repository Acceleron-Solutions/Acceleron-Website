import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Animations";

export interface DeliveryStageItem {
  title: string;
  desc: string;
  milestoneLabel?: string;
  deliverable?: string;
}

interface DeliveryStageGridProps {
  items: DeliveryStageItem[];
  defaultMilestoneLabel?: string;
  expandableOnMobile?: boolean;
}

const STAGE_VISUALS: ReadonlyArray<{ icon: LucideIcon; colorClass: string }> = [
  { icon: Compass, colorClass: "text-blue-600" },
  { icon: Layers, colorClass: "text-indigo-600" },
  { icon: Cpu, colorClass: "text-emerald-600" },
  { icon: ShieldCheck, colorClass: "text-amber-600" },
];

/**
 * Shared 4-column enterprise delivery stage grid styled with borderless neutral
 * cards, rotating domain icons, and green milestone confirmation footers.
 */
export function DeliveryStageGrid({
  items,
  defaultMilestoneLabel = "SLA Governed Milestone",
  expandableOnMobile = false,
}: DeliveryStageGridProps) {
  const [showAllOnMobile, setShowAllOnMobile] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {items.map((item, idx) => {
          const { icon: StageIcon, colorClass } =
            STAGE_VISUALS[idx % STAGE_VISUALS.length];
          const hiddenOnMobile =
            expandableOnMobile && idx >= 3 && !showAllOnMobile;
          const milestoneLabel = item.milestoneLabel || defaultMilestoneLabel;

          return (
            <div
              key={`${item.title}-${idx}`}
              className={
                hiddenOnMobile ? "hidden sm:block h-full" : "block h-full"
              }
            >
              <Reveal delay={idx * 0.05} className="h-full">
                <article className="rounded-md bg-neutral-100/75 hover:bg-neutral-100 transition-colors p-5 sm:p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center mb-4">
                      <StageIcon
                        className={`h-6 w-6 shrink-0 ${colorClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-black mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-5">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-neutral-200/80 flex items-center justify-between gap-3">
                    {item.deliverable ? (
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                          {milestoneLabel}
                        </div>
                        <div className="text-xs font-semibold text-black mt-0.5 leading-snug">
                          {item.deliverable}
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-black">
                        {milestoneLabel}
                      </span>
                    )}
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </Reveal>
            </div>
          );
        })}
      </div>

      {expandableOnMobile && items.length > 3 && (
        <div className="sm:hidden pt-4 text-center">
          <button
            type="button"
            onClick={() => setShowAllOnMobile((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-neutral-300 hover:bg-neutral-50 bg-white cursor-pointer transition-colors"
            aria-expanded={showAllOnMobile}
          >
            <span>
              {showAllOnMobile
                ? "Show fewer phases"
                : `+ View ${items.length - 3} more phases`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showAllOnMobile ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </>
  );
}
