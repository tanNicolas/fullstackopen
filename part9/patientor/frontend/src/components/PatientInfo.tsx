import { useState, useEffect } from 'react';
import { Patient } from '../types';
import patientsService from '../services/patients';
import { useParams } from 'react-router-dom';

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
      <h1>
        <span>{patient.name}</span>
        <span>{patient.gender}</span>
      </h1>
      <div>ssn: {patient.ssn}</div>
      <div>occupation: {patient.occupation}</div>
      <div>date of birth: {patient.dateOfBirth}</div>
    </>
  );
};

export default PatientInfo;
