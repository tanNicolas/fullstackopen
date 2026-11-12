import express, { type Response, type Request } from 'express';
import patientsService from '../services/patients.ts';
import type {
  PatientEntrySafe,
  NewPatientEntry,
  PatientEntry
} from '../types.ts';
import parseNewPatientEntry from '../utils.ts';

const router = express.Router();

router.get('/', (_req, res: Response<PatientEntrySafe[]>) => {
  const data = patientsService.getEntries();
  res.send(data);
});

router.post(
  '/',
  (req: Request<{}, {}, NewPatientEntry>, res: Response<PatientEntry>) => {
    const newEntry = parseNewPatientEntry(req.body);
    const addedEntry = patientsService.addPatient(newEntry);
    res.json(addedEntry);
  }
);

export default router;
