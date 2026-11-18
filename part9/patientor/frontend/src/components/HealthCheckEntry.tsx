import { Box, Typography } from '@mui/material';
import { type HealthCheckEntry } from '../types';
import Diagnosis from './Diagnosis';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

interface Props {
  entry: HealthCheckEntry;
}

const HealthCheckE = ({ entry }: Props) => {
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
      <Typography>healthcheck rating: {entry.healthCheckRating}</Typography>
    </Box>
  );
};

export default HealthCheckE;
