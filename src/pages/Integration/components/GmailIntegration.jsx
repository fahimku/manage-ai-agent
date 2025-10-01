import React, { useEffect } from 'react';
import { Box, Card, CardContent, Typography, CircularProgress, Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { useDispatch, useSelector } from 'react-redux';
import useCallOnce from '../../../hooks/useCallOnce';
import { connectGmail, gmailCallback } from '../../../redux/actions/emailActions';
import { showSuccess, showError } from '../../../Components/reuse/Toast';
import { validateToken } from '../../../redux/actions/validateAction';
import gmailIcon from '../../../images/gmailIcon.png';

const GmailIntegration = () => {
  const dispatch = useDispatch();
  const { gmailConnecting, gmailAuthUrl, gmailConnected, loading, emailData } = useSelector((state) => state.email);
  
  // Check if Outlook is connected
  const outlookConnected = !!(emailData && emailData.outlook && (emailData.outlook.clientId || emailData.outlook.senderEmail));

  useCallOnce('integration/gmail/connect', () => {
    dispatch(connectGmail()).catch(() => {});
  });

  useCallOnce('integration/gmail/callback', () => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');
    if (code && state) {
      dispatch(gmailCallback({ state, code }))
        .then((res) => {
          if (res?.success && res?.message) {
            showSuccess(res.message);
            dispatch(validateToken());
            const newUrl = window.location.pathname + (window.location.hash || '');
            window.history.replaceState({}, document.title, newUrl);
          }
        })
        .catch(() => {});
    }
  }, [dispatch]);

  const handleOpenGmail = () => {
    if (gmailConnected) return;
    
    // Check if Outlook is already connected
    if (outlookConnected) {
      showError('Remove Outlook to connect Gmail integration');
      return;
    }
    
    if (gmailAuthUrl) {
      window.open(gmailAuthUrl, '_self', 'noopener,noreferrer');
    }
  };

  return (
    <Box>
      <Card
        elevation={2}
        sx={{
          borderRadius: 2,
          bgcolor: '#ffffff',
          border: '1px solid #e5e7eb',
          height: '100%',
          minHeight: 350,
          cursor: gmailConnected ? 'default' : 'pointer',
          '&:hover': !gmailConnected ? { boxShadow: 4, borderColor: '#6b7280' } : {},
          transition: 'all 0.2s ease-in-out',
        }}
        onClick={!gmailConnected ? handleOpenGmail : undefined}
      >
        <CardContent sx={{ p: 4, textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Box>
            <Box sx={{ width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, border: gmailConnected ? '2px solid #bbf7d0' : 'none' }}>
              {/* {(gmailConnecting || loading) ? (
                <CircularProgress size={28} />
              ) : (
                <img src={gmailIcon} alt="Gmail" style={{ width: 64, height: 64 }} />
              )} */}
              <img src={gmailIcon} alt="Gmail" style={{ width: 64}} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: gmailConnected ? '#16a34a' : '#111827' }}>
              Gmail
            </Typography>
          </Box>

          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {gmailConnected ? (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2, bgcolor: '#f0fdf4', borderRadius: 2, border: '2px solid #bbf7d0' }}>
                  <Typography variant="body2" sx={{ color: '#15803d', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Connected
                  </Typography>
                </Box>
                {/* <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                  <Button variant="text" size="small" sx={{ color: '#6b7280', '&:hover': { backgroundColor: '#f3f4f6' } }}>
                    View Connection Details
                  </Button>
                </Box>
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'center' }}>
                  <Button variant="text" size="small" sx={{ color: '#ffffff', backgroundColor: '#d32f2f', '&:hover': { backgroundColor: '#d32f2f' } }}>
                    Disconnect
                  </Button>
                </Box> */}
              </>
            ) : (
              <>
                <Typography variant="body2" sx={{ mb: 2, color: '#6b7280' }}>
                  Connect your Gmail account to send automated emails and notifications.
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  {(gmailConnecting || loading) ? 'Preparing Google OAuth...' : 'Click to configure Gmail integration settings'}
                </Typography>
              </>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default GmailIntegration;

