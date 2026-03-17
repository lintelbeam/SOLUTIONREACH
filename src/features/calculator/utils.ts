import type { CalculatorMetrics, OfficeInputs, PatientCounts } from "@/features/calculator/types";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function calculateMetrics({
  selectedInsurers,
  patientCounts,
  officeInputs,
}: {
  selectedInsurers: string[];
  patientCounts: PatientCounts;
  officeInputs: OfficeInputs;
}): CalculatorMetrics {
  const totalPatients = selectedInsurers.reduce(
    (sum, insurer) => sum + (patientCounts[insurer] ?? 0),
    0,
  );

  const efficiencyBoost =
    officeInputs.hourlyCost >= 35 ? 0.92 : officeInputs.hourlyCost >= 30 ? 0.96 : 1;

  const supportedPatients = Math.max(0, Math.round(totalPatients * efficiencyBoost));
  const premiumSupport = Math.max(0, Math.round(supportedPatients * 0.5));

  const patientUpdateMinutes = Math.round(totalPatients * officeInputs.patientUpdateMinutes * 0.322);
  const insuranceVerifyMinutes = Math.round(
    totalPatients * officeInputs.insuranceVerifyMinutes * 0.161,
  );
  const validateUsageMinutes = Math.round(totalPatients * officeInputs.validateUsageMinutes * 0.28);

  return {
    totalPatients,
    supportedPatients,
    premiumSupport,
    patientUpdateMinutes,
    insuranceVerifyMinutes,
    validateUsageMinutes,
  };
}

export function minutesToSavings(minutes: number, hourlyCost: number): number {
  return minutes * hourlyCost * 0.2625;
}
