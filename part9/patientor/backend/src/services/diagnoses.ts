import diagnosesData from '../../data/diagnoses.ts';
import type { DiagnoseEntry } from '../types.ts';

const getEntries = (): DiagnoseEntry[] => {
  return diagnosesData;
};

export default { getEntries };
