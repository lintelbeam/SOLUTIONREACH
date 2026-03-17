import type { ContactInputs, OfficeInputs, PatientCounts } from "@/features/calculator/types";

export const INSURANCE_OPTIONS = [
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

export const DEFAULT_INSURERS = [
  "AFLAC",
  "Blue Advantage",
  "Blue Cross of California Dental",
  "Cigna",
];

export const DEFAULT_PATIENT_COUNTS: PatientCounts = {
  AFLAC: 30,
  "Blue Advantage": 200,
  "Blue Cross of California Dental": 75,
  Cigna: 113,
};

export const PATIENT_OPTIONS = [10, 20, 30, 50, 75, 100, 113, 150, 200, 250, 300];
export const HOURLY_COST_OPTIONS = [20, 25, 30, 35, 40, 50];
export const TIME_OPTIONS = [5, 10, 15, 20, 25, 30, 45];

export const DEFAULT_OFFICE_INPUTS: OfficeInputs = {
  hourlyCost: 25,
  patientUpdateMinutes: 10,
  insuranceVerifyMinutes: 20,
  validateUsageMinutes: 20,
};

export const DEFAULT_CONTACT: ContactInputs = {
  name: "",
  email: "",
};

export const DEFAULT_NEW_INSURER_PATIENT_COUNT = 50;
