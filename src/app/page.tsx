"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

const INSURANCE_OPTIONS = [
  "AFLAC",
  "Blue Advantage",
  "Blue Cross of California Dental",
  "Cigna",
  "UnitedHealthcare",
  "Delta Dental",
  "Guardian",
  "MetLife",
  "Humana",
  "Principal",
];

const DEFAULT_INSURERS = [
  "AFLAC",
  "Blue Advantage",
  "Blue Cross of California Dental",
  "Cigna",
];

const DEFAULT_PATIENT_COUNTS: Record<string, number> = {
  AFLAC: 30,
  "Blue Advantage": 200,
  "Blue Cross of California Dental": 75,
  Cigna: 113,
};

const PATIENT_OPTIONS = [10, 20, 30, 50, 75, 100, 113, 150, 200, 250, 300];
const HOURLY_COST_OPTIONS = [20, 25, 30, 35, 40, 50];
const TIME_OPTIONS = [5, 10, 15, 20, 25, 30, 45];

type Step = 1 | 2 | 3 | 4 | 5 | 6;

type OfficeInputs = {
  hourlyCost: number;
  patientUpdateMinutes: number;
  insuranceVerifyMinutes: number;
  validateUsageMinutes: number;
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

function SRLogo() {
  return (
    <Image
      src="/solutionreach-blue 1.png"
      alt="Solutionreach"
      width={266}
      height={49}
      priority
      className="h-auto w-[190px] sm:w-[230px] lg:w-[266px]"
    />
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.24em] text-black">
      {children}
    </p>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex min-w-[10.5rem] items-center justify-center gap-3 rounded-full bg-black px-6 py-3 text-[1.03rem] font-semibold text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:bg-black/45"
    >
      <span>{children}</span>
      <ButtonArrowIcon />
    </button>
  );
}

