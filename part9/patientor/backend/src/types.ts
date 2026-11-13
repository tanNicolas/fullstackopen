import type { $ZodIssue } from 'zod/v4/core';
import { z } from 'zod';

export interface DiagnoseEntry {
  code: string;
  name: string;
  latin?: string;
}

export const GenderValues = {
  Male: 'male',
  Female: 'female',
  Other: 'other'
};

export type Gender = (typeof GenderValues)[keyof typeof GenderValues];

export const NewPatientEntrySchema = z.object({
  name: z.string(),
  dateOfBirth: z.iso.date(),
  ssn: z.string(),
  gender: z.enum(GenderValues),
  occupation: z.string()
});

export type PatientEntrySafe = Omit<PatientEntry, 'ssn'>;

export type NewPatientEntry = z.infer<typeof NewPatientEntrySchema>;

export interface PatientEntry extends NewPatientEntry {
  id: string;
}

export interface PatientEntryError {
  error: string | $ZodIssue[];
}
