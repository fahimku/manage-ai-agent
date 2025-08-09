import React from 'react';
import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import ConstructionIcon from '@mui/icons-material/Construction';

function CustomSetup() {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2, height: '100%', opacity: 0.6 }}>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <ConstructionIcon />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Custom</Typography>
          <Chip label="Coming soon" size="small" sx={{ ml: 1 }} />
        </Stack>
        <Typography variant="body2" sx={{ color: '#6b7280' }}>
          Use our APIs to connect a custom store.
        </Typography>
      </CardContent>
    </Card>
  );
}

export default CustomSetup;
