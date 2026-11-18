import { Entry } from '../types';

import HealthCheckE from './HealthCheckEntry';
import HospitalE from './HospitalEntry';
import OccupationalHealthecareE from './OccupationalHealthecareEntry';

interface Props {
  entries: Entry[];
}

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};

const Entries = ({ entries }: Props) => {
  return entries.map(entry => {
    switch (entry.type) {
      case 'HealthCheck':
        return <HealthCheckE entry={entry} />;
      case 'Hospital':
        return <HospitalE entry={entry} />;
      case 'OccupationalHealthcare':
        return <OccupationalHealthecareE entry={entry} />;
      default:
        assertNever(entry);
    }
  });
};

export default Entries;
