import React, { useState, useEffect } from 'react';
import Layout from '../Components/Layout';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  IconButton,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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
import { showSuccess, showError } from '../Components/reuse/Toast';
import LinearLoading from '../Components/reuse/LinearLoading';
import useCallOnce from '../hooks/useCallOnce';
import { getEmailSettings, createEmailSettings, sendTestEmail } from '../redux/actions/emailActions';

function EmailSetup() {
  const dispatch = useDispatch();
  const { emailData, loading, saving, error, validationErrors, lastMessage, sendingTestEmail } = useSelector((state) => state.email);
  
  // Local state
  const [connectionModalOpen, setConnectionModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    clientId: '',
    clientSecret: '',
    tenantId: '',
    senderEmail: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [showClientSecret, setShowClientSecret] = useState(false);
  const [showClientId, setShowClientId] = useState(false);
  const [showTenantId, setShowTenantId] = useState(false);
  const [isRefreshingConnection, setIsRefreshingConnection] = useState(false);

  // Check Outlook connection on component mount
  useCallOnce('emailSetup/checkOutlook', () => {
    dispatch(getEmailSettings());
  });

  // Handle success messages from Redux actions
  useEffect(() => {
    if (lastMessage && !error) {
      // Close modal and reset form after successful creation
      if (connectionModalOpen) {
        setConnectionModalOpen(false);
        setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
        setFormErrors({});
        
        // After successful creation, check connection status again
        // Only if we're not already refreshing
        if (!isRefreshingConnection) {
          setIsRefreshingConnection(true);
          setTimeout(() => {
            dispatch(getEmailSettings());
            setIsRefreshingConnection(false);
          }, 1000); // Wait 1 second for the backend to process
        }
      }
    }
  }, [lastMessage, error, connectionModalOpen, dispatch, isRefreshingConnection]);

  // Handle API validation errors
  useEffect(() => {
    if (validationErrors && connectionModalOpen) {
      const apiFieldErrors = mapApiValidationErrors(validationErrors);
      setFormErrors(apiFieldErrors);
    }
  }, [validationErrors, connectionModalOpen]);

  // Check if Outlook is connected based on emailData
  const outlookConnected = emailData && Object.keys(emailData).length > 0;

  // Form validation
  const validateForm = () => {
    const errors = {};
    
    if (!formData.clientId.trim()) {
      errors.clientId = 'Client ID is required';
    }
    
    if (!formData.clientSecret.trim()) {
      errors.clientSecret = 'Client Secret is required';
    }
    
    if (!formData.tenantId.trim()) {
      errors.tenantId = 'Tenant ID is required';
    }
    
    if (!formData.senderEmail.trim()) {
      errors.senderEmail = 'Sender Email is required';
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(formData.senderEmail)) {
        errors.senderEmail = 'Please enter a valid email address';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) return;

    const payload = {
      provider: "outlook",
      outlook: {
        clientId: formData.clientId,
        clientSecret: formData.clientSecret,
        tenantId: formData.tenantId,
        senderEmail: formData.senderEmail
      }
    };

    dispatch(createEmailSettings(payload));
  };

  // Handle form field changes
  const handleChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
    
    // Also clear API validation errors for this field
    if (validationErrors && validationErrors.some(err => err.path === field)) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Copy to clipboard function
  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSuccess('Copied to clipboard!');
  };

  // Toggle visibility functions
  const toggleVisibility = (field) => {
    switch (field) {
      case 'clientSecret':
        setShowClientSecret(!showClientSecret);
        break;
      case 'clientId':
        setShowClientId(!showClientId);
        break;
      case 'tenantId':
        setShowTenantId(!showTenantId);
        break;
      default:
        break;
    }
  };

  // Open connection modal
  const handleOutlookSetup = () => {
    setConnectionModalOpen(true);
    setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
    setFormErrors({});
  };

  // Close connection modal
  const handleCloseModal = () => {
    setConnectionModalOpen(false);
    setFormData({ clientId: '', clientSecret: '', tenantId: '', senderEmail: '' });
    setFormErrors({});
  };

  // Handle test email
  const handleTestEmail = async () => {
    
    try {
      const payload = {
        toEmails: ["muhammadarham886@gmail.com"],
        subject: "Test Email from Outlook Integration",
        body: "<h1>Hello from Outlook!</h1><p>This is a test email sent via the new integration.</p>",
        isHtml: true
      };

      // Call the send-email API via Redux action
      await dispatch(sendTestEmail(payload));
      
      // The success/error will be handled by the Redux action's showSuccess/showError
      // We just need to reset the loading state
    } catch (error) {
      showError(`Error sending test email: ${error.message}`);
    } finally {
      // setSendingTestEmail(false); // This line is removed as per the edit hint
    }
  };

  // Map API validation errors to form field errors
  const mapApiValidationErrors = (apiErrors) => {
    if (!apiErrors || !Array.isArray(apiErrors)) return {};
    
    const fieldErrors = {};
    apiErrors.forEach(error => {
      if (error.path && error.msg) {
        fieldErrors[error.path] = error.msg;
      }
    });
    return fieldErrors;
  };

  if (loading && !outlookConnected) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <LinearLoading show={true} />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ maxWidth: 1200, mt: 3, px: 2 }}>
        {/* Header */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Email Setup</Typography>
        <Typography variant="body2" sx={{ mb: 3, color: '#6b7280' }}>
          You will need admin access to your email provider and domain settings to complete the email and domain setup.
        </Typography>

        {/* Email Provider Boxes */}
        <Grid container spacing={3}>
          {/* Outlook Setup */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Card 
              elevation={2} 
              sx={{ 
                borderRadius: 2,
                bgcolor: '#ffffff',
                border: '1px solid #e5e7eb',
                height: '100%',
                cursor: outlookConnected ? 'default' : 'pointer',
                '&:hover': !outlookConnected ? {
                  boxShadow: 4,
                  borderColor: '#6b7280'
                } : {},
                transition: 'all 0.2s ease-in-out'
              }}
              onClick={!outlookConnected ? handleOutlookSetup : undefined}
            >
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Box sx={{ 
                  width: 64, 
                  height: 64, 
                  borderRadius: '50%', 
                  bgcolor: outlookConnected ? '#f0fdf4' : '#f3f4f6',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  border: outlookConnected ? '2px solid #bbf7d0' : 'none'
                }}>
                  <EmailIcon sx={{ 
                    fontSize: 32, 
                    color: outlookConnected ? '#16a34a' : '#6b7280' 
                  }} />
                </Box>
                
                <Typography variant="h6" sx={{ 
                  fontWeight: 600, 
                  mb: 2, 
                  color: outlookConnected ? '#16a34a' : '#111827',
                }}>
                  Outlook Setup
                </Typography>

                {outlookConnected ? (
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    p: 2,
                    bgcolor: '#f0fdf4',
                    borderRadius: 2,
                    border: '2px solid #bbf7d0',
                    boxShadow: '0 4px 12px rgba(34, 197, 94, 0.15)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      boxShadow: '0 6px 20px rgba(34, 197, 94, 0.25)',
                      transform: 'translateY(-2px)'
                    }
                  }}>
                    <CheckCircleIcon sx={{ 
                      color: '#16a34a', 
                      mr: 1, 
                      fontSize: 24,
                      filter: 'drop-shadow(0 2px 4px rgba(34, 197, 94, 0.3))'
                    }} />
                    <Typography variant="body2" sx={{ 
                      color: '#15803d', 
                      fontWeight: 600,
                      fontSize: '14px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Connected
                    </Typography>
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Click to configure Outlook email settings
                  </Typography>
                )}

                {/* Test Email Button - Only show when connected */}
                {outlookConnected && (
                  <Box sx={{ mt: 2 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleTestEmail}
                      disabled={sendingTestEmail}
                      startIcon={sendingTestEmail ? <CircularProgress size={16} /> : <EmailIcon />}
                      sx={{
                        borderColor: '#16a34a',
                        color: '#16a34a',
                        '&:hover': {
                          borderColor: '#15803d',
                          backgroundColor: '#f0fdf4',
                        },
                        '&:disabled': {
                          borderColor: '#d1d5db',
                          color: '#9ca3af',
                        }
                      }}
                    >
                      {sendingTestEmail ? 'Sending...' : 'Test Email'}
                    </Button>
                    
                    {/* View Connection Details Button */}
                    <Button
                      variant="text"
                      size="small"
                      onClick={() => setDetailsModalOpen(true)}
                      sx={{
                        color: '#6b7280',
                        mt: 1,
                        '&:hover': {
                          backgroundColor: '#f3f4f6',
                        }
                      }}
                    >
                      View Connection Details
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Gmail Setup - Disabled */}
          {/* <Grid size={{ xs: 12, lg: 4 }}>
            <Card 
              elevation={1} 
              sx={{ 
                borderRadius: 2,
                bgcolor: '#f9fafb',
                border: '1px solid #e5e7eb',
                height: '100%',
                opacity: 0.6,
                cursor: 'not-allowed'
              }}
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
                  <Typography sx={{ 
                    fontSize: 32, 
                    fontWeight: 'bold',
                    color: '#6b7280',
                    fontFamily: 'Arial, sans-serif'
                  }}>
                    M
                  </Typography>
                </Box>
                
                <Typography variant="h6" sx={{ 
                  fontWeight: 600, 
                  mb: 2, 
                  color: '#6b7280'
                }}>
                  Gmail
                </Typography>

                <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                  Coming Soon
                </Typography>
              </CardContent>
            </Card>
          </Grid> */}

          {/* Microsoft 365 Setup - Disabled */}
          {/* <Grid size={{ xs: 12, lg: 4 }}>
            <Card 
              elevation={1} 
              sx={{ 
                borderRadius: 2,
                bgcolor: '#f9fafb',
                border: '1px solid #e5e7eb',
                height: '100%',
                opacity: 0.6,
                cursor: 'not-allowed'
              }}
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
                  <Box sx={{ 
                    width: 40, 
                    height: 40, 
                    bgcolor: '#0078d4',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Typography sx={{ 
                      fontSize: 20, 
                      fontWeight: 'bold',
                      color: '#ffffff'
                    }}>
                      365
                    </Typography>
                  </Box>
                </Box>
                
                <Typography variant="h6" sx={{ 
                  fontWeight: 600, 
                  mb: 2, 
                  color: '#6b7280'
                }}>
                  Microsoft 365
                </Typography>

                <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                  Coming Soon
                </Typography>
              </CardContent>
            </Card>
          </Grid> */}
        </Grid>

        {/* Outlook Connection Modal */}
        <Dialog
          open={connectionModalOpen}
          onClose={handleCloseModal}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            borderBottom: '1px solid #e5e7eb',
            pb: 2,
            mb: 0
          }}>
            <Box sx={{ 
              width: 40, 
              height: 40, 
              borderRadius: '50%', 
              bgcolor: '#111827',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <EmailIcon sx={{ fontSize: 20, color: '#ffffff' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Configure Outlook Email Settings
            </Typography>
          </DialogTitle>

          <DialogContent sx={{ pt: 3, pb: 2 }}>
            <Grid container pt={4} spacing={3}>
              {/* Client ID */}
            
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
                  size="medium"
                  InputProps={{
                    startAdornment: <KeyIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => toggleVisibility('clientId')}
                          edge="end"
                          size="small"
                        >
                          {showClientId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        {formData.clientId && (
                          <IconButton
                            onClick={() => handleCopyToClipboard(formData.clientId)}
                            edge="end"
                            size="small"
                            sx={{ ml: 0.5 }}
                          >
                            <ContentCopyIcon />
                          </IconButton>
                        )}
                      </Box>
                    )
                  }}
                />
              </Grid>

              {/* Client Secret */}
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
                  size="medium"
                  InputProps={{
                    startAdornment: <SecurityIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => toggleVisibility('clientSecret')}
                          edge="end"
                          size="small"
                        >
                          {showClientSecret ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        {formData.clientSecret && (
                          <IconButton
                            onClick={() => handleCopyToClipboard(formData.clientSecret)}
                            edge="end"
                            size="small"
                            sx={{ ml: 0.5 }}
                          >
                            <ContentCopyIcon />
                          </IconButton>
                        )}
                      </Box>
                    )
                  }}
                />
              </Grid>

              {/* Tenant ID */}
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
                  size="medium"
                  InputProps={{
                    startAdornment: <BusinessIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => toggleVisibility('tenantId')}
                          edge="end"
                          size="small"
                        >
                          {showTenantId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        {formData.tenantId && (
                          <IconButton
                            onClick={() => handleCopyToClipboard(formData.tenantId)}
                            edge="end"
                            size="small"
                            sx={{ ml: 0.5 }}
                          >
                            <ContentCopyIcon />
                          </IconButton>
                        )}
                      </Box>
                    )
                  }}
                />
              </Grid>

              {/* Sender Email */}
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
                  size="medium"
                  InputProps={{
                    startAdornment: <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: formData.senderEmail && (
                      <IconButton
                        onClick={() => handleCopyToClipboard(formData.senderEmail)}
                        edge="end"
                        size="small"
                      >
                        <ContentCopyIcon />
                      </IconButton>
                    )
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: '1px solid #e5e7eb', mt: 0 }}>
            <Button 
              onClick={handleCloseModal} 
              color="inherit"
              disabled={saving}
              sx={{ mr: 1 }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              disabled={saving}
              startIcon={saving ? <CircularProgress size={16} /> : <CheckCircleIcon />}
            >
              {saving ? 'Configuring...' : 'Configure Outlook'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Connection Details Modal */}
        <Dialog
          open={detailsModalOpen}
          onClose={() => setDetailsModalOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            borderBottom: '1px solid #e5e7eb',
            pb: 2,
            mb: 0
          }}>
            <Box sx={{ 
              width: 40, 
              height: 40, 
              borderRadius: '50%', 
              bgcolor: '#16a34a',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <CheckCircleIcon sx={{ fontSize: 20, color: '#ffffff' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Outlook Connection Details
            </Typography>
          </DialogTitle>

          <DialogContent sx={{ pt: 3, pb: 2 }}>
            <Grid container pt={4} spacing={3}>
              {/* Client ID */}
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
                        <IconButton
                          onClick={() => toggleVisibility('clientId')}
                          edge="end"
                          size="small"
                        >
                          {showClientId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        <IconButton
                          onClick={() => handleCopyToClipboard(emailData?.outlook?.clientId || '')}
                          edge="end"
                          size="small"
                          sx={{ ml: 0.5 }}
                        >
                          <ContentCopyIcon />
                        </IconButton>
                      </Box>
                    )
                  }}
                  sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
                />
              </Grid>

              {/* Client Secret */}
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
                        <IconButton
                          onClick={() => toggleVisibility('clientSecret')}
                          edge="end"
                          size="small"
                        >
                          {showClientSecret ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        <IconButton
                          onClick={() => handleCopyToClipboard(emailData?.outlook?.clientSecret || '')}
                          edge="end"
                          size="small"
                          sx={{ ml: 0.5 }}
                        >
                          <ContentCopyIcon />
                        </IconButton>
                      </Box>
                    )
                  }}
                  sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
                />
              </Grid>

              {/* Tenant ID */}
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
                        <IconButton
                          onClick={() => toggleVisibility('tenantId')}
                          edge="end"
                          size="small"
                        >
                          {showTenantId ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                        <IconButton
                          onClick={() => handleCopyToClipboard(emailData?.outlook?.tenantId || '')}
                          edge="end"
                          size="small"
                          sx={{ ml: 0.5 }}
                        >
                          <ContentCopyIcon />
                        </IconButton>
                      </Box>
                    )
                  }}
                  sx={{ '& .MuiInputBase-input': { color: '#6b7280' } }}
                />
              </Grid>

              {/* Sender Email */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Sender Email"
                  type="email"
                  value={emailData?.outlook?.senderEmail || ''}
                  InputProps={{
                    startAdornment: <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: (
                      <IconButton
                        onClick={() => handleCopyToClipboard(emailData?.outlook?.senderEmail || '')}
                        edge="end"
                        size="small"
                      >
                        <ContentCopyIcon />
                      </IconButton>
                    )
                  }}
                  sx={{ '& .MuiInputBase-input': { color: '#6b7280' }}}
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: '1px solid #e5e7eb', mt: 0 }}>
            <Button 
              onClick={() => setDetailsModalOpen(false)} 
              variant="contained"
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
}

export default EmailSetup;
