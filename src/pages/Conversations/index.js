import React, { useState } from 'react';
import Layout from '../../Components/Layout';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Chip,
  TablePagination,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
} from '@mui/material';
import {
  Forum as ForumIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { getConversationList } from '../../redux/actions/conversationsActions';
import ConversationDetailSidebar from './components/ConversationDetailSidebar';
import useCallOnce from '../../hooks/useCallOnce';
import { getWebhookData } from '../../redux/actions/billingActions';

function Conversation() {
  const dispatch = useDispatch();
  const { 
    conversations, 
    loading, 
    pagination,
    summary 
  } = useSelector((state) => state.conversations);
  const { webhookData } = useSelector((state) => state.billing);

  // Local state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Filter state
  const [filters, setFilters] = useState({
    fromDate: null,
    toDate: null,
    call_summary_title: null,
    call_successful: ''
  });
  
  // Load conversations on component mount - use useCallOnce to prevent double API calls
  useCallOnce('conversations-initial-load', () => {
    if (!loading) {
      dispatch(getConversationList(rowsPerPage, 1, filters));
    }
  }, [dispatch, rowsPerPage, loading]);

  useCallOnce('billing/getWebhookData', () => {
    dispatch(getWebhookData());
  });

  const webhookPerCredit = webhookData?.getCosting[0]?.percredit || 0

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    dispatch(getConversationList(rowsPerPage, newPage + 1, filters));
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    dispatch(getConversationList(newRowsPerPage, 1, filters));
  };

  // Handle refresh button click - reset mode
  const handleRefresh = () => {
    setPage(0);
    dispatch(getWebhookData());
    dispatch(getConversationList(rowsPerPage, 1, filters));
  };

  // Handle filter change
  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle filter search
  const handleFilterSearch = () => {
    setPage(0);
    dispatch(getWebhookData());
    dispatch(getConversationList(rowsPerPage, 1, filters));
  };

  // Handle filter reset
  const handleFilterReset = () => {
    const resetFilters = {
      fromDate: null,
      toDate: null,
      call_summary_title: null,
      call_successful: ''
    };
    setFilters(resetFilters);
    setPage(0);
    dispatch(getWebhookData());
    dispatch(getConversationList(rowsPerPage, 1, resetFilters));
  };

  // Handle row click to open sidebar
  const handleRowClick = (conversationId) => {
    setSelectedConversationId(conversationId);
    setSidebarOpen(true);
  };

  // Handle sidebar close
  const handleSidebarClose = () => {
    setSidebarOpen(false);
    setSelectedConversationId(null);
  };

  // Format date from ISO string or Unix timestamp
  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    
    let date;
    if (typeof dateValue === 'string') {
      // Handle ISO string from created_at - ensure it's treated as UTC
      date = new Date(dateValue);
    } else {
      // Handle Unix timestamp from metadata.start_time_unix_secs
      date = new Date(dateValue * 1000);
    }
    
    // Format as UTC to avoid timezone conversion issues
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC'
    });
  };

  // Format duration from seconds
  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Get status color for chip
  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'success';
      case 'unknown':
        return 'default';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Layout>
      <Box sx={{ 
        // maxWidth: 1200, 
        mt: 3,
         px: 2 
         }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Conversations
            </Typography>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
              View your AI agent conversations
            </Typography>
          </Box>
          {/* <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleRefresh}
              disabled={loading}
              sx={{
                borderColor: '#6b7280',
                color: '#6b7280',
                '&:hover': {
                  borderColor: '#374151',
                  backgroundColor: '#f9fafb',
                }
              }}
            >
              Refresh
            </Button>
          </Box> */}
        </Box>

        {/* Filter Section */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            {/* From Date */}
            <Grid size={{ xs: 12, sm:6, md:2.4}}>
              <TextField
                fullWidth
                label="From Date"
                type="date"
                placeholder="Select Date"
                value={filters.fromDate || ''}
                onChange={(e) => handleFilterChange('fromDate', e.target.value || null)}
                InputLabelProps={{ shrink: true }}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: '0.875rem',
                  }
                }}
              />
            </Grid>

            {/* To Date */}
            <Grid size={{ xs: 12, sm:6, md:2.4}}>
              <TextField
                fullWidth
                label="To Date"
                type="date"
                placeholder="Select Date"
                value={filters.toDate || ''}
                onChange={(e) => handleFilterChange('toDate', e.target.value || null)}
                InputLabelProps={{ shrink: true }}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: '0.875rem',
                  }
                }}
              />
            </Grid>

            {/* Call Summary Title */}
            <Grid size={{ xs: 12, sm:6, md:2.4}}>
              <TextField
                fullWidth
                label="Title"
                placeholder="Enter title"
                value={filters.call_summary_title || ''}
                onChange={(e) => handleFilterChange('call_summary_title', e.target.value || null)}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: '0.875rem',
                  }
                }}
              />
            </Grid>

            {/* Call Successful Status */}
            <Grid size={{ xs: 12, sm:6, md:2.4}}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ fontSize: '0.875rem' }}>Status</InputLabel>
                <Select
                  value={filters.call_successful || ''}
                  onChange={(e) => handleFilterChange('call_successful', e.target.value || null)}
                  label="Status"
                  sx={{
                    fontSize: '0.875rem',
                  }}
                >
                  {/* <MenuItem value="">All</MenuItem> */}
                  <MenuItem value="success">Success</MenuItem>
                  <MenuItem value="unknown">Unknown</MenuItem>
                  {/* <MenuItem value="in-progress">In Progress</MenuItem> */}
                </Select>
              </FormControl>
            </Grid>

            {/* Action Buttons */}
            <Grid size={{ xs: 12, sm:6, md:2.4}}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  startIcon={<FilterIcon />}
                  onClick={handleFilterSearch}
                  disabled={loading}
                  size="small"
                 
                >
                  Filter
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ClearIcon />}
                  onClick={handleFilterReset}
                  disabled={loading}
                  size="small"
                  sx={{
                    borderColor: '#6b7280',
                    color: '#6b7280',
                    '&:hover': {
                      borderColor: '#374151',
                      backgroundColor: '#f9fafb',
                    },
                    fontSize: '0.875rem',
                    px: 2
                  }}
                >
                  Reset
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Conversations Table */}
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {/* <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', width: '60px', py: 1 }}>S.no</TableCell> */}
                  {/* <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', width: '60px', py: 1 }}>C.Id</TableCell> */}
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Conv. ID</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Date</TableCell>
                  {/* <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Agent</TableCell> */}
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Duration</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Messages</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Credits (Call)</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Credits (LLM)</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Cost (Call)</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Cost (LLM)</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Total Cost</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc', py: 1 }}>Title</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  // Initial load - centered spinner
                  <TableRow>
                    <TableCell colSpan={10} sx={{ textAlign: 'center', py: 8, height: 400 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <CircularProgress size={40} sx={{ mb: 2 }} />
                        <Typography variant="body1" sx={{ color: '#6b7280' }}>
                          Loading conversations...
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : conversations.length > 0 ? (
                  conversations.map((conversation, index) => (
                    <TableRow 
                      key={conversation.conversation_id || `${index}`} 
                      hover 
                      onClick={() => handleRowClick(conversation.conversation_id)}
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: '#f8fafc' }
                      }}
                    >
                      {/* <TableCell sx={{ textAlign: 'center', py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                          {pagination?.totalCount ? pagination.totalCount - (page * rowsPerPage + index) : page * rowsPerPage + index + 1}
                        </Typography>
                      </TableCell> */}
                      
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {conversation?.convoId || "-"}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {formatDate(conversation?.created_at)}
                        </Typography>
                      </TableCell>
                      {/* <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {conversation.agentId || 'Unknown Agent'}
                        </Typography>
                      </TableCell> */}
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {formatDuration(conversation.call_duration_secs || conversation.metadata?.call_duration_secs)}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {conversation.msg || conversation.message_count || 0}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {conversation?.metadata?.charging?.call_charge || 0}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {conversation?.metadata?.charging?.llm_charge || 0}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {/* {conversation?.metadata?.charging?.llm_charge || 0} */}
                          {`$${(webhookPerCredit * (conversation?.metadata?.charging?.call_charge)).toFixed(3)}`}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {`$${(conversation?.metadata?.charging?.llm_price || 0).toFixed(3)}`}
                        </Typography>
                      </TableCell>
                      
                      <TableCell sx={{ py: 1 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          { `$${((webhookPerCredit * (conversation?.metadata?.charging?.call_charge))+ (conversation?.metadata?.charging?.llm_price)).toFixed(3)}`}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ py: 1 }}>
                        <Chip
                          label={
                            conversation?.analysis?.call_successful
                            // conversation?.call_successful === false ? 
                            // "Failed" : 
                            // conversation?.call_successful === true ? 
                            // "Success" :
                            // conversation?.analysis?.call_successful === "success" ?
                            // "Success" :
                            // "Unknown"
                          }
                          color={getStatusColor(conversation?.analysis?.call_successful)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell sx={{ maxWidth: 300, py: 1 }}>
                        <Typography variant="body2" sx={{ 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          whiteSpace: 'nowrap',
                          color: '#6b7280'
                        }}>
                          {conversation.call_summary_title || conversation?.analysis?.call_summary_title || '-'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <ForumIcon sx={{ fontSize: 48, color: '#9ca3af', mb: 2 }} />
                        <Typography variant="body1" sx={{ color: '#6b7280', mb: 1 }}>
                          No conversations found
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                          Conversations will appear here when available
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
                
                {/* Summary Row */}
                {loading ? null : 
                conversations.length > 0 && (
                  <TableRow sx={{ 
                    backgroundColor: '#f8fafc',
                    borderTop: '2px solid #e5e7eb',
                    '&:hover': { backgroundColor: '#f8fafc' }
                  }}>
                    <TableCell sx={{ py: 2, fontWeight: 600, color: '#111827' }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                        Total
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        {/* {formatDuration(
                          conversations.reduce((sum, conv) => 
                            sum + (conv.call_duration_secs || conv.metadata?.call_duration_secs || 0), 0
                          )
                        )} */}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {conversations.reduce((sum, conv) => 
                          sum + (conv.msg || conv.message_count || 0), 0
                        ).toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {conversations.reduce((sum, conv) => 
                          sum + (conv?.metadata?.charging?.call_charge || 0), 0
                        ).toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {conversations.reduce((sum, conv) => 
                          sum + (conv?.metadata?.charging?.llm_charge || 0), 0
                        ).toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {`$${conversations.reduce((sum, conv) => 
                          sum + (webhookPerCredit * (conv?.metadata?.charging?.call_charge || 0)), 0
                        ).toFixed(3)}`}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {`$${conversations.reduce((sum, conv) => 
                          sum + (conv?.metadata?.charging?.llm_price || 0), 0
                        ).toFixed(3)}`}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
                        {`$${conversations.reduce((sum, conv) => 
                          sum + ((webhookPerCredit * (conv?.metadata?.charging?.call_charge || 0)) + (conv?.metadata?.charging?.llm_price || 0)), 0
                        ).toFixed(3)}`}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ py: 2 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Material-UI TablePagination */}
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={pagination.totalCount || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{
              borderTop: '1px solid #e5e7eb',
              '& .MuiTablePagination-toolbar': {
                paddingLeft: 2,
                paddingRight: 2,
              },
              '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                fontSize: '0.875rem',
                color: '#6b7280',
              },
              '& .MuiTablePagination-select': {
                fontSize: '0.875rem',
              }
            }}
          />
        </Paper>

        {/* Summary Section */}
        {loading ? null : (
        summary && (
          <Paper sx={{ 
            mt: 3, 
            p: 3, 
            maxWidth: 500,
            // margin: '0 auto',
            border: '1px solid #e5e7eb',
            borderRadius: 2,
            boxShadow: 'none',
            backgroundColor: '#ffffff'
          }}>
            <Typography variant="h6" sx={{ 
              fontWeight: 600, 
              color: '#111827', 
              mb: 2,
              borderBottom: '1px solid #e5e7eb',
              pb: 1
            }}>
              Summary
            </Typography>
            
            <Box>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Calls
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {summary.total_conversation?.toLocaleString() || 0}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Duration (min)
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {summary.total_call_duration_secs ? Math.round(summary.total_call_duration_secs / 60) : 0}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Messages
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {summary.total_messages?.toLocaleString() || 0}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Call Credits
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {summary.totalCharges_call?.toLocaleString() || 0}
                  </Typography>
                </Box>
              
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    LLM Credits
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {summary.lmmCredits?.toLocaleString() || 0}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Call Cost
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {`$${(webhookPerCredit * summary.totalCharges_call || 0).toFixed(2)}`}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    LLM Cost
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {`$${(summary?.totalCharges_llm || 0).toFixed(2)}`}
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Total Credit
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {
                      (summary.totalCharges_call + summary.lmmCredits).toLocaleString()
                    }
                  </Typography>
                </Box>

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  py: 1,
                  borderBottom: '1px solid #f3f4f6'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Total Cost
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    {
                      `$${((webhookPerCredit * summary.totalCharges_call) + (summary?.totalCharges_llm)).toFixed(2)}`
                    }
                  </Typography>
                </Box>
              
            </Box>
          </Paper>
        )
        )}
      </Box>

      {/* Conversation Detail Sidebar */}
      <ConversationDetailSidebar
        open={sidebarOpen}
        onClose={handleSidebarClose}
        conversationId={selectedConversationId}
      />
    </Layout>
  );
}

export default Conversation;
