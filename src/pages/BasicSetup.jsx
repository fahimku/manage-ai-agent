import React from 'react';
import Layout from '../Components/Layout';
import { useSelector } from 'react-redux';
import { Box, Card, CardContent, Typography, Stack, Chip, IconButton, Tooltip } from '@mui/material';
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

  return (
    <Layout>
      <Box sx={{ maxWidth: 720, mt: 3, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Basic Setup
        </Typography>

        <Card elevation={3} sx={{ borderRadius: 2 }}>
          <CardContent>
            {/* <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Account
            </Typography> */}
            <Stack spacing={1.5}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Brand Name</Typography>
                <Chip label={user?.company || '—'} color="primary" variant="soft" sx={{ fontWeight: 600 }} />
              </Stack>

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">Email</Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Chip label={user?.email || '—'} variant="outlined" sx={{ fontWeight: 600 }} />
                  <Tooltip title={copied ? 'Copied' : 'Copy'}>
                    <IconButton size="small" onClick={handleCopy} aria-label="copy-email">
                      {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}

export default BasicSetup;
