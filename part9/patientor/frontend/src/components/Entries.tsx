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
        return <HealthCheckE entry={entry} key={entry.id} />;
      case 'Hospital':
        return <HospitalE entry={entry} key={entry.id} />;
      case 'OccupationalHealthcare':
        return <OccupationalHealthecareE entry={entry} key={entry.id} />;
      default:
        assertNever(entry);
    }
  });
};

export default Entries;
