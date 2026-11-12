import express, { type Response } from 'express';
import patientsService from '../services/patients.ts';
import type { PatientPublicData } from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<PatientPublicData[]>) => {
  const data = patientsService.getEntries();
  res.send(data);
});

export default router;
