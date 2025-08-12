import React from 'react';
import Layout from '../Components/Layout';
import { 
  Typography, 
  Box,
  Card,
  CardContent
} from '@mui/material';
import { FONT_FAMILY } from '../Constant';

function Customization() {
  return (
    <Layout>
      <Box sx={{ maxWidth: 720, mt: 3, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Customization
        </Typography>

        <Card elevation={3} sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#6b7280', 
                fontSize: '16px',
                fontFamily: FONT_FAMILY
              }}
            >
              Customization features coming soon...
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}

export default Customization;
