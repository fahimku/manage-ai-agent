import React from 'react';
import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';

function MagentoSetup() {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2, height: '100%', opacity: 0.6 }}>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <StorefrontIcon />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Magento</Typography>
          <Chip label="Coming soon" size="small" sx={{ ml: 1 }} />
        </Stack>
        <Typography variant="body2" sx={{ color: '#6b7280' }}>
          Magento integration is on the way.
        </Typography>
      </CardContent>
    </Card>
  );
}

export default MagentoSetup;
