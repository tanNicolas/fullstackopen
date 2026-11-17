import { List, ListItem, Typography } from '@mui/material';

interface Props {
  diagnosisCodes: string[];
}

const Diagnosis = ({ diagnosisCodes }: Props) => {
  return (
    <Typography>
      <List sx={{ listStyleType: 'disc', pl: 4 }}>
        {diagnosisCodes.map(code => (
          <ListItem key={code} sx={{ display: 'list-item', py: 0.2 }}>
            {code}
          </ListItem>
        ))}
      </List>
    </Typography>
  );
};

export default Diagnosis;
