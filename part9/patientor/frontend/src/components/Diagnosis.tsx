import { List, ListItem, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import type { Diagnosis } from '../types';
import diagnosesService from '../services/diagnoses';

interface Props {
  diagnosisCodes: string[];
}

const Diagnosis = ({ diagnosisCodes }: Props) => {
  const [diagnosis, setDiagnosis] = useState<Diagnosis[]>();

  useEffect(() => {
    diagnosesService.getAll().then(d => setDiagnosis(d));
  }, []);

  if (!diagnosis) return;

  return (
    <Typography component="div">
      <List sx={{ listStyleType: 'disc', pl: 4 }}>
        {diagnosisCodes.map(code => (
          <ListItem key={code} sx={{ display: 'list-item', py: 0.2 }}>
            {code}: {diagnosis.find(d => d.code === code)?.name}
          </ListItem>
        ))}
      </List>
    </Typography>
  );
};

export default Diagnosis;
