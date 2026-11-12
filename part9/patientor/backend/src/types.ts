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

export type PatientPublicData = Omit<PatientEntry, 'ssn'>;

export type NewPatientEntry = Omit<PatientEntry, 'id'>;
