import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import {
  Email as EmailIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  ContentCopy as ContentCopyIcon,
  CheckCircle as CheckCircleIcon,
  Key as KeyIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { showSuccess, showError } from '../../Components/reuse/Toast';
import useCallOnce from '../../hooks/useCallOnce';
import { getEmailSettings, createEmailSettings, sendTestEmail } from '../../redux/actions/emailActions';

const OutlookConnection = () => {
  const dispatch = useDispatch();
  const { emailData, loading, error, validationErrors, lastMessage, sendingTestEmail } = useSelector((state) => state.email);

  const [connectionModalOpen, setConnectionModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
  const [formErrors, setFormErrors] = useState({});
  const [showClientSecret, setShowClientSecret] = useState(false);
  const [showClientId, setShowClientId] = useState(false);
  const [showTenantId, setShowTenantId] = useState(false);
  const [isRefreshingConnection, setIsRefreshingConnection] = useState(false);

  useCallOnce('emailSetup/checkOutlook', () => {
    dispatch(getEmailSettings());
  });

  useEffect(() => {
    if (lastMessage && !error && connectionModalOpen) {
      setConnectionModalOpen(false);
      setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
      setFormErrors({});
      if (!isRefreshingConnection) {
        setIsRefreshingConnection(true);
        setTimeout(() => {
          dispatch(getEmailSettings());
          setIsRefreshingConnection(false);
        }, 1000);
      }
    }
  }, [lastMessage, error, connectionModalOpen, dispatch, isRefreshingConnection]);

  useEffect(() => {
    if (validationErrors && connectionModalOpen) {
      const apiFieldErrors = mapApiValidationErrors(validationErrors);
      setFormErrors(apiFieldErrors);
    }
  }, [validationErrors, connectionModalOpen]);

  // Consider Outlook connected only if the email GET API returned a valid outlook object
  const outlookConnected = !!(emailData && emailData.outlook && (emailData.outlook.clientId || emailData.outlook.senderEmail));

  const validateForm = () => {
    const errors = {};
    if (!formData.clientId.trim()) errors.clientId = 'Client ID is required';
    if (!formData.clientSecret.trim()) errors.clientSecret = 'Client Secret is required';
    if (!formData.tenantId.trim()) errors.tenantId = 'Tenant ID is required';
    if (!formData.senderEmail.trim()) {
      errors.senderEmail = 'Sender Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.senderEmail)) {
      errors.senderEmail = 'Please enter a valid email address';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    const payload = {
      provider: 'outlook',
      outlook: {
        clientId: formData.clientId,
        clientSecret: formData.clientSecret,
        tenantId: formData.tenantId,
        senderEmail: formData.senderEmail,
      },
    };
    dispatch(createEmailSettings(payload));
  };

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: '' }));
    if (validationErrors && validationErrors.some((err) => err.path === field)) {
      setFormErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSuccess('Copied to clipboard!');
  };

  const toggleVisibility = (field) => {
    if (field === 'clientSecret') setShowClientSecret(!showClientSecret);
    if (field === 'clientId') setShowClientId(!showClientId);
    if (field === 'tenantId') setShowTenantId(!showTenantId);
  };

  const handleOutlookSetup = () => {
    setConnectionModalOpen(true);
    setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
    setFormErrors({});
  };

  const handleCloseModal = () => {
    setConnectionModalOpen(false);
    setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
    setFormErrors({});
  };

  const handleTestEmail = async () => {
    try {
      const payload = {
        toEmails: ['muhammadarham886@gmail.com'],
        subject: 'Test Email from Outlook Integration',
        body: '<h1>Hello from Outlook!</h1><p>This is a test email sent via the new integration.</p>',
        isHtml: true,
      };
      await dispatch(sendTestEmail(payload));
    } catch (err) {
      showError(`Error sending test email: ${err.message}`);
    }
  };

  const mapApiValidationErrors = (apiErrors) => {
    if (!apiErrors || !Array.isArray(apiErrors)) return {};
    const fieldErrors = {};
    apiErrors.forEach((error) => {
      if (error.path && error.msg) fieldErrors[error.path] = error.msg;
    });
    return fieldErrors;
  };

//   if (loading && !outlookConnected) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

  return (
    <>
        <Card
          elevation={2}
          sx={{
            borderRadius: 2,
            bgcolor: '#ffffff',
            border: '1px solid #e5e7eb',
            height: '100%',
            cursor: (loading && !outlookConnected) ? 'progress' : (outlookConnected ? 'default' : 'pointer'),
            '&:hover': (!outlookConnected && !loading) ? { boxShadow: 4, borderColor: '#6b7280' } : {},
            transition: 'all 0.2s ease-in-out',
          }}
          onClick={!outlookConnected ? handleOutlookSetup : undefined}
        >
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: outlookConnected ? '#f0fdf4' : '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
                border: outlookConnected ? '2px solid #bbf7d0' : 'none',
              }}
            >
              {(loading && !outlookConnected) ? (
                <CircularProgress size={28} />
              ) : (
                <EmailIcon sx={{ fontSize: 32, color: outlookConnected ? '#16a34a' : '#6b7280' }} />
              )}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: outlookConnected ? '#16a34a' : '#111827' }}>
              Outlook Setup
            </Typography>
            {outlookConnected ? (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 2,
                  bgcolor: '#f0fdf4',
                  borderRadius: 2,
                  border: '2px solid #bbf7d0',
                  boxShadow: '0 4px 12px rgba(34, 197, 94, 0.15)',
                }}
              >
                <CheckCircleIcon sx={{ color: '#16a34a', mr: 1, fontSize: 24 }} />
                <Typography variant="body2" sx={{ color: '#15803d', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Connected
                </Typography>
              </Box>
            ) : (
              <Typography variant="body2" sx={{ color: '#6b7280' }}>
                {loading ? 'Checking Outlook...' : 'Click to configure Outlook email settings'}
              </Typography>
            )}

            {outlookConnected && (
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleTestEmail}
                  disabled={sendingTestEmail}
                  startIcon={sendingTestEmail ? <CircularProgress size={16} /> : <EmailIcon />}
                  sx={{ borderColor: '#16a34a', color: '#16a34a' }}
                >
                  {sendingTestEmail ? 'Sending...' : 'Test Email'}
                </Button>
                <Button variant="text" size="small" onClick={() => setDetailsModalOpen(true)} sx={{ color: '#6b7280', mt: 1 }}>
                  View Connection Details
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
  
      <Dialog open={connectionModalOpen} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #e5e7eb', pb: 2, mb: 0 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmailIcon sx={{ fontSize: 20, color: '#ffffff' }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Configure Outlook Email Settings
          </Typography>
        </DialogTitle>

        <DialogContent sx={{ pt: 3, pb: 2 }}>
          <Grid container pt={4} spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="App Client ID"
                type={showClientId ? 'text' : 'password'}
                value={formData.clientId}
                onChange={handleChange('clientId')}
                placeholder="Enter your App Client ID"
                error={!!formErrors.clientId}
                helperText={formErrors.clientId}
                InputProps={{
                  startAdornment: <KeyIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('clientId')} edge="end" size="small">
                        {showClientId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      {formData.clientId && (
                        <IconButton onClick={() => handleCopyToClipboard(formData.clientId)} edge="end" size="small" sx={{ ml: 0.5 }}>
                          <ContentCopyIcon />
                        </IconButton>
                      )}
                    </Box>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="App Client Secret"
                type={showClientSecret ? 'text' : 'password'}
                value={formData.clientSecret}
                onChange={handleChange('clientSecret')}
                placeholder="Enter your App Client Secret"
                error={!!formErrors.clientSecret}
                helperText={formErrors.clientSecret}
                InputProps={{
                  startAdornment: <SecurityIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('clientSecret')} edge="end" size="small">
                        {showClientSecret ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      {formData.clientSecret && (
                        <IconButton onClick={() => handleCopyToClipboard(formData.clientSecret)} edge="end" size="small" sx={{ ml: 0.5 }}>
                          <ContentCopyIcon />
                        </IconButton>
                      )}
                    </Box>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Tenant ID"
                type={showTenantId ? 'text' : 'password'}
                value={formData.tenantId}
                onChange={handleChange('tenantId')}
                placeholder="Enter your Tenant ID"
                error={!!formErrors.tenantId}
                helperText={formErrors.tenantId}
                InputProps={{
                  startAdornment: <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('tenantId')} edge="end" size="small">
                        {showTenantId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      {formData.tenantId && (
                        <IconButton onClick={() => handleCopyToClipboard(formData.tenantId)} edge="end" size="small" sx={{ ml: 0.5 }}>
                          <ContentCopyIcon />
                        </IconButton>
                      )}
                    </Box>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Sender Email"
                type="email"
                value={formData.senderEmail}
                onChange={handleChange('senderEmail')}
                placeholder="email@yourdomain.com"
                error={!!formErrors.senderEmail}
                helperText={formErrors.senderEmail}
                InputProps={{
                  startAdornment: <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: formData.senderEmail && (
                    <IconButton onClick={() => handleCopyToClipboard(formData.senderEmail)} edge="end" size="small">
                      <ContentCopyIcon />
                    </IconButton>
                  ),
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '1px solid #e5e7eb', mt: 0 }}>
          <Button onClick={handleCloseModal} color="inherit" sx={{ mr: 1 }}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            Configure Outlook
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={detailsModalOpen} onClose={() => setDetailsModalOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2, borderBottom: '1px solid #e5e7eb', pb: 2, mb: 0 }}>
          <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircleIcon sx={{ fontSize: 20, color: '#ffffff' }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Outlook Connection Details
          </Typography>
        </DialogTitle>

        <DialogContent sx={{ pt: 3, pb: 2 }}>
          <Grid container pt={4} spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="App Client ID"
                type={showClientId ? 'text' : 'password'}
                value={emailData?.outlook?.clientId || ''}
                InputProps={{
                  startAdornment: <KeyIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('clientId')} edge="end" size="small">
                        {showClientId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      <IconButton onClick={() => handleCopyToClipboard(emailData?.outlook?.clientId || '')} edge="end" size="small" sx={{ ml: 0.5 }}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Box>
                  ),
                }}
                sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="App Client Secret"
                type={showClientSecret ? 'text' : 'password'}
                value={emailData?.outlook?.clientSecret || ''}
                InputProps={{
                  startAdornment: <SecurityIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('clientSecret')} edge="end" size="small">
                        {showClientSecret ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      <IconButton onClick={() => handleCopyToClipboard(emailData?.outlook?.clientSecret || '')} edge="end" size="small" sx={{ ml: 0.5 }}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Box>
                  ),
                }}
                sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Tenant ID"
                type={showTenantId ? 'text' : 'password'}
                value={emailData?.outlook?.tenantId || ''}
                InputProps={{
                  startAdornment: <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => toggleVisibility('tenantId')} edge="end" size="small">
                        {showTenantId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                      <IconButton onClick={() => handleCopyToClipboard(emailData?.outlook?.tenantId || '')} edge="end" size="small" sx={{ ml: 0.5 }}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Box>
                  ),
                }}
                sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Sender Email"
                type="email"
                value={emailData?.outlook?.senderEmail || ''}
                InputProps={{
                  startAdornment: <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  endAdornment: (
                    <IconButton onClick={() => handleCopyToClipboard(emailData?.outlook?.senderEmail || '')} edge="end" size="small">
                      <ContentCopyIcon />
                    </IconButton>
                  ),
                }}
                sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '1px solid #e5e7eb', mt: 0 }}>
          <Button onClick={() => setDetailsModalOpen(false)} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default OutlookConnection;


