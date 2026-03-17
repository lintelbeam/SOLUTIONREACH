"use client";

import { useMemo, useState } from "react";

import {
  DEFAULT_CONTACT,
  DEFAULT_INSURERS,
  DEFAULT_NEW_INSURER_PATIENT_COUNT,
  DEFAULT_OFFICE_INPUTS,
  DEFAULT_PATIENT_COUNTS,
  HOURLY_COST_OPTIONS,
  INSURANCE_OPTIONS,
  PATIENT_OPTIONS,
  TIME_OPTIONS,
} from "@/features/calculator/constants";
import { StepFive } from "@/features/calculator/components/steps/step-five";
import { StepFour } from "@/features/calculator/components/steps/step-four";
import { StepOne } from "@/features/calculator/components/steps/step-one";
import { StepSix } from "@/features/calculator/components/steps/step-six";
import { StepThree } from "@/features/calculator/components/steps/step-three";
import { StepTwo } from "@/features/calculator/components/steps/step-two";
import { ProcessingOverlay } from "@/features/calculator/components/ui/processing-overlay";
import { SRLogo } from "@/features/calculator/components/ui/sr-logo";
import type { ContactInputs, OfficeInputs, Step } from "@/features/calculator/types";
import { calculateMetrics } from "@/features/calculator/utils";

export function CalculatorFlow() {
  const [step, setStep] = useState<Step>(1);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedInsurers, setSelectedInsurers] = useState<string[]>(DEFAULT_INSURERS);
  const [patientCounts, setPatientCounts] = useState(DEFAULT_PATIENT_COUNTS);
  const [officeInputs, setOfficeInputs] = useState(DEFAULT_OFFICE_INPUTS);
  const [contact, setContact] = useState(DEFAULT_CONTACT);
  const [isProcessing, setIsProcessing] = useState(false);

  const availableInsurers = useMemo(
    () => INSURANCE_OPTIONS.filter((company) => !selectedInsurers.includes(company)),
    [selectedInsurers],
  );

  const metrics = useMemo(
    () =>
      calculateMetrics({
        selectedInsurers,
        patientCounts,
        officeInputs,
      }),
    [selectedInsurers, patientCounts, officeInputs],
  );

  const progressStage: 1 | 2 | 3 = step >= 3 ? 2 : 1;

  const updateOfficeInput = <K extends keyof OfficeInputs>(
    key: K,
    value: OfficeInputs[K],
  ) => {
    setOfficeInputs((current) => ({ ...current, [key]: value }));
  };

  const updateContact = <K extends keyof ContactInputs>(
    key: K,
    value: ContactInputs[K],
  ) => {
    setContact((current) => ({ ...current, [key]: value }));
  };

  const addInsurer = (insurer: string) => {
    if (!insurer || selectedInsurers.includes(insurer)) {
      return;
    }

    setSelectedInsurers((current) => [...current, insurer]);
    setPatientCounts((current) => ({
      ...current,
      [insurer]: DEFAULT_NEW_INSURER_PATIENT_COUNT,
    }));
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

  const handleCompanySelect = (value: string) => {
    setSelectedCompany(value);
    addInsurer(value);
  };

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
            <StepOne
              selectedCompany={selectedCompany}
              availableInsurers={availableInsurers}
              selectedInsurers={selectedInsurers}
              progressStage={progressStage}
              onSelectCompany={handleCompanySelect}
              onRemoveInsurer={removeInsurer}
              onContinue={() => setStep(2)}
            />
          ) : null}

          {step === 2 ? (
            <StepTwo
              selectedInsurers={selectedInsurers}
              patientCounts={patientCounts}
              patientOptions={PATIENT_OPTIONS}
              progressStage={progressStage}
              onPatientCountChange={(insurer, value) =>
                setPatientCounts((current) => ({ ...current, [insurer]: value }))
              }
              onBack={() => setStep(1)}
              onContinue={() => setStep(3)}
            />
          ) : null}

          {step === 3 ? (
            <StepThree
              officeInputs={officeInputs}
              hourlyCostOptions={HOURLY_COST_OPTIONS}
              timeOptions={TIME_OPTIONS}
              progressStage={progressStage}
              onOfficeInputChange={updateOfficeInput}
              onViewResults={() => setStep(4)}
            />
          ) : null}

          {step === 4 ? (
            <StepFour
              contact={contact}
              progressStage={progressStage}
              onContactChange={updateContact}
              onSkip={() => setStep(5)}
              onViewResults={() => setStep(5)}
            />
          ) : null}

          {step === 5 ? (
            <StepFive
              contact={contact}
              supportedPatients={metrics.supportedPatients}
              totalPatients={metrics.totalPatients}
              isProcessing={isProcessing}
              onContactChange={updateContact}
              onViewSavings={runProcessingThenAdvance}
            />
          ) : null}

          {step === 6 ? (
            <StepSix
              supportedPatients={metrics.supportedPatients}
              totalPatients={metrics.totalPatients}
              premiumSupport={metrics.premiumSupport}
              patientUpdateMinutes={metrics.patientUpdateMinutes}
              insuranceVerifyMinutes={metrics.insuranceVerifyMinutes}
              validateUsageMinutes={metrics.validateUsageMinutes}
              hourlyCost={officeInputs.hourlyCost}
            />
          ) : null}
        </main>
      </div>

      <ProcessingOverlay isVisible={isProcessing} />
    </div>
  );
}
