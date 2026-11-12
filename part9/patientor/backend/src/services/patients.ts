import patientsData from '../../data/patients.ts';
import type { PatientPublicData } from '../types.ts';

const getEntries = (): PatientPublicData[] => {
  return patientsData.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation
  }));
};

export default { getEntries };
