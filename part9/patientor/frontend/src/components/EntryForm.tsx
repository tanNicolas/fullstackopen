import { Box, Typography, Button, TextField, MenuItem } from '@mui/material';

import React, { useState } from 'react';
import type { NotificationType, Patient } from '../types';
import Notification from './Notification';
import patientsService from '../services/patients';
import { AxiosError } from 'axios';
import type { $ZodIssue } from 'zod/v4/core';
import { simpleFormParser } from '../helpers';

interface Props {
  patient: Patient;
  setPatient: React.Dispatch<React.SetStateAction<Patient | undefined>>;
}

const EntryForm = ({ patient, setPatient }: Props) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <Box>
      {!showForm ? (
        <Button
          onClick={() => setShowForm(true)}
          variant="contained"
          sx={{ marginY: 2 }}
        >
          Add New Entry
        </Button>
      ) : (
        <Form
          patient={patient}
          setPatient={setPatient}
          onCancel={() => setShowForm(false)}
        />
      )}
    </Box>
  );
};

interface FormProps {
  onCancel: () => void;
  patient: Patient;
  setPatient: React.Dispatch<React.SetStateAction<Patient | undefined>>;
}

const ENTRY_TYPES = [
  'HealthCheck',
  'Hospital',
  'OccupationalHealthcare'
] as const;
type EntryTypes = (typeof ENTRY_TYPES)[number];

const Form = ({ patient, setPatient, onCancel }: FormProps) => {
  const [formType, setFormType] = useState<EntryTypes>('HealthCheck');
  const [notification, setNotification] = useState<NotificationType>({
    type: null,
    message: null
  });

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const formData = new FormData(event.currentTarget);
      const raw = Object.fromEntries(formData);
      const parsed = simpleFormParser(raw);
      const response = await patientsService.addEntry(patient.id, parsed);
      setPatient(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          entries: prev.entries.concat(response)
        };
      });
      setNotification({ type: null, message: null });
      event.target.reset();
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const issues: $ZodIssue[] = error.response?.data?.error ?? [];
        setNotification({
          type: 'error',
          message: issues
            .map(err => `${err.path.join('.')}: ${err.message}`)
            .join('\n')
        });
      }
    }
  };

  return (
    <Box
      sx={{
        marginY: 2,
        border: 'dashed',
        borderWidth: 1,
        padding: 1,
        borderRadius: 2,
        my: 1
      }}
    >
      <Typography
        variant="h6"
        sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}
      >
        New Entry
      </Typography>
      <Notification notification={notification} />
      <form onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <TextField
            select
            label="Type"
            name="type"
            value={formType}
            onChange={event => setFormType(event.target.value as EntryTypes)}
            sx={{ minWidth: 120 }}
            size="small"
          >
            {ENTRY_TYPES.map(entry => (
              <MenuItem key={entry} value={entry}>
                {entry}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            name="date"
            label="Date"
            variant="outlined"
            size="small"
            required
            type="date"
          />
          <TextField
            name="description"
            label="Description"
            variant="outlined"
            size="small"
            required
          />
          <TextField
            name="specialist"
            label="Specialist"
            variant="outlined"
            size="small"
            required
          />
          <TextField
            name="diagnosisCodes"
            label="Diagnosis Codes (comma-separated)"
            variant="outlined"
            size="small"
          />

          {formType === 'HealthCheck' && (
            <TextField
              select
              name="healthCheckRating"
              label="Healthcheck Rating"
              variant="outlined"
              size="small"
              required
              inputMode="numeric"
              value={0}
            >
              <MenuItem value={0}>0 — Healthy</MenuItem>
              <MenuItem value={1}>1 — Low Risk</MenuItem>
              <MenuItem value={2}>2 — High Risk</MenuItem>
              <MenuItem value={3}>3 — Critical Risk</MenuItem>
            </TextField>
          )}

          {formType === 'Hospital' && (
            <TextField
              name="dischargeDate"
              label="Discharge Date"
              variant="outlined"
              size="small"
              required
            />
          )}
          {formType === 'Hospital' && (
            <TextField
              name="dischargeCriteria"
              label="Discharge Criteria"
              variant="outlined"
              size="small"
              required
            />
          )}

          {formType === 'OccupationalHealthcare' && (
            <TextField
              name="employerName"
              label="Employer Name"
              variant="outlined"
              size="small"
              required
            />
          )}
          {formType === 'OccupationalHealthcare' && (
            <TextField
              name="startDate"
              label="Start Date"
              variant="outlined"
              size="small"
            />
          )}
          {formType === 'OccupationalHealthcare' && (
            <TextField
              name="endDate"
              label="End Date"
              variant="outlined"
              size="small"
            />
          )}
          {formType === 'OccupationalHealthcare' && (
            <TextField
              name="sickLeaveStartDate"
              label="Sick Leave Start Date"
              variant="outlined"
              size="small"
              required
            />
          )}
          {formType === 'OccupationalHealthcare' && (
            <TextField
              name="sickLeaveEndDate"
              label="Sick Leave End Date"
              variant="outlined"
              size="small"
              required
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          <Button type="submit" variant="contained">
            Add
          </Button>
          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EntryForm;
