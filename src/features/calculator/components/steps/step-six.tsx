import { Eyebrow } from "@/features/calculator/components/ui/eyebrow";
import { formatCurrency, formatNumber, minutesToSavings } from "@/features/calculator/utils";

function SavingsMetricRow({
  title,
  annualCostSavings,
  annualTimeSavings,
}: {
  title: string;
  annualCostSavings: string;
  annualTimeSavings: string;
}) {
  return (
    <div className="border-b border-black/45 pb-6">
      <p className="text-sm font-bold sm:text-[0.98rem]">{title}</p>
      <div className="mt-3 grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
            Annual Cost Savings
          </p>
          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
            {annualCostSavings}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
            Annual Time Savings
          </p>
          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
            {annualTimeSavings}
          </p>
        </div>
      </div>
    </div>
  );
}

export function StepSix({
  supportedPatients,
  totalPatients,
  premiumSupport,
  patientUpdateMinutes,
  insuranceVerifyMinutes,
  validateUsageMinutes,
  hourlyCost,
}: {
  supportedPatients: number;
  totalPatients: number;
  premiumSupport: number;
  patientUpdateMinutes: number;
  insuranceVerifyMinutes: number;
  validateUsageMinutes: number;
  hourlyCost: number;
}) {
  const updateCallSavings = formatCurrency(minutesToSavings(patientUpdateMinutes, hourlyCost));
  const verifyCallSavings = formatCurrency(minutesToSavings(insuranceVerifyMinutes, hourlyCost));
  const validateCallSavings = formatCurrency(minutesToSavings(validateUsageMinutes, hourlyCost));

  return (
    <section className="space-y-12">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div className="max-w-[36rem] space-y-7">
          <Eyebrow>Insurance Savings Calculator</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3rem]">
            Here&apos;s a breakdown of your office savings
          </h2>
          <p className="text-[1rem] leading-relaxed text-black/85 sm:text-[1.1rem]">
            Let&apos;s look at how many patients our system can support and break down the time
            and costs you could save with our insurance verification and eligibility tool.
          </p>
        </div>

        <div className="lg:pt-4">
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
      </div>

      <div className="border-t border-black/75 pt-9">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
          <article className="space-y-8 lg:pr-8">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.4rem]">
                SR Insurance Pro
              </h3>
              <p className="mt-2 max-w-[36rem] text-sm leading-relaxed text-black/80 sm:text-[1rem]">
                Solutionreach&apos;s SR Insurance Pro can help verify insurance in minutes. See
                how it would impact your office.
              </p>
            </div>

            <div className="border-b border-black/45 pb-6">
              <p className="text-sm font-bold sm:text-[0.98rem]">Number of Your Patients Supported</p>
              <div className="mt-3 flex gap-10">
                <div>
                  <p className="text-sm font-bold text-black/75">Verification</p>
                  <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                    {formatNumber(supportedPatients)}
                  </p>
                </div>
              </div>
            </div>

            <SavingsMetricRow
              title="Phone calls from patient to update insurance"
              annualCostSavings={updateCallSavings}
              annualTimeSavings={`${formatNumber(patientUpdateMinutes)} minutes`}
            />

            <SavingsMetricRow
              title="Phone calls to insurance to verify"
              annualCostSavings={verifyCallSavings}
              annualTimeSavings={`${formatNumber(insuranceVerifyMinutes)} minutes`}
            />

            <button
              type="button"
              className="inline-flex min-w-[17rem] items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/85 sm:text-base"
            >
              Request a Demo of SR Insurance Pro
            </button>
          </article>

          <article className="space-y-8 lg:border-l lg:border-black/45 lg:pl-8">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.4rem]">
                SR Insurance Premium
              </h3>
              <p className="mt-2 max-w-[36rem] text-sm leading-relaxed text-black/80 sm:text-[1rem]">
                Solutionreach&apos;s SR Insurance Premium can help verify and check insurance
                eligibility in minutes. See how it would impact your office.
              </p>
            </div>

            <div className="border-b border-black/45 pb-6">
              <p className="text-sm font-bold sm:text-[0.98rem]">Number of Your Patients Supported</p>
              <div className="mt-3 flex flex-wrap gap-10">
                <div>
                  <p className="text-sm font-bold text-black/75">Verification</p>
                  <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                    {formatNumber(supportedPatients)}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-bold text-black/75">Verification &amp; Eligibility</p>
                  <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                    {formatNumber(premiumSupport)}
                    <span className="ml-2 text-[1rem] font-semibold text-black/70 sm:text-[1.1rem]">
                      out of {formatNumber(totalPatients)}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <SavingsMetricRow
              title="Phone calls from patient to update insurance"
              annualCostSavings={updateCallSavings}
              annualTimeSavings={`${formatNumber(patientUpdateMinutes)} minutes`}
            />

            <SavingsMetricRow
              title="Phone calls to insurance to verify"
              annualCostSavings={verifyCallSavings}
              annualTimeSavings={`${formatNumber(insuranceVerifyMinutes)} minutes`}
            />

            <SavingsMetricRow
              title="Phone calls to insurance to validate usage"
              annualCostSavings={validateCallSavings}
              annualTimeSavings={`${formatNumber(validateUsageMinutes)} minutes`}
            />

            <button
              type="button"
              className="inline-flex min-w-[20rem] items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/85 sm:text-base"
            >
              Request a Demo of SR Insurance Premium
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
