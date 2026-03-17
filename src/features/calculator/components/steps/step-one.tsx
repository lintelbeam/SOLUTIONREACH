import { Chip } from "@/features/calculator/components/ui/chip";
import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { PlainSelect } from "@/features/calculator/components/ui/plain-select";
import { PrimaryButton } from "@/features/calculator/components/ui/primary-button";
import { ProgressRail } from "@/features/calculator/components/ui/progress-rail";

export function StepOne({
  selectedCompany,
  availableInsurers,
  selectedInsurers,
  progressStage,
  onSelectCompany,
  onRemoveInsurer,
  onContinue,
}: {
  selectedCompany: string;
  availableInsurers: string[];
  selectedInsurers: string[];
  progressStage: 1 | 2 | 3;
  onSelectCompany: (value: string) => void;
  onRemoveInsurer: (insurer: string) => void;
  onContinue: () => void;
}) {
  return (
    <section>
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="max-w-[38rem] space-y-7">
          <Eyebrow>SR Insurance: ROI Calculator</Eyebrow>
          <h1 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.5rem]">
            Tell us which insurance companies your patients use
          </h1>
          <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.18rem] sm:leading-[1.45] lg:text-[1.25rem]">
            Every practice is different. Select the insurance companies your patients use,
            and we&apos;ll show you the most accurate savings estimate for your office.
          </p>
        </div>

        <div className="space-y-5 lg:pt-6">
          <p className="text-[1rem] leading-relaxed text-black/85 sm:text-[1.08rem]">
            <span className="font-semibold">In a hurry?</span> Totally get it. Choose your
            top three insurance companies and we&apos;ll still give you a solid savings estimate.
          </p>

          <PlainSelect
            value={selectedCompany}
            onChange={onSelectCompany}
            options={availableInsurers}
          />
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <PrimaryButton onClick={onContinue} disabled={selectedInsurers.length === 0}>
          Continue
        </PrimaryButton>
      </div>

      <div className="mt-4 border-t border-black/75 pt-5">
        <p className="text-base font-semibold sm:text-[1.2rem]">Your patients&apos; insurance companies:</p>

        <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
          {selectedInsurers.length ? (
            selectedInsurers.map((insurer) => (
              <Chip key={insurer} label={insurer} onRemove={() => onRemoveInsurer(insurer)} />
            ))
          ) : (
            <p className="text-[0.95rem] text-black/60 sm:text-[1.15rem]">
              Select one or more insurance companies to continue.
            </p>
          )}
        </div>
      </div>

      <ProgressRail activeStage={progressStage} />
    </section>
  );
}
