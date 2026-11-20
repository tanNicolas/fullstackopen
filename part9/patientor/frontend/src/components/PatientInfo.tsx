import FemaleIcon from '@mui/icons-material/Female';
import MaleIcon from '@mui/icons-material/Male';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import patientsService from '../services/patients';
import { Patient } from '../types';

import NotInterestedIcon from '@mui/icons-material/NotInterested';
import TransgenderIcon from '@mui/icons-material/Transgender';
import { Box, Divider, Typography } from '@mui/material';
import Entries from './Entries';
import EntryForm from './EntryForm';

const PatientInfo = () => {
  const [patient, setPatient] = useState<Patient>();
  const { id } = useParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatient = async (id: string) => {
      try {
        const response = await patientsService.getOne(id);
        setPatient(response);
      } catch (e: unknown) {
        setError('Patient not found');
      }
    };
    if (!id) return;
    fetchPatient(id);
  }, [id]);

  if (error)
    return (
      <Typography variant="h5" color="error">
        {error}
      </Typography>
    );
  if (!patient) return null;

  return (
    <>
      <Typography
        variant="h5"
        sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}
      >
        {patient.name}
        {patient.gender === 'male' && <MaleIcon />}
        {patient.gender === 'female' && <FemaleIcon />}
        {patient.gender === 'other' && <TransgenderIcon />}
      </Typography>
      <Box sx={{ my: 2 }}>
        <Typography>ssn: {patient.ssn}</Typography>
        <Typography>occupation: {patient.occupation}</Typography>
        <Typography>date of birth: {patient.dateOfBirth}</Typography>
      </Box>
      <Divider />
      <Box sx={{ my: 2 }}>
        <Typography sx={{ fontWeight: 'bold', my: 1 }}>entries</Typography>
        {!patient.entries.length && (
          <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <NotInterestedIcon fontSize="small" /> no entries
          </Typography>
        )}
        {patient.entries.length > 0 && <Entries entries={patient.entries} />}
        <EntryForm patientId={patient.id} patient={patient} setPatient={setPatient}/>
      </Box>
    </>
  );
};

export default PatientInfo;
