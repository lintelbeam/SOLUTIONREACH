import type { ContactInputs } from "@/features/calculator/types";

import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { PrimaryButton } from "@/features/calculator/components/ui/primary-button";
import { ProgressRail } from "@/features/calculator/components/ui/progress-rail";
import { TextInput } from "@/features/calculator/components/ui/text-input";

export function StepFour({
  contact,
  progressStage,
  onContactChange,
  onSkip,
  onViewResults,
}: {
  contact: ContactInputs;
  progressStage: 1 | 2 | 3;
  onContactChange: <K extends keyof ContactInputs>(key: K, value: ContactInputs[K]) => void;
  onSkip: () => void;
  onViewResults: () => void;
}) {
  return (
    <section>
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="max-w-[38rem] space-y-7">
          <Eyebrow>SR Insurance: ROI Calculator</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.35rem]">
            You&apos;re just one step away from seeing your potential savings
          </h2>
          <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
            Share a little information so our team is prepared if you&apos;d like to see a
            demo. If this feels like too much right now, you can skip ahead and simply see
            how many of your patients are covered by SR Insurance.
          </p>

          <button
            type="button"
            onClick={onSkip}
            className="text-left text-[0.92rem] text-black/85 underline underline-offset-2 transition hover:text-black sm:text-[1.08rem]"
          >
            Skip for now and show me how many of my patients&apos; insurance details I could
            access with SR Insurance
          </button>
        </div>

        <div className="space-y-4 lg:pt-6">
          <TextInput
            value={contact.name}
            onChange={(name) => onContactChange("name", name)}
            placeholder="Name"
          />
          <TextInput
            value={contact.email}
            onChange={(email) => onContactChange("email", email)}
            placeholder="Email"
            type="email"
          />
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
