import FemaleIcon from '@mui/icons-material/Female';
import MaleIcon from '@mui/icons-material/Male';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import patientsService from '../services/patients';
import { Patient } from '../types';

import { Box, Typography } from '@mui/material';

const PatientInfo = () => {
  const [patient, setPatient] = useState<Patient>();
  const { id } = useParams();

  useEffect(() => {
    const fetchPatient = async (id: string) => {
      const response = await patientsService.getOne(id);
      setPatient(response);
    };
    if (!id) return;
    fetchPatient(id);
  }, []);

  if (!patient) return null;

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        <span>{patient.name}</span>
        {patient.gender === 'male' && <MaleIcon />}
        {patient.gender === 'female' && <FemaleIcon />}
      </Typography>
      <Typography>
        <Box>ssn: {patient.ssn}</Box>
        <Box>occupation: {patient.occupation}</Box>
        <Box>date of birth: {patient.dateOfBirth}</Box>
      </Typography>
    </>
  );
};

export default PatientInfo;