function ButtonArrowIcon() {
  return (
    <svg
      aria-hidden
      width="33"
      height="15"
      viewBox="0 0 33 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path d="M0 7.25745H29.7079" stroke="white" strokeWidth="2" />
      <path
        d="M23.7079 0.757446L30.9613 7.00939L23.7079 13.7574"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}

function SelectChevronIcon() {
  return (
    <svg
      aria-hidden
      width="13"
      height="10"
      viewBox="0 0 13 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.5996 1.12506L6.36232 8.12506L1.12503 1.12506"
        fill="white"
      />
      <path
        d="M11.5996 1.12506L6.36232 8.12506L1.12503 1.12506"
        stroke="#183166"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlainSelect({
  value,
  onChange,
  options,
  className,
  formatLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  className?: string;
  formatLabel?: (value: string) => string;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 pr-11 text-[1.05rem] text-black outline-none transition focus:border-black"
      >
        <option value="">Choose insurance companies</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {formatLabel ? formatLabel(option) : option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
        <SelectChevronIcon />
      </span>
    </div>
  );
}

function ValueSelect({
  value,
  options,
  onChange,
  formatLabel,
}: {
  value: number;
  options: number[];
  onChange: (value: number) => void;
  formatLabel?: (value: number) => string;
}) {
  return (
    <div className="relative w-fit">
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-12 w-[7.5rem] appearance-none rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 pr-10 text-[1.05rem] text-black outline-none transition focus:border-black"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {formatLabel ? formatLabel(option) : option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
        <SelectChevronIcon />
      </span>
    </div>
  );
}

function Chip({
  label,
  onRemove,
  className,
}: {
  label: string;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex h-11 items-center gap-3 rounded-[0.6rem] border border-black/45 bg-[#efefef] px-5 text-[1.04rem] text-black ${className ?? ""}`}
    >
      <span>{label}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="text-lg leading-none text-black/80 transition hover:text-black"
        >
          x
        </button>
      ) : null}
    </div>
  );
}

function ProgressRail({ activeStage }: { activeStage: 1 | 2 | 3 }) {
  const progressWidth = activeStage === 1 ? "0%" : activeStage === 2 ? "50%" : "100%";

  return (
    <div className="mx-auto mt-12 w-full max-w-[820px] px-6">
      <div className="relative h-8">
        <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-black/35" />
        <span
          className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-black transition-[width] duration-300"
          style={{ width: progressWidth }}
        />
        {[0, 50, 100].map((left, index) => {
          const nodeStage = (index + 1) as 1 | 2 | 3;
          const isActive = nodeStage <= activeStage;

          return (
            <span
              key={left}
              className={`absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-full border border-black/75 transition ${
                isActive ? "bg-black" : "bg-[#efefef]"
              }`}
              style={{ left: `calc(${left}% - 1rem)` }}
            />
          );
        })}
      </div>
    </div>
  );
}

function TextInput({
  value,
  placeholder,
  onChange,
  type = "text",
}: {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
}) {
  return (
    <input
      value={value}
      type={type}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-12 w-full rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 text-[1.05rem] text-black outline-none transition placeholder:text-black/35 focus:border-black"
    />
  );
}

export default function Home() {
  const [step, setStep] = useState<Step>(1);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedInsurers, setSelectedInsurers] = useState<string[]>(DEFAULT_INSURERS);
  const [patientCounts, setPatientCounts] = useState<Record<string, number>>(DEFAULT_PATIENT_COUNTS);
  const [officeInputs, setOfficeInputs] = useState<OfficeInputs>({
    hourlyCost: 25,
    patientUpdateMinutes: 10,
    insuranceVerifyMinutes: 20,
    validateUsageMinutes: 20,
  });
  const [contact, setContact] = useState({ name: "", email: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const availableInsurers = INSURANCE_OPTIONS.filter(
    (company) => !selectedInsurers.includes(company),
  );

  const totalPatients = useMemo(
    () => selectedInsurers.reduce((sum, insurer) => sum + (patientCounts[insurer] ?? 0), 0),
    [selectedInsurers, patientCounts],
  );

  const supportedPatients = useMemo(() => {
    const efficiencyBoost = officeInputs.hourlyCost >= 35 ? 0.92 : officeInputs.hourlyCost >= 30 ? 0.96 : 1;
    return Math.max(0, Math.round(totalPatients * efficiencyBoost));
  }, [officeInputs.hourlyCost, totalPatients]);

  const premiumSupport = useMemo(
    () => Math.max(0, Math.round(supportedPatients * 0.5)),
    [supportedPatients],
  );

  const patientUpdateMinutes = useMemo(
    () => Math.round(totalPatients * officeInputs.patientUpdateMinutes * 0.322),
    [officeInputs.patientUpdateMinutes, totalPatients],
  );

  const insuranceVerifyMinutes = useMemo(
    () => Math.round(totalPatients * officeInputs.insuranceVerifyMinutes * 0.161),
    [officeInputs.insuranceVerifyMinutes, totalPatients],
  );

  const validateUsageMinutes = useMemo(
    () => Math.round(totalPatients * officeInputs.validateUsageMinutes * 0.28),
    [officeInputs.validateUsageMinutes, totalPatients],
  );

  const minutesToSavings = (minutes: number) => minutes * officeInputs.hourlyCost * 0.2625;

  const addInsurer = (insurer: string) => {
    if (!insurer || selectedInsurers.includes(insurer)) {
      return;
    }

    setSelectedInsurers((current) => [...current, insurer]);
    setPatientCounts((current) => ({ ...current, [insurer]: 50 }));
    setSelectedCompany("");
  };

  const removeInsurer = (insurer: string) => {
    setSelectedInsurers((current) => current.filter((entry) => entry !== insurer));
    setPatientCounts((current) => {
      const next = { ...current };
      delete next[insurer];
      return next;
    });
  };

  const progressStage: 1 | 2 | 3 = step >= 3 ? 2 : 1;

  const runProcessingThenAdvance = () => {
    setIsProcessing(true);

    window.setTimeout(() => {
      setIsProcessing(false);
      setStep(6);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_-10%,#fafafa_0%,#f2f2f2_38%,#ebebeb_70%,#e6e6e6_100%)] text-black">
      <div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <SRLogo />

        <main className="mt-10 lg:mt-14">
          {step === 1 ? (
            <section>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                <div className="max-w-[38rem] space-y-7">
                  <Eyebrow>SR Insurance: ROI Calculator</Eyebrow>
                  <h1 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.5rem]">
                    Tell us which insurance companies your patients use
                  </h1>
                  <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.18rem] sm:leading-[1.45] lg:text-[1.25rem]">
                    Every practice is different. Select the insurance companies your
                    patients use, and we&apos;ll show you the most accurate savings estimate
                    for your office.
                  </p>
                </div>

                <div className="space-y-5 lg:pt-6">
                  <p className="text-[1rem] leading-relaxed text-black/85 sm:text-[1.08rem]">
                    <span className="font-semibold">In a hurry?</span> Totally get it.
                    Choose your top three insurance companies and we&apos;ll still give you a
                    solid savings estimate.
                  </p>

                  <PlainSelect
                    value={selectedCompany}
                    onChange={(value) => {
                      setSelectedCompany(value);
                      addInsurer(value);
                    }}
                    options={availableInsurers}
                  />
                </div>
              </div>

              <div className="mt-12 flex justify-end">
                <PrimaryButton
                  onClick={() => setStep(2)}
                  disabled={selectedInsurers.length === 0}
                >
                  Continue
                </PrimaryButton>
              </div>

              <div className="mt-4 border-t border-black/75 pt-5">
                <p className="text-base font-semibold sm:text-[1.2rem]">
                  Your patients&apos; insurance companies:
                </p>

                <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
                  {selectedInsurers.length ? (
                    selectedInsurers.map((insurer) => (
                      <Chip
                        key={insurer}
                        label={insurer}
                        onRemove={() => removeInsurer(insurer)}
                      />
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
          ) : null}

          {step === 2 ? (
            <section>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                <div className="max-w-[38rem] space-y-7">
                  <Eyebrow>Insurance Savings Calculator</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.4rem]">
                    About how many patients use this insurance?
                  </h2>
                  <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
                    Don&apos;t have your EHR open right now? No worries at all. A quick
                    estimate is perfect and will still give you a good idea of your
                    potential savings.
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
                        options={PATIENT_OPTIONS}
                        onChange={(value) =>
                          setPatientCounts((current) => ({ ...current, [insurer]: value }))
                        }
                      />
                      <Chip label={insurer} className="justify-between" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex min-w-[8rem] items-center justify-center rounded-full border border-black bg-transparent px-6 py-3 text-[1rem] font-semibold text-black transition hover:bg-black/5"
                >
                  Back
                </button>
                <PrimaryButton
                  onClick={() => setStep(3)}
                  disabled={selectedInsurers.length === 0}
                >
                  Continue
                </PrimaryButton>
              </div>

              <div className="mt-4 border-t border-black/75 pt-8" />
              <ProgressRail activeStage={progressStage} />
            </section>
          ) : null}

          {step === 3 ? (
            <section>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                <div className="max-w-[38rem] space-y-7">
                  <Eyebrow>Insurance Savings Calculator</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.35rem]">
                    What does your current process cost you?
                  </h2>
                  <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
                    Enter the time and cost it takes your office to complete insurance
                    tasks during a typical workday.
                  </p>
                  <p className="max-w-[32rem] text-[0.9rem] leading-relaxed text-black/70 sm:text-[1rem]">
                    We use industry standards as a baseline, but entering your own data
                    will give you a more accurate picture of your office&apos;s savings
                    potential.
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
                        options={HOURLY_COST_OPTIONS}
                        formatLabel={(value) => `${formatCurrency(value)} `}
                        onChange={(value) =>
                          setOfficeInputs((current) => ({ ...current, hourlyCost: value }))
                        }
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
                          options={TIME_OPTIONS}
                          formatLabel={(value) => `${value} min`}
                          onChange={(value) =>
                            setOfficeInputs((current) => ({
                              ...current,
                              patientUpdateMinutes: value,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between gap-5">
                        <p className="text-sm font-bold sm:text-[1.1rem]">
                          Phone calls to insurance to verify
                        </p>
                        <ValueSelect
                          value={officeInputs.insuranceVerifyMinutes}
                          options={TIME_OPTIONS}
                          formatLabel={(value) => `${value} min`}
                          onChange={(value) =>
                            setOfficeInputs((current) => ({
                              ...current,
                              insuranceVerifyMinutes: value,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between gap-5">
                        <p className="text-sm font-bold sm:text-[1.1rem]">
                          Phone calls to insurance to validate usage
                        </p>
                        <ValueSelect
                          value={officeInputs.validateUsageMinutes}
                          options={TIME_OPTIONS}
                          formatLabel={(value) => `${value} min`}
                          onChange={(value) =>
                            setOfficeInputs((current) => ({
                              ...current,
                              validateUsageMinutes: value,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex justify-end">
                <PrimaryButton onClick={() => setStep(4)}>View Results</PrimaryButton>
              </div>

              <div className="mt-4 border-t border-black/75 pt-8" />
              <ProgressRail activeStage={progressStage} />
            </section>
          ) : null}

          {step === 4 ? (
            <section>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                <div className="max-w-[38rem] space-y-7">
                  <Eyebrow>SR Insurance: ROI Calculator</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.35rem]">
                    You&apos;re just one step away from seeing your potential savings
                  </h2>
                  <p className="max-w-[30rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.15rem]">
                    Share a little information so our team is prepared if you&apos;d like to
                    see a demo. If this feels like too much right now, you can skip ahead
                    and simply see how many of your patients are covered by SR Insurance.
                  </p>

                  <button
                    type="button"
                    onClick={() => setStep(5)}
                    className="text-left text-[0.92rem] text-black/85 underline underline-offset-2 transition hover:text-black sm:text-[1.08rem]"
                  >
                    Skip for now and show me how many of my patients&apos; insurance details I
                    could access with SR Insurance
                  </button>
                </div>

                <div className="space-y-4 lg:pt-6">
                  <TextInput
                    value={contact.name}
                    onChange={(name) => setContact((current) => ({ ...current, name }))}
                    placeholder="Name"
                  />
                  <TextInput
                    value={contact.email}
                    onChange={(email) => setContact((current) => ({ ...current, email }))}
                    placeholder="Email"
                    type="email"
                  />
                </div>
              </div>

              <div className="mt-12 flex justify-end">
                <PrimaryButton onClick={() => setStep(5)}>View Results</PrimaryButton>
              </div>

              <div className="mt-4 border-t border-black/75 pt-8" />
              <ProgressRail activeStage={progressStage} />
            </section>
          ) : null}

          {step === 5 ? (
            <section>
              <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                <div className="max-w-[38rem] space-y-7">
                  <Eyebrow>Insurance Savings Calculator</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3.2rem]">
                    Here&apos;s how many patients you could use SR Insurance with
                  </h2>

                  <p className="max-w-[31rem] text-[1rem] leading-relaxed text-black/85 sm:text-[1.14rem]">
                    <span className="font-bold">Look at how many patients our system can help you with!</span>{" "}
                    If you provide a little information, we can show you how much time and
                    cost we can help you save.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-bold sm:text-[1.05rem]">
                      Number of Your Patients we can support
                    </p>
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
                      onChange={(name) => setContact((current) => ({ ...current, name }))}
                      placeholder="Name"
                    />
                    <TextInput
                      value={contact.email}
                      onChange={(email) => setContact((current) => ({ ...current, email }))}
                      placeholder="Email"
                      type="email"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <PrimaryButton onClick={runProcessingThenAdvance} disabled={isProcessing}>
                      {isProcessing ? "Processing..." : "View Savings"}
                    </PrimaryButton>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-black/75 pt-8" />
            </section>
          ) : null}

          {step === 6 ? (
            <section className="space-y-12">
              <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
                <div className="max-w-[36rem] space-y-7">
                  <Eyebrow>Insurance Savings Calculator</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-[2.2rem] font-bold leading-[1.14] tracking-tight sm:text-[3rem]">
                    Here&apos;s a breakdown of your office savings
                  </h2>
                  <p className="text-[1rem] leading-relaxed text-black/85 sm:text-[1.1rem]">
                    Let&apos;s look at how many patients our system can support and break down
                    the time and costs you could save with our insurance verification and
                    eligibility tool.
                  </p>
                </div>

                <div className="lg:pt-4">
                  <p className="text-sm font-bold sm:text-[1.05rem]">
                    Number of Your Patients we can support
                  </p>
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
                        Solutionreach&apos;s SR Insurance Pro can help verify insurance in
                        minutes. See how it would impact your office.
                      </p>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Number of Your Patients Supported
                      </p>
                      <div className="mt-3 flex gap-10">
                        <div>
                          <p className="text-sm font-bold text-black/75">Verification</p>
                          <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                            {formatNumber(supportedPatients)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Phone calls from patient to update insurance
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Cost Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatCurrency(minutesToSavings(patientUpdateMinutes))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Time Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatNumber(patientUpdateMinutes)} minutes
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Phone calls to insurance to verify
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Cost Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatCurrency(minutesToSavings(insuranceVerifyMinutes))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Time Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatNumber(insuranceVerifyMinutes)} minutes
                          </p>
                        </div>
                      </div>
                    </div>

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
                        Solutionreach&apos;s SR Insurance Premium can help verify and check
                        insurance eligibility in minutes. See how it would impact your
                        office.
                      </p>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Number of Your Patients Supported
                      </p>
                      <div className="mt-3 flex flex-wrap gap-10">
                        <div>
                          <p className="text-sm font-bold text-black/75">Verification</p>
                          <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                            {formatNumber(supportedPatients)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-black/75">
                            Verification &amp; Eligibility
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2.8rem] font-bold leading-none">
                            {formatNumber(premiumSupport)}
                            <span className="ml-2 text-[1rem] font-semibold text-black/70 sm:text-[1.1rem]">
                              out of {formatNumber(totalPatients)}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Phone calls from patient to update insurance
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Cost Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatCurrency(minutesToSavings(patientUpdateMinutes))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Time Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatNumber(patientUpdateMinutes)} minutes
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Phone calls to insurance to verify
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Cost Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatCurrency(minutesToSavings(insuranceVerifyMinutes))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Time Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatNumber(insuranceVerifyMinutes)} minutes
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-b border-black/45 pb-6">
                      <p className="text-sm font-bold sm:text-[0.98rem]">
                        Phone calls to insurance to validate usage
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Cost Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatCurrency(minutesToSavings(validateUsageMinutes))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-black/70 sm:text-sm">
                            Annual Time Savings
                          </p>
                          <p className="font-[family-name:var(--font-display)] text-[2rem] font-bold leading-tight sm:text-[2.6rem]">
                            {formatNumber(validateUsageMinutes)} minutes
                          </p>
                        </div>
                      </div>
                    </div>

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
          ) : null}
        </main>
      </div>

      {isProcessing ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 px-6">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/65">
              Processing
            </p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-black">
              Generating your savings breakdown...
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
