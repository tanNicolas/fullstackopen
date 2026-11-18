import { Entry } from '../types';

import HealthCheckE from './HealthCheckEntry';
import HospitalE from './HospitalEntry';
import OccupationalHealthecareE from './OccupationalHealthecareEntry';

interface Props {
  entries: Entry[];
}

const Entries = ({ entries }: Props) => {
  return entries.map(entry => {
    switch (entry.type) {
      case 'HealthCheck':
        return <HealthCheckE entry={entry} />;
      case 'Hospital':
        return <HospitalE entry={entry} />;
      case 'OccupationalHealthcare':
        return <OccupationalHealthecareE entry={entry} />;
    }
  });
};

export default Entries;
