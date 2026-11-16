import patientsData from '../../data/patients.ts';
import type { PatientEntrySafe, NewPatientEntry, Patient } from '../types.ts';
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

const getPatientInfo = (id: string): null | Patient => {
  const patient = patientsData.find(patient => patient.id === id);
  if (!patient) return null;
  return {
    ...patient,
    entries: []
  };
};

export default { getEntries, addPatient, getPatientInfo };
