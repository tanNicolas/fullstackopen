export interface DiagnoseEntry {
  code: string;
  name: string;
  latin?: string;
}

// type UUID = ReturnType<typeof crypto.randomUUID>;

export interface PatientEntry {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: string;
  occupation: string;
}

export type PatientEntrySafe = Omit<PatientEntry, 'ssn'>;

export type NewPatientEntry = Omit<PatientEntry, 'id'>;

export const GenderValues = {
  Male: 'male',
  Female: 'female',
  Other: 'other'
};

export type Gender = (typeof GenderValues)[keyof typeof GenderValues];
