import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { PrimaryButton } from "@/features/calculator/components/ui/primary-button";
import { ProgressRail } from "@/features/calculator/components/ui/progress-rail";
import { ValueSelect } from "@/features/calculator/components/ui/value-select";
import { formatCurrency } from "@/features/calculator/utils";

import type { OfficeInputs } from "@/features/calculator/types";

export function StepThree({
  officeInputs,
  hourlyCostOptions,
  timeOptions,
  progressStage,
  onOfficeInputChange,
  onViewResults,
}: {
  officeInputs: OfficeInputs;
  hourlyCostOptions: number[];
  timeOptions: number[];
  progressStage: 1 | 2 | 3;
  onOfficeInputChange: <K extends keyof OfficeInputs>(key: K, value: OfficeInputs[K]) => void;
  onViewResults: () => void;
}) {
  return (
    <section>
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="max-w-[38rem] space-y-7">
          <Eyebrow>Insurance Savings Calculator</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.35rem]">
            What does your current process cost you?
          </h2>
          <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
            Enter the time and cost it takes your office to complete insurance tasks during
            a typical workday.
          </p>
          <p className="max-w-[32rem] text-[0.9rem] leading-relaxed text-black/70 sm:text-[1rem]">
            We use industry standards as a baseline, but entering your own data will give
            you a more accurate picture of your office&apos;s savings potential.
          </p>
        </div>

        <div className="space-y-6 lg:pt-2">
          <div>
            <p className="border-b border-black/60 pb-1 text-sm font-bold sm:text-[1.1rem]">
              Office cost
            </p>
            <div className="mt-5 flex items-center justify-between gap-5">
              <p className="text-sm font-bold sm:text-[1.1rem]">Employee hourly cost</p>
              <ValueSelect
                value={officeInputs.hourlyCost}
                options={hourlyCostOptions}
                formatLabel={(value) => `${formatCurrency(value)} `}
                onChange={(value) => onOfficeInputChange("hourlyCost", value)}
              />
            </div>
          </div>

          <div>
            <p className="border-b border-black/60 pb-1 text-sm font-bold sm:text-[1.1rem]">
              Office time
            </p>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between gap-5">
                <p className="text-sm font-bold sm:text-[1.1rem]">
                  Phone calls from patient to update insurance
                </p>
                <ValueSelect
                  value={officeInputs.patientUpdateMinutes}
                  options={timeOptions}
                  formatLabel={(value) => `${value} min`}
                  onChange={(value) => onOfficeInputChange("patientUpdateMinutes", value)}
                />
              </div>

              <div className="flex items-center justify-between gap-5">
                <p className="text-sm font-bold sm:text-[1.1rem]">
                  Phone calls to insurance to verify
                </p>
                <ValueSelect
                  value={officeInputs.insuranceVerifyMinutes}
                  options={timeOptions}
                  formatLabel={(value) => `${value} min`}
                  onChange={(value) => onOfficeInputChange("insuranceVerifyMinutes", value)}
                />
              </div>

              <div className="flex items-center justify-between gap-5">
                <p className="text-sm font-bold sm:text-[1.1rem]">
                  Phone calls to insurance to validate usage
                </p>
                <ValueSelect
                  value={officeInputs.validateUsageMinutes}
                  options={timeOptions}
                  formatLabel={(value) => `${value} min`}
                  onChange={(value) => onOfficeInputChange("validateUsageMinutes", value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <PrimaryButton onClick={onViewResults}>View Results</PrimaryButton>
      </div>

      <div className="mt-4 border-t border-black/75 pt-8" />
      <ProgressRail activeStage={progressStage} />
    </section>
  );
}
