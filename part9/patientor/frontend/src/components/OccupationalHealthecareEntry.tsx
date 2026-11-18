import { Box, Typography } from '@mui/material';
import { type OccupationalHealthcareEntry } from '../types';
import Diagnosis from './Diagnosis';
import HealingIcon from '@mui/icons-material/Healing';

interface Props {
  entry: OccupationalHealthcareEntry;
}

const OccupationalHealthecareE = ({ entry }: Props) => {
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
      <HealingIcon />
      <Typography>
        {entry.date}: <i>{entry.description}</i>
      </Typography>
      <Typography>diagnosed by {entry.specialist}</Typography>
      {entry.diagnosisCodes?.length && (
        <Diagnosis diagnosisCodes={entry.diagnosisCodes} />
      )}
      <Typography>employer: {entry.employerName}</Typography>
      {entry.startDate && (
        <Typography>start date: {entry.startDate}</Typography>
      )}
      {entry.endDate && <Typography>end date: {entry.endDate}</Typography>}
      {entry.sickLeave && (
        <Typography>
          Sick Leave from {entry.sickLeave.startDate} to{' '}
          {entry.sickLeave.endDate}{' '}
        </Typography>
      )}
    </Box>
  );
};

export default OccupationalHealthecareE;
