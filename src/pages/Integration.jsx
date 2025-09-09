import React from 'react';
import Layout from '../Components/Layout';
import { Box, Typography } from '@mui/material';
import RedoIntegration from './Integration/components/RedoIntegration';

function Integration() {
  return (
    <Layout>
      <Box sx={{ maxWidth: 1200, mt: 3, px: 2 }}>
        {/* Header */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
          Integration
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: '#6b7280' }}>
          Connect your favorite tools and services to enhance your AI agent's capabilities.
        </Typography>

        {/* Integration Components */}
        <RedoIntegration />
      </Box>
    </Layout>
  );
}

export default Integration;
