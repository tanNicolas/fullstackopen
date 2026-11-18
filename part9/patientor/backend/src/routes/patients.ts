import express, { type Response, type Request } from 'express';
import patientsService from '../services/patients.ts';
import {
  type NewPatientEntry,
  type PatientEntry,
  type PatientEntryError,
  type PatientEntrySafe,
  NewEntrySchema,
  NewPatientEntrySchema
} from '../types.ts';
import z from 'zod';

const router = express.Router();

router.get('/', (_req, res: Response<PatientEntrySafe[]>) => {
  const data = patientsService.getEntries();
  res.send(data);
});

router.post(
  '/',
  (
    req: Request<unknown, unknown, NewPatientEntry>,
    res: Response<PatientEntry | PatientEntryError>
  ) => {
    try {
      const newEntry = NewPatientEntrySchema.parse(req.body);
      const addedEntry = patientsService.addPatient(newEntry);
      res.json(addedEntry);
    } catch (error: unknown) {
      if (error instanceof z.ZodError) {
        res.status(400).send({ error: error.issues });
      } else {
        res.status(400).send({ error: 'unknown error' });
      }
    }
  }
);

router.get('/:id', (req, res) => {
  const { id } = req.params;
  const patient = patientsService.getPatientInfo(id);
  if (!patient) {
    return res.status(404).end();
  }
  return res.json(patient);
});

router.post('/:id/entries', (req, res) => {
  const { id } = req.params;
  try {
    const newEntry = NewEntrySchema.parse(req.body);
    const addedEntry = patientsService.addEntryToPatient(id, newEntry);
    if (!addedEntry) {
      return res.status(404).end();
    }
    return res.json(addedEntry);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return res.status(400).send({ error: error.issues });
    } else {
      return res.status(400).send({ error: 'unknown error' });
    }
  }
});

export default router;
