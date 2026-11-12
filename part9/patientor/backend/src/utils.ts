import type { NewPatientEntry, Gender } from './types.ts';
import { GenderValues } from './types.ts';

const parseNewPatientEntry = (object: unknown): NewPatientEntry => {
  if (!object || typeof object !== 'object') {
    throw new Error('Incorrect or missing data');
  }

  if (
    'name' in object &&
    'dateOfBirth' in object &&
    'ssn' in object &&
    'gender' in object &&
    'occupation' in object
  ) {
    const newEntry: NewPatientEntry = {
      name: parseStringParam(object.name),
      dateOfBirth: parseDate(object.dateOfBirth),
      ssn: parseStringParam(object.ssn),
      gender: parseGender(object.gender),
      occupation: parseStringParam(object.occupation)
    };
    return newEntry;
  }
  throw new Error('Incorrect data: some fields are missing');
};

export default parseNewPatientEntry;

const parseStringParam = (param: unknown): string => {
  if (!param || !isString(param)) {
    throw new Error('Incorrect or missing parameter');
  }
  return param;
};

const isString = (text: unknown): text is string => {
  return typeof text === 'string';
};

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const parseDate = (date: unknown): string => {
  if (!date || !isString(date) || !isDate(date)) {
    throw new Error('Incorrect or missing date: ' + date);
  }
  return date;
};

const isGender = (gender: string): gender is Gender => {
  return (Object.values(GenderValues) as string[]).includes(gender);
};

const parseGender = (gender: unknown): Gender => {
  if (!gender || !isString(gender) || !isGender(gender)) {
    throw new Error('Incorrect or missing gender: ' + gender);
  }
  return gender;
};
