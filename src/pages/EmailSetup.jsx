import React, { useState, useEffect, useRef } from 'react';
import Layout from '../Components/Layout';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Email as EmailIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Key as KeyIcon,
  Person as PersonIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  ContentCopy as ContentCopyIcon,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { showSuccess, showError } from '../Components/reuse/Toast';
import LinearLoading from '../Components/reuse/LinearLoading';
import useCallOnce from '../hooks/useCallOnce';
import { getEmailSettings, createEmailSettings, updateEmailSettings, deleteEmailSettings } from '../redux/actions/emailActions';

function EmailSetup() {
  const dispatch = useDispatch();
  const { emailData, loading, saving, deleting, error, validationErrors, lastMessage } = useSelector((state) => state.email);
  
  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    apiKey: '',
    senderEmail: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const prevSavingRef = useRef(saving);
  const prevDeletingRef = useRef(deleting);

  // Fetch email settings on component mount
  useCallOnce('emailSettings/get', () => {
    dispatch(getEmailSettings());
  });

  // Update form data when emailData changes
  useEffect(() => {
    if (emailData && emailData.apiKey && emailData.senderEmail) {
      setFormData({
        apiKey: emailData.apiKey,
        senderEmail: emailData.senderEmail
      });
    } else {
      // Reset form data when no email settings exist
      setFormData({
        apiKey: '',
        senderEmail: ''
      });
    }
  }, [emailData]);



  // Handle success messages from Redux actions
  useEffect(() => {
    // Check if we just completed a save operation
    if (prevSavingRef.current === true && saving === false && !error) {
      if (lastMessage) {
        // Show the actual API response message
        showSuccess(lastMessage);
        
        // If this was a create operation, close the form and show the info box
        if (!emailData && showForm) {
          setShowForm(false);
          setIsEdit(false);
          setFormData({ apiKey: '', senderEmail: '' });
          setFormErrors({});
          setShowApiKey(false);
        }
        
        // If this was an update operation, close the form and reset states
        if (emailData && showForm && isEdit) {
          setShowForm(false);
          setIsEdit(false);
          setFormData({ apiKey: '', senderEmail: '' });
          setFormErrors({});
          setShowApiKey(false);
        }
      }
    }
    
    // Check if we just completed a delete operation
    if (prevDeletingRef.current === true && deleting === false && !error) {
      if (lastMessage) {
        // Show the actual API response message
        showSuccess(lastMessage);
        // Reset all form states after successful deletion
        setShowForm(false);
        setIsEdit(false);
        setFormData({ apiKey: '', senderEmail: '' });
        setFormErrors({});
        setShowApiKey(false);
      }
    }
    
    // Update refs with current values
    prevSavingRef.current = saving;
    prevDeletingRef.current = deleting;
  }, [saving, deleting, error, lastMessage, emailData, showForm, isEdit]);

  // Handle API validation errors
  useEffect(() => {
    if (validationErrors && showForm) {
      const apiFieldErrors = mapApiValidationErrors(validationErrors);
      setFormErrors(apiFieldErrors);
    }
  }, [validationErrors, showForm]);

  // Auto-close form when emailData becomes null (after deletion)
  useEffect(() => {
    if (!emailData && showForm && isEdit) {
      // Only auto-close if we're in edit mode, not create mode
      setShowForm(false);
      setIsEdit(false);
      setFormData({ apiKey: '', senderEmail: '' });
      setFormErrors({});
      setShowApiKey(false);
    }
  }, [emailData, showForm, isEdit]);

  const validateForm = () => {
    const errors = {};
    
    if (!formData.apiKey.trim()) {
      errors.apiKey = 'API Key is required';
    } else if (formData.apiKey.trim().length < 10) {
      errors.apiKey = 'API Key must be at least 10 characters long';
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

  const handleSubmit = async () => {
    if (!validateForm()) return;

    if (isEdit) {
      dispatch(updateEmailSettings(formData));
      // Don't change state immediately - wait for API response
      // The form will stay open until API succeeds
    } else {
      dispatch(createEmailSettings(formData));
      setIsEdit(true);
      // Don't change state immediately - wait for API response
      // The form will stay open with the current data until API succeeds
    }
  };

  const handleDelete = async () => {
    dispatch(deleteEmailSettings());
    setDeleteDialogOpen(false);
  };

  const handleEdit = () => {
    setIsEdit(true);
    setShowForm(true);
    setShowApiKey(false); // Reset password visibility
    setFormErrors({}); // Clear any previous errors
  };

  const handleCreate = () => {
    setIsEdit(false);
    setFormData({ apiKey: '', senderEmail: '' });
    setFormErrors({});
    setShowForm(true);
    setShowApiKey(false); // Reset password visibility
  };

  const handleCancel = () => {
    setShowForm(false);
    setIsEdit(false);
    setShowApiKey(false); // Reset password visibility
    if (emailData) {
      setFormData({
        apiKey: emailData.apiKey,
        senderEmail: emailData.senderEmail
      });
    } else {
      setFormData({ apiKey: '', senderEmail: '' });
    }
    setFormErrors({});
  };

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

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSuccess('Copied to clipboard!');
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

  if (loading) {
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
        Configure your email service to send notifications and communications to your users
        </Typography>

                 {/* Main Content */}
         <Grid container spacing={3}>
           {/* Left Side - Current Status */}
           <Grid item xs={12} md={6}>
             <Card elevation={2} sx={{ 
               borderRadius: 2,
               bgcolor: '#ffffff',
               border: '1px solid #e5e7eb',
               height: '100%'
             }}>
               <CardContent sx={{ p: 4 }}>
                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                   <Box sx={{ 
                     width: 48, 
                     height: 48, 
                     borderRadius: '50%', 
                     bgcolor: '#f3f4f6', 
                     display: 'flex', 
                     alignItems: 'center', 
                     justifyContent: 'center',
                     mr: 2
                   }}>
                     <EmailIcon sx={{ fontSize: 24, color: '#6b7280' }} />
                   </Box>
                   <Box>
                     <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#111827' }}>
                       Current Status
                     </Typography>
                     <Typography variant="body2" sx={{ color: '#6b7280' }}>
                       {emailData ? 'Email service is configured' : 'No email service configured'}
                     </Typography>
                   </Box>
                 </Box>

                 {emailData ? (
                   <Box>
                     <Box sx={{ 
                       display: 'flex', 
                       alignItems: 'center', 
                       mb: 2,
                       p: 2,
                       bgcolor: '#f0fdf4',
                       borderRadius: 2,
                       border: '1px solid #bbf7d0'
                     }}>
                       <CheckCircleIcon sx={{ color: '#16a34a', mr: 1 }} />
                       <Typography variant="body2" sx={{ fontWeight: 500, color: '#15803d' }}>
                         Active Configuration
                       </Typography>
                     </Box>
                                           <Box sx={{ p: 3, bgcolor: '#f9fafb', borderRadius: 2, border: '1px solid #e5e7eb' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <PersonIcon sx={{ fontSize: 16, mr: 1, color: '#6b7280' }} />
                            <Typography variant="body2" sx={{ fontWeight: 500, color: '#374151' }}>
                              {emailData.senderEmail || 'Not available'}
                            </Typography>
                          </Box>
                          <IconButton
                            onClick={() => handleCopyToClipboard(emailData.senderEmail)}
                            size="small"
                            sx={{ color: '#6b7280' }}
                          >
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <KeyIcon sx={{ fontSize: 16, mr: 1, color: '#6b7280' }} />
                            <Typography variant="body2" sx={{ color: '#6b7280' }}>
                              API Key: {emailData.apiKey ? '••••••••••••••••••••' : 'Not available'}
                            </Typography>
                          </Box>
                          <IconButton
                            onClick={() => handleCopyToClipboard(emailData.apiKey)}
                            size="small"
                            sx={{ color: '#6b7280' }}
                          >
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                   </Box>
                 ) : (
                   <Box sx={{ 
                     display: 'flex', 
                     alignItems: 'center', 
                     mb: 2,
                     p: 2,
                     bgcolor: '#fef3c7',
                     borderRadius: 2,
                     border: '1px solid #fbbf24'
                   }}>
                     <WarningIcon sx={{ color: '#d97706', mr: 1 }} />
                     <Typography variant="body2" sx={{ fontWeight: 500, color: '#92400e' }}>
                       Setup Required
                     </Typography>
                   </Box>
                 )}

                 <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                   {emailData ? (
                     <>
                       <Button
                         variant="contained"
                         startIcon={<EditIcon />}
                         onClick={handleEdit}
                         sx={{
                           bgcolor: '#111827',
                           color: 'white',
                           '&:hover': { bgcolor: '#374151' },
                           borderRadius: 2
                         }}
                       >
                         Edit Configuration
                       </Button>
                       <Button
                         variant="outlined"
                         startIcon={<DeleteIcon />}
                         onClick={() => setDeleteDialogOpen(true)}
                         sx={{
                           borderColor: '#dc2626',
                           color: '#dc2626',
                           '&:hover': { 
                             borderColor: '#b91c1c',
                             bgcolor: '#fef2f2'
                           },
                           borderRadius: 2
                         }}
                       >
                         Delete
                       </Button>
                     </>
                   ) : (
                     <Button
                       variant="contained"
                       startIcon={<AddIcon />}
                       onClick={handleCreate}
                       sx={{
                         bgcolor: '#111827',
                         color: 'white',
                         '&:hover': { bgcolor: '#374151' },
                         borderRadius: 2
                       }}
                     >
                       Create Email Setup
                     </Button>
                   )}
                 </Box>
               </CardContent>
             </Card>
           </Grid>

          {/* Right Side - Form or Info */}
          <Grid item xs={12} md={6}>
            {showForm ? (
              <Card elevation={2} sx={{ borderRadius: 2, height: '100%' }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Box sx={{ 
                      width: 40, 
                      height: 40, 
                      borderRadius: '50%', 
                      bgcolor: '#f3f4f6', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      mr: 2
                    }}>
                      <EmailIcon sx={{ fontSize: 20, color: '#6b7280' }} />
                    </Box>
                                         <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827' }}>
                       {isEdit ? 'Edit Email Configuration' : 'Create Email Configuration'}
                     </Typography>
                     {saving && (
                       <Typography variant="body2" sx={{ color: '#6b7280', mt: 1 }}>
                         {isEdit ? 'Updating configuration...' : 'Creating configuration...'}
                       </Typography>
                     )}
                  </Box>

                  <Box sx={{ mb: 3 }}>
                                         <TextField
                       fullWidth
                       label="API Key"
                       type={showApiKey ? 'text' : 'password'}
                       value={formData.apiKey}
                       onChange={handleChange('apiKey')}
                       placeholder="Enter your email service API key"
                       error={!!formErrors.apiKey}
                       helperText={formErrors.apiKey}
                       sx={{ mb: 3 }}
                       InputProps={{
                         startAdornment: <KeyIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                         endAdornment: (
                           <Box sx={{ display: 'flex', alignItems: 'center' }}>
                             <IconButton
                               onClick={() => setShowApiKey(!showApiKey)}
                               edge="end"
                               size="small"
                             >
                               {showApiKey ? <VisibilityOffIcon /> : <VisibilityIcon />}
                             </IconButton>
                             {formData.apiKey && (
                               <IconButton
                                 onClick={() => handleCopyToClipboard(formData.apiKey)}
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
                                         <TextField
                       fullWidth
                       label="Sender Email"
                       value={formData.senderEmail}
                       onChange={handleChange('senderEmail')}
                       placeholder="support@yourcompany.com"
                       error={!!formErrors.senderEmail}
                       helperText={formErrors.senderEmail}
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
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                         <Button
                       variant="contained"
                       onClick={handleSubmit}
                       disabled={saving}
                       startIcon={saving ? <CircularProgress size={16} /> : <CheckCircleIcon />}
                       sx={{
                         bgcolor: '#111827',
                         color: 'white',
                         '&:hover': { bgcolor: '#374151' },
                         borderRadius: 2
                       }}
                     >
                       {saving ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Configuration' : 'Create Configuration')}
                     </Button>
                    <Button
                      variant="outlined"
                      onClick={handleCancel}
                      disabled={saving}
                    >
                      Cancel
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ) : (
              <Card elevation={2} sx={{ borderRadius: 2, height: '100%', bgcolor: '#ffffff', border: '1px solid #e5e7eb' }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Box sx={{ 
                    width: 80, 
                    height: 80, 
                    borderRadius: '50%', 
                    bgcolor: '#f3f4f6', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2
                  }}>
                    <EmailIcon sx={{ fontSize: 40, color: '#9ca3af' }} />
                  </Box>
                  <Typography variant="h6" sx={{ color: '#111827', mb: 2, fontWeight: 600 }}>
                    {emailData ? 'Email Configuration Active' : 'No Email Configuration'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280', mb: 3 }}>
                    {emailData 
                      ? 'Your email service is properly configured and ready to send emails.'
                      : 'Configure your email service to start sending notifications and communications.'
                    }
                  </Typography>
                  
                  {!emailData && (
                                         <Button
                       variant="contained"
                       startIcon={<AddIcon />}
                       onClick={handleCreate}
                       sx={{
                         bgcolor: '#111827',
                         color: 'white',
                         '&:hover': { bgcolor: '#374151' },
                         borderRadius: 2
                       }}
                     >
                       Get Started
                     </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </Grid>
        </Grid>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DeleteIcon sx={{ color: '#dc2626' }} />
            Delete Email Configuration
          </DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Are you sure you want to delete your email configuration? This action cannot be undone and you will need to reconfigure your email service.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button 
              onClick={() => setDeleteDialogOpen(false)} 
              color="inherit"
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleDelete} 
              variant="contained"
              disabled={deleting}
              sx={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                '&:hover': { 
                  backgroundColor: '#b91c1c'
                },
                '&:disabled': {
                  backgroundColor: '#9ca3af'
                }
              }}
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
}

export default EmailSetup;
