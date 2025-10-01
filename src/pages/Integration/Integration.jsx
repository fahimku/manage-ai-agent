import React from 'react';
import Layout from '../../Components/Layout';
import { Box, Grid, Typography } from '@mui/material';
import RedoIntegration from './components/RedoIntegration';
import UPSIntegration from './components/UPSIntegration';
import ShopifyIntegration from './components/ShopifyIntegration';
import OutlookIntegration from './components/OutlookIntegration';
import GmailIntegration from './components/GmailIntegration';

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

        {/* Integration Components*/}
        <Box>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 4, md: 6, sm: 12 }}>
              <ShopifyIntegration />
            </Grid>
            <Grid size={{ xs: 12, lg: 4, md: 6, sm: 12 }}>
              <RedoIntegration />
            </Grid>
            <Grid size={{ xs: 12, lg: 4, md: 6, sm: 12 }}>
              <UPSIntegration />
            </Grid>
            <Grid size={{ xs: 12, lg: 4, md: 6, sm: 12 }}>
              <OutlookIntegration />
            </Grid>
            <Grid size={{ xs: 12, lg: 4, md: 6, sm: 12 }}>
              <GmailIntegration />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Layout>
  );
}

export default Integration;
