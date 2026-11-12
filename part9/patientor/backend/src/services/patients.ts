import patientsData from '../../data/patients.ts';
import type { PatientEntrySafe, NewPatientEntry } from '../types.ts';
import { v1 as uuid } from 'uuid';

const getEntries = (): PatientEntrySafe[] => {
  return patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation
  }));
};

const addPatient = (entry: NewPatientEntry) => {
  const newPatientEntry = {
    id: uuid(),
    ...entry
  };
  patientsData.push(newPatientEntry);
  return newPatientEntry;
};

export default { getEntries, addPatient };
