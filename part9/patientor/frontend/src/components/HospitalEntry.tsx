import { Box, Typography } from '@mui/material';
import { type HospitalEntry } from '../types';
import Diagnosis from './Diagnosis';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

interface Props {
  entry: HospitalEntry;
}

const HospitalE = ({ entry }: Props) => {
  return (
    <Box
      sx={{
        border: 'solid',
        borderWidth: 1,
        padding: 1,
        borderRadius: 2,
        my: 1
      }}
    >
      <LocalHospitalIcon />
      <Typography>
        {entry.date}: <i>{entry.description}</i>
      </Typography>
      <Typography>diagnosed by {entry.specialist}</Typography>
      {entry.diagnosisCodes?.length && (
        <Diagnosis diagnosisCodes={entry.diagnosisCodes} />
      )}
      <Typography>
        discharge: {entry.discharge.criteria} {entry.discharge.date}
      </Typography>
    </Box>
  );
};

export default HospitalE;
