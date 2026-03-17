export type Step = 1 | 2 | 3 | 4 | 5 | 6;

export type OfficeInputs = {
  hourlyCost: number;
  patientUpdateMinutes: number;
  insuranceVerifyMinutes: number;
  validateUsageMinutes: number;
};

export type ContactInputs = {
  name: string;
  email: string;
};

export type PatientCounts = Record<string, number>;

export type CalculatorMetrics = {
  totalPatients: number;
  supportedPatients: number;
  premiumSupport: number;
  patientUpdateMinutes: number;
  insuranceVerifyMinutes: number;
  validateUsageMinutes: number;
};
