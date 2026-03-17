import { BackButton } from "@/features/calculator/components/ui/back-button";
import { Chip } from "@/features/calculator/components/ui/chip";
import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { PrimaryButton } from "@/features/calculator/components/ui/primary-button";
import { ProgressRail } from "@/features/calculator/components/ui/progress-rail";
import { ValueSelect } from "@/features/calculator/components/ui/value-select";

export function StepTwo({
  selectedInsurers,
  patientCounts,
  patientOptions,
  progressStage,
  onPatientCountChange,
  onBack,
  onContinue,
}: {
  selectedInsurers: string[];
  patientCounts: Record<string, number>;
  patientOptions: number[];
  progressStage: 1 | 2 | 3;
  onPatientCountChange: (insurer: string, value: number) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <section>
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="max-w-[38rem] space-y-7">
          <Eyebrow>Insurance Savings Calculator</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.4rem]">
            About how many patients use this insurance?
          </h2>
          <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
            Don&apos;t have your EHR open right now? No worries at all. A quick estimate is
            perfect and will still give you a good idea of your potential savings.
          </p>
        </div>

        <div className="space-y-4 lg:pt-2">
          <div className="grid grid-cols-[1fr_1.35fr] gap-5 px-1 text-sm font-bold text-black sm:text-[1.1rem]">
            <p># of Patients</p>
            <p>Insurance company</p>
          </div>

          {selectedInsurers.map((insurer) => (
            <div key={insurer} className="grid grid-cols-[1fr_1.35fr] gap-5">
              <ValueSelect
                value={patientCounts[insurer] ?? 50}
                options={patientOptions}
                onChange={(value) => onPatientCountChange(insurer, value)}
              />
              <Chip label={insurer} className="justify-between" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex items-center justify-between gap-4">
        <BackButton onClick={onBack} />
        <PrimaryButton onClick={onContinue} disabled={selectedInsurers.length === 0}>
          Continue
        </PrimaryButton>
      </div>

      <div className="mt-4 border-t border-black/75 pt-8" />
      <ProgressRail activeStage={progressStage} />
    </section>
  );
}
