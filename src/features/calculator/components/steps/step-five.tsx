import type { ContactInputs } from "@/features/calculator/types";

import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { PrimaryButton } from "@/features/calculator/components/ui/primary-button";
import { TextInput } from "@/features/calculator/components/ui/text-input";
import { formatNumber } from "@/features/calculator/utils";

export function StepFive({
  contact,
  supportedPatients,
  totalPatients,
  isProcessing,
  onContactChange,
  onViewSavings,
}: {
  contact: ContactInputs;
  supportedPatients: number;
  totalPatients: number;
  isProcessing: boolean;
  onContactChange: <K extends keyof ContactInputs>(key: K, value: ContactInputs[K]) => void;
  onViewSavings: () => void;
}) {
  return (
    <section>
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="max-w-[38rem] space-y-7">
          <Eyebrow>Insurance Savings Calculator</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.2rem]">
            Here&apos;s how many patients you could use SR Insurance with
          </h2>

          <p className="max-w-[31rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.14rem]">
            <span className="font-bold">Look at how many patients our system can help you with!</span>{" "}
            If you provide a little information, we can show you how much time and cost we
            can help you save.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold sm:text-[1.05rem]">Number of Your Patients we can support</p>
            <div className="mt-2 flex items-end gap-3">
              <p className="font-[family-name:var(--font-display)] text-[5.2rem] font-bold leading-[0.9] tracking-tight sm:text-[8rem]">
                {formatNumber(supportedPatients)}
              </p>
              <p className="pb-3 text-[1.3rem] font-bold sm:text-[1.8rem]">
                out of {formatNumber(totalPatients)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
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

          <div className="flex justify-end pt-2">
            <PrimaryButton onClick={onViewSavings} disabled={isProcessing}>
              {isProcessing ? "Processing..." : "View Savings"}
            </PrimaryButton>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-black/75 pt-8" />
    </section>
  );
}
