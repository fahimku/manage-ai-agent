import React, { useEffect } from 'react';
import { Box, Card, CardContent, Grid, Typography, CircularProgress } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useDispatch, useSelector } from 'react-redux';
import useCallOnce from '../../hooks/useCallOnce';
import { connectGmail, gmailCallback } from '../../redux/actions/emailActions';
import { showSuccess } from '../../Components/reuse/Toast';
import { validateToken } from '../../redux/actions/validateAction';

const GmailConnection = () => {
  const dispatch = useDispatch();
  const { gmailConnecting, gmailAuthUrl, gmailConnected, loading } = useSelector((state) => state.email);
  const authUser = useSelector((state) => state.auth?.user);
  const isGoogleLinked = !!(authUser && authUser.google && (authUser.google.accessToken || authUser.google.refreshToken));

  // Call connect endpoint once on mount to get OAuth URL
  useCallOnce('emailSetup/gmailConnect', () => {
    dispatch(connectGmail()).catch(() => {});
  });

  // Detect return from Google with state and code; call callback API
  useCallOnce('emailSetup/gmailCallback', () => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');
    if (code && state) {
      dispatch(gmailCallback({ state, code }))
        .then((res) => {
          if (res?.success && res?.message) {
            showSuccess(res.message);
            // Refresh auth user to include google field
            dispatch(validateToken());
            // Remove query params from URL (keep path and hash)
            const newUrl = window.location.pathname + (window.location.hash || '');
            window.history.replaceState({}, document.title, newUrl);
          }
        })
        .catch(() => {});
    }
  }, [dispatch]);

  const handleOpenGmail = () => {
    if (gmailConnected || isGoogleLinked) return; // already connected
    if (gmailAuthUrl) {
      window.open(gmailAuthUrl, '_self', 'noopener,noreferrer');
    }
  };

  return (
    <Grid size={{ xs: 12, lg: 4, md: 6 }}>
      <Card 
        elevation={2} 
        sx={{ 
          borderRadius: 2,
          bgcolor: '#ffffff',
          border: '1px solid #e5e7eb',
          height: '100%',
          cursor: (gmailConnecting || loading || gmailConnected) ? (gmailConnected ? 'default' : 'progress') : 'pointer',
          '&:hover': !(gmailConnecting || loading || gmailConnected) ? {
            boxShadow: 4,
            borderColor: '#6b7280'
          } : {},
          transition: 'all 0.2s ease-in-out'
        }}
        onClick={(gmailConnecting || loading || gmailConnected) ? undefined : handleOpenGmail}
      >
      <CardContent sx={{ p: 4, textAlign: 'center' }}>
        <Box sx={{ 
          width: 64, 
          height: 64, 
          borderRadius: '50%', 
          bgcolor: '#f3f4f6',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          mx: 'auto',
          mb: 3
        }}>
          {(gmailConnecting || loading) ? (
            <CircularProgress size={28} />
          ) : (
            <GoogleIcon sx={{ fontSize: 36, color: '#ea4335' }} />
          )}
        </Box>
        
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: (gmailConnected || isGoogleLinked) ? '#16a34a' : '#111827' }}>
          Gmail Setup
        </Typography>

         {(gmailConnected || isGoogleLinked) ? (
           <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2, bgcolor: '#f0fdf4', borderRadius: 2, border: '2px solid #bbf7d0' }}>
             <Typography variant="body2" sx={{ color: '#15803d', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
               Connected
             </Typography>
           </Box>
         ) : (
           <Typography variant="body2" sx={{ color: '#6b7280' }}>
             {(gmailConnecting || loading) ? 'Preparing Google OAuth...' : 'Click to configure Gmail'}
           </Typography>
         )}
      </CardContent>
    </Card>
  </Grid>
  );
};

export default GmailConnection;


