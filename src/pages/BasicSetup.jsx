import React from 'react';
import Layout from '../Components/Layout';
import { useSelector } from 'react-redux';
import { Box, Card, CardContent, Typography, Stack, Chip, IconButton, Tooltip, Button } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import { useState } from 'react';

function BasicSetup() {
  const user = useSelector((state) => state?.auth?.user);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!user?.email) return;
    try {
      await navigator.clipboard.writeText(user.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (_) {}
  };

  const handlePrivacyPolicyClick = () => {
    window.open('/privacy-policy', '_blank');
  };

  const handleTermsAndConditionsClick = () => {
    window.open('/terms-and-conditions', '_blank');
  };

  return (
    <Layout>
      <Box sx={{ maxWidth: 720, mt: 3, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Basic Setup
        </Typography>

        {/* Account Card */}
        <Card elevation={3} sx={{ borderRadius: 2, mb: 3 }}>
          <CardContent>
            {/* <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Account
            </Typography> */}
            <Stack spacing={1.5}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Brand Name</Typography>
                <Chip label={user?.company || '—'}  variant="outlined" sx={{ fontWeight: 600 }} />
              </Stack>

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Email</Typography>
                {/* <Stack direction="row" alignItems="center" spacing={1}> */}
                  <Chip label={user?.email || '—'} variant="outlined" sx={{ fontWeight: 600 }} />
                  {/* <Tooltip title={copied ? 'Copied' : 'Copy'}>
                    <IconButton size="small" onClick={handleCopy} aria-label="copy-email">
                      {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                    </IconButton>
                  </Tooltip> */}
                {/* </Stack> */}
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        {/* Privacy Policy Box */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            p: 3,
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb',
            mb: 3
          }}
        >
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#374151', 
              fontWeight: 500 
            }}
          >
            Privacy Policy
          </Typography>
          
          <Button
            variant="contained"
            onClick={handlePrivacyPolicyClick}
            sx={{
              bgcolor: '#000',
              color: 'white',
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': {
                bgcolor: '#333'
              }
            }}
          >
            View
          </Button>
        </Box>

        {/* Terms and Conditions Box */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            p: 3,
            bgcolor: 'white',
            borderRadius: 2,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}
        >
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#374151', 
              fontWeight: 500 
            }}
          >
            Terms & Conditions
          </Typography>
          
          <Button
            variant="contained"
            onClick={handleTermsAndConditionsClick}
            sx={{
              bgcolor: '#000',
              color: 'white',
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': {
                bgcolor: '#333'
              }
            }}
          >
            View
          </Button>
        </Box>
      </Box>
    </Layout>
  );
}

export default BasicSetup;
