import React, { useState, useEffect } from 'react';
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
} from '@mui/material';
import {
  Chat as ChatIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { getConversations } from '../../redux/actions/conversationsActions';
import useCallOnce from '../../hooks/useCallOnce';
import ConversationDetailSidebar from './components/ConversationDetailSidebar';

function Conversation() {
  const dispatch = useDispatch();
  const { 
    conversations, 
    loading, 
    error, 
    pagination 
  } = useSelector((state) => state.conversations);

  // Get agentId from auth state
  const { user } = useSelector((state) => state.auth);
  const agentId = user?.agentId;

  // Local state
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Load conversations on component mount using useCallOnce
  useCallOnce('conversation/getConversations', () => {
    if (agentId) {
      console.log('useCallOnce triggered, calling getConversations with agentId:', agentId);
      dispatch(getConversations(agentId, rowsPerPage));
    } else {
      console.log('No agentId available, skipping getConversations call');
    }
  });

  // Watch for agentId changes and load conversations when it becomes available
  useEffect(() => {
    if (agentId && conversations.length === 0 && !loading) {
      console.log('agentId became available, calling getConversations:', agentId);
      dispatch(getConversations(agentId, rowsPerPage));
    }
  }, [agentId, conversations.length, loading, dispatch, rowsPerPage]);

  // Handle load more conversations
  const handleLoadMore = () => {
    if (agentId && pagination.hasMore && pagination.nextCursor) {
      dispatch(getConversations(agentId, rowsPerPage, pagination.nextCursor));
    }
  };

  // Handle refresh button click
  const handleRefresh = () => {
    if (agentId) {
      // Reset and load first page
      dispatch(getConversations(agentId, rowsPerPage));
    }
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

  // Format date from Unix timestamp
  const formatDate = (unixTimestamp) => {
    if (!unixTimestamp) return 'N/A';
    const date = new Date(unixTimestamp * 1000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
      <Box sx={{ maxWidth: 1200, mt: 3, px: 2 }}>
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
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleRefresh}
              disabled={loading || !agentId}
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
          </Box>
        </Box>

        {/* Conversations Table */}
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Agent</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Duration</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Messages</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, bgcolor: '#f8fafc' }}>Title</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {!agentId ? (
                  // Show message when no agentId is available
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <ChatIcon sx={{ fontSize: 48, color: '#9ca3af', mb: 2 }} />
                        <Typography variant="body1" sx={{ color: '#6b7280', mb: 1 }}>
                          No Agent ID Available
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                          Please sign in to view your conversations
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : loading ? (
                  // Show centered loading spinner when refreshing
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center', py: 8 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <CircularProgress size={40} sx={{ mb: 2 }} />
                        <Typography variant="body1" sx={{ color: '#6b7280' }}>
                          Loading conversations...
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : conversations.length > 0 ? (
                  // Show actual data when loaded
                  conversations.map((conversation, index) => (
                    <TableRow 
                      key={conversation.conversation_id || index} 
                      hover 
                      onClick={() => handleRowClick(conversation.conversation_id)}
                      sx={{ 
                        cursor: 'pointer',
                        '&:hover': {
                          backgroundColor: '#f8fafc',
                        }
                      }}
                    >
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {formatDate(conversation.start_time_unix_secs)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                          {conversation.agent_name || 'Unknown Agent'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {formatDuration(conversation.call_duration_secs)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: '#6b7280' }}>
                          {conversation.message_count || 0}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={conversation.call_successful || 'Unknown'}
                          color={getStatusColor(conversation.call_successful)}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell sx={{ maxWidth: 300 }}>
                        <Typography variant="body2" sx={{ 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis', 
                          whiteSpace: 'nowrap',
                          color: '#6b7280'
                        }}>
                          {conversation.call_summary_title || 'No title'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  // Show empty state when no data
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <ChatIcon sx={{ fontSize: 48, color: '#9ca3af', mb: 2 }} />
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
              </TableBody>
            </Table>
          </TableContainer>

          {/* Load More Button */}
          {pagination.hasMore && conversations.length > 0 && (
            <Box sx={{ p: 3, textAlign: 'center', borderTop: '1px solid #e5e7eb' }}>
              <Button
                variant="outlined"
                onClick={handleLoadMore}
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
                {loading ? 'Loading...' : 'Load More'}
              </Button>
              <Typography variant="body2" sx={{ color: '#9ca3af', mt: 1 }}>
                Showing {conversations.length} of {pagination.totalConversations} conversations
              </Typography>
            </Box>
          )}
        </Paper>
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
