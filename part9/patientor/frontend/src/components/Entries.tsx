import { Box, Typography } from '@mui/material';
import { Entry } from '../types';
import Diagnosis from './Diagnosis';

interface Props {
  entries: Entry[];
}

const Entries = ({ entries }: Props) => {
  return entries.map(entry => (
    <Box sx={{ border: 'solid', borderWidth: 1, padding: 1, borderRadius: 2 }}>
      <Typography>
        {entry.date}: <i>{entry.description}</i>
      </Typography>
      {entry.diagnosisCodes?.length && (
        <Diagnosis diagnosisCodes={entry.diagnosisCodes} />
      )}
    </Box>
  ));
};

export default Entries;
