import React, { useState } from 'react';
import Layout from '../Components/Layout';
import { 
  Typography, 
  Box,
  Card,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import { 
  Language as LanguageIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Delete as DeleteIcon,
  CopyAll as CopyAllIcon
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { getKnowledgeBase, addKnowledgeBase, deleteKnowledgeBase } from '../redux/actions/knowledgeBaseActions';
import useCallOnce from '../hooks/useCallOnce';
import { showSuccess, showError } from '../Components/reuse/Toast';
import LinearLoading from '../Components/reuse/LinearLoading';

function KnowledgeBase() {
  const dispatch = useDispatch();
  const { loading, knowledgeBases } = useSelector((state) => state.knowledgeBase);
  const [isAdding, setIsAdding] = useState(false);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch knowledge base data when component mounts
  useCallOnce('getKnowledgeBase', () => {
    dispatch(getKnowledgeBase());
  }, [dispatch]);

  const handleOpenDialog = () => {
    setOpenDialog(true);
    setFormData({ name: '', url: '' });
    setFormErrors({});
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFormData({ name: '', url: '' });
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!formData.url.trim()) {
      errors.url = 'URL is required';
    } else {
      const urlPattern = /^https?:\/\/.+/;
      if (!urlPattern.test(formData.url)) {
        errors.url = 'Please enter a valid URL starting with http:// or https://';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsAdding(true);
    try {
      const response = await dispatch(addKnowledgeBase(formData));
      
      if (response?.success) {
        showSuccess(response.message || 'Knowledge base added successfully!');
        handleCloseDialog();
        // Refresh the list
        dispatch(getKnowledgeBase());
      }
    } catch (error) {
      console.error('Failed to add knowledge base:', error);
      
      // Show error toast with specific error message
      const errorMessage = error?.response?.data?.message || 
                          error?.message || 
                          'Failed to add knowledge base. Please try again.';
      showError(errorMessage);
    } finally {
      setIsAdding(false);
    }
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
  };

  const handleMenuOpen = (event, item) => {
    setAnchorEl(event.currentTarget);
    setSelectedItem(item);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedItem(null);
  };

  const handleCopyId = () => {
    if (selectedItem) {
      navigator.clipboard.writeText(selectedItem.knowledgeBaseId);
      showSuccess('Document ID copied to clipboard!');
      handleMenuClose();
    }
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
    // Don't clear selectedItem here, keep it for the delete operation
    setAnchorEl(null);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedItem) {
      return;
    }
    
    setIsDeleting(true);
    try {
      const response = await dispatch(deleteKnowledgeBase(selectedItem.knowledgeBaseId));
      
      if (response?.success) {
        showSuccess(response.message || 'Document deleted successfully!');
        setDeleteDialogOpen(false);
        setSelectedItem(null);
        // Refresh the list to get latest data
        dispatch(getKnowledgeBase());
      }
    } catch (error) {
      console.error('Failed to delete document:', error);
      
      const errorMessage = error?.response?.data?.message || 
                          error?.message || 
                          'Failed to delete document. Please try again.';
      showError(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Filter knowledge bases based on search term
  const filteredKnowledgeBases = knowledgeBases.filter(item => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      (item.knowledgeBaseId && item.knowledgeBaseId.toLowerCase().includes(searchLower)) ||
      (item.knowledgeBaseUrl && item.knowledgeBaseUrl.toLowerCase().includes(searchLower)) ||
      (item.userId && item.userId.toLowerCase().includes(searchLower))
    );
  });

  return (
    <Layout>
      <Box sx={{ maxWidth: 1200, mt: 3, px: 2, mx: 'auto' }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Knowledge Base
        </Typography>

        {loading && <LinearLoading show={true} />}

        {/* {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )} */}

                 {/* Action Buttons */}
         <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                                               <Button
               variant="contained"
               startIcon={<LanguageIcon />}
               onClick={handleOpenDialog}
               sx={{
                 backgroundColor: '#374151',
                 color: '#ffffff',
                 borderRadius: '25px',
                 px: 3,
                 py: 1.5,
                 textTransform: 'none',
                 fontSize: '14px',
                 fontWeight: 600,
                 border: '1px solid #000000',
                 boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                 '&:hover': { 
                   backgroundColor: '#1f2937',
                   boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                 },
                 '&:active': {
                   backgroundColor: '#111827',
                   transform: 'translateY(1px)'
                 }
               }}
             >
               Add URL
             </Button>
           <Button
             variant="outlined"
             startIcon={<RefreshIcon />}
             onClick={() => dispatch(getKnowledgeBase())}
             disabled={loading}
             sx={{
               backgroundColor: '#ffffff',
               borderColor: '#d1d5db',
               color: '#374151',
               borderRadius: '8px',
               px: 3,
               py: 1.5,
               textTransform: 'none',
               fontSize: '14px',
               fontWeight: 500,
               '&:hover': { 
                 backgroundColor: '#f9fafb',
                 borderColor: '#9ca3af'
               },
               '&:disabled': {
                 backgroundColor: '#f9fafb',
                 borderColor: '#e5e7eb',
                 color: '#9ca3af'
               }
             }}
           >
             Refresh
           </Button>
         </Box>

        {/* Search Bar */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
              {searchTerm ? `${filteredKnowledgeBases.length} of ${knowledgeBases.length} documents` : `${knowledgeBases.length} documents`}
            </Typography>
          </Box>
          <TextField
            fullWidth
            placeholder="Search Knowledge Base..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#ffffff',
                borderRadius: 2,
              }
            }}
          />
        </Box>

        {/* Knowledge Base Table */}
        <Card elevation={2} sx={{ borderRadius: 2 }}>
          <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
            <Table>
              <TableHead>
                                 <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                   <TableCell sx={{ fontWeight: 600, color: '#374151' }}>Document</TableCell>
                   <TableCell sx={{ fontWeight: 600, color: '#374151' }}>Last updated</TableCell>
                   <TableCell sx={{ fontWeight: 600, color: '#374151' }}>Actions</TableCell>
                 </TableRow>
              </TableHead>
              <TableBody>
                                {filteredKnowledgeBases.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} sx={{ textAlign: 'center', py: 4, color: '#6b7280' }}>
                      {searchTerm ? 'No documents match your search.' : 'No knowledge base documents found. Click "Add URL" to get started.'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredKnowledgeBases.map((item) => (
                    <TableRow key={item._id} hover>
                                             <TableCell>
                         <Box>
                           <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                             <LanguageIcon sx={{ color: '#6b7280', mr: 1, fontSize: 20 }} />
                             <Typography variant="body2" sx={{ fontWeight: 500 }}>
                               {item.name || item.knowledgeBaseId || 'Unnamed Document'}
                             </Typography>
                           </Box>
                           <Typography variant="caption" sx={{ color: '#6b7280', wordBreak: 'break-all' }}>
                             {item.knowledgeBaseUrl}
                           </Typography>
                         </Box>
                       </TableCell>
                    
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {formatDate(item.updatedAt)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, item)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Add URL Dialog */}
        <Dialog 
          open={openDialog} 
          onClose={handleCloseDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LanguageIcon />
            Add URL
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 1 }}>
              <TextField
                fullWidth
                label="Name"
                value={formData.name}
                onChange={handleChange('name')}
                placeholder="Enter document name"
                error={!!formErrors.name}
                helperText={formErrors.name}
                sx={{ mb: 3 }}
              />
              <TextField
                fullWidth
                label="URL"
                value={formData.url}
                onChange={handleChange('url')}
                placeholder="https://example.com"
                error={!!formErrors.url}
                helperText={formErrors.url}
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={handleCloseDialog} color="inherit">
              Cancel
            </Button>
                                                                                                                                                                                                               <Button 
                  onClick={handleSubmit} 
                  variant="contained"
                  disabled={isAdding}
                >
                  {isAdding ? 'Adding...' : 'Add URL'}
                </Button>
          </DialogActions>
        </Dialog>

        {/* Context Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleCopyId}>
          <CopyAllIcon sx={{ mr: 1, fontSize: 18 }} />
            Copy document ID
          </MenuItem>
          <MenuItem onClick={handleDeleteClick} sx={{ color: '#dc2626' }}>
            <DeleteIcon sx={{ mr: 1, fontSize: 18 }} />
            Delete document
          </MenuItem>
        </Menu>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DeleteIcon sx={{ color: '#dc2626' }} />
            Delete Document
          </DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Are you sure you want to delete this document? This action cannot be undone.
            </Typography>
            {selectedItem && (
              <Box sx={{ mt: 2, p: 2, bgcolor: '#f9fafb', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
                  Document: {selectedItem.name || selectedItem.knowledgeBaseId || 'Unnamed Document'}
                </Typography>
                <Typography variant="caption" sx={{ color: '#6b7280', wordBreak: 'break-all' }}>
                  {selectedItem.knowledgeBaseUrl}
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button 
              onClick={() => setDeleteDialogOpen(false)} 
              color="inherit"
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleDeleteConfirm} 
              variant="contained"
              disabled={isDeleting}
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
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
}

export default KnowledgeBase;

