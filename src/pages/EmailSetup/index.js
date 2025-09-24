import React from 'react';
import Layout from '../../Components/Layout';
import { Box, Grid, Typography } from '@mui/material';
import OutlookConnection from './OutlookConnection';
import GmailConnection from './GmailConnection';

function EmailSetup() {
  return (
    <Layout>
      <Box sx={{ maxWidth: 1200, mt: 3, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Email Setup</Typography>
        <Typography variant="body2" sx={{ mb: 3, color: '#6b7280' }}>
          You will need admin access to your email provider and domain settings to complete the email and domain setup.
        </Typography>

        <Grid container spacing={3}>
          <OutlookConnection />
          {/* <GmailConnection /> */}
        </Grid>
      </Box>
    </Layout>
  );
}

export default EmailSetup;
