import React from 'react';
import Layout from '../Components/Layout';
import { Box, Typography, Grid } from '@mui/material';
import { FONT_FAMILY } from '../Constant';
import ShopifySetup from './ecommerce/ShopifySetup';
// import MagentoSetup from './ecommerce/MagentoSetup';
// import CustomSetup from './ecommerce/CustomSetup';

function EcommerceSetup() {
  return (
    <Layout>
      <Box sx={{ fontFamily: FONT_FAMILY }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Ecommerce Setup</Typography>
        <Typography variant="body2" sx={{ mb: 3, color: '#6b7280' }}>
          Connect your online store to Manage Agent.
        </Typography>

        <Box sx={{ background: '#fafafa', border: '1px solid #e5e7eb', borderRadius: 2, p: { xs: 2, md: 3 } }}>
          {/* <Typography sx={{ fontWeight: 600, mb: 2 }}>Select Ecommerce Store</Typography> */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <ShopifySetup />
            </Grid>
            {/* <Grid item xs={12} md={4}>
              <MagentoSetup />
            </Grid>
            <Grid item xs={12} md={4}>
              <CustomSetup />
            </Grid> */}
          </Grid>
        </Box>
      </Box>
    </Layout>
  );
}

export default EcommerceSetup;
