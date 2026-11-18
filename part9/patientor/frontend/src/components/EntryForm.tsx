import { Box, Typography, Button, TextField } from '@mui/material';

import React, { useState } from 'react';

const EntryForm = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <Box>
      {!showForm ? (
        <Button
          onClick={() => setShowForm(true)}
          variant="contained"
          sx={{ marginY: 2 }}
        >
          Add entry
        </Button>
      ) : (
        <Form onCancel={() => setShowForm(false)} />
      )}
    </Box>
  );
};

interface Props {
  onCancel: () => void;
}

const Form = ({ onCancel }: Props) => {
  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log(data);
    event.target.reset();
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
      <form onSubmit={onSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <TextField
            name="date"
            label="Date"
            variant="outlined"
            size="small"
            required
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
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          <Button variant="contained">Submit</Button>
          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EntryForm;
