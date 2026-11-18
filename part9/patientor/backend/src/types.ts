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

export type PatientEntrySafe = Omit<PatientEntry, 'ssn' | 'entries'>;

export type NewPatientEntry = z.infer<typeof NewPatientEntrySchema>;

export interface PatientEntry extends NewPatientEntry {
  id: string;
}

export interface PatientEntryError {
  error: string | $ZodIssue[];
}

export interface Patient {
  id: string;
  name: string;
  ssn: string;
  occupation: string;
  gender: Gender;
  dateOfBirth: string;
  entries: Entry[];
}

export type NonSensitivePatient = Omit<Patient, 'ssn' | 'entries'>;

// interface BaseEntry {
//   id: string;
//   description: string;
//   date: string;
//   specialist: string;
//   diagnosisCodes?: Array<DiagnoseEntry['code']>;
// }

const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3
} as const;

type HealthCheckRating =
  (typeof HealthCheckRating)[keyof typeof HealthCheckRating];

// interface HealthCheckEntry extends BaseEntry {
//   type: 'HealthCheck';
//   healthCheckRating: HealthCheckRating;
// }

// interface HospitalEntry extends BaseEntry {
//   type: 'Hospital';
//   discharge: {
//     date: string;
//     criteria: string;
//   };
// }

// interface OccupationalHealthcareEntry extends BaseEntry {
//   type: 'OccupationalHealthcare';
//   employerName: string;
//   startDate?: string;
//   endDate?: string;
//   sickLeave?: {
//     startDate: string;
//     endDate: string;
//   };
// }

// export type Entry =
//   | HospitalEntry
//   | OccupationalHealthcareEntry
//   | HealthCheckEntry;

const BaseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.custom<DiagnoseEntry['code']>()).optional()
});

export const NewEntrySchema = z.discriminatedUnion('type', [
  BaseEntrySchema.extend({
    type: z.literal('Hospital'),
    discharge: z.object({
      date: z.iso.date(),
      criteria: z.string()
    })
  }),
  BaseEntrySchema.extend({
    type: z.literal('HealthCheck'),
    healthCheckRating: z.union([
      z.literal(HealthCheckRating.Healthy),
      z.literal(HealthCheckRating.LowRisk),
      z.literal(HealthCheckRating.HighRisk),
      z.literal(HealthCheckRating.CriticalRisk)
    ])
  }),
  BaseEntrySchema.extend({
    type: z.literal('OccupationalHealthcare'),
    employerName: z.string(),
    startDate: z.iso.date().optional(),
    endDate: z.iso.date().optional(),
    sickLeave: z
      .object({
        startDate: z.iso.date().optional(),
        endDate: z.iso.date().optional()
      })
      .optional()
  })
]);

export type Entry = z.infer<typeof NewEntrySchema>;

type UnionOmit<T, K extends string | number | symbol> = T extends unknown
  ? Omit<T, K>
  : never;

export type NewEntry = UnionOmit<Entry, 'id'>;
