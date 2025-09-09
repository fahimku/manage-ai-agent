import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  CircularProgress,
  Chip,
  Grid,
  Paper,
  Tabs,
  Tab,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  Chat as ChatIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Message as MessageIcon,
  CheckCircle as CheckCircleIcon,
  Help as HelpIcon,
  Error as ErrorIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  SkipPrevious as RewindIcon,
  SkipNext as FastForwardIcon,
  Speed as SpeedIcon,
  SupportAgent as SupportAgentIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { getConversationDetails } from '../../../redux/actions/conversationsActions';

// Custom TabPanel component
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`conversation-tabpanel-${index}`}
      aria-labelledby={`conversation-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  );
}

const ConversationDetailSidebar = ({ open, onClose, conversationId }) => {
  const dispatch = useDispatch();
  const { conversationDetails, detailsLoading, detailsError } = useSelector((state) => state.conversations);
  const { webhookData } = useSelector((state) => state.billing);
  const [isLoading, setIsLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (open && conversationId) {
      setIsLoading(true);
      dispatch(getConversationDetails(conversationId))
        .finally(() => setIsLoading(false));
    }
  }, [open, conversationId, dispatch]);

  const handleClose = () => {
    onClose();
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Format date from Unix timestamp
  const formatDate = (unixTimestamp) => {
    if (!unixTimestamp) return 'N/A';
    const date = new Date(unixTimestamp * 1000);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return `Today, ${date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })}`;
    } else if (diffDays === 2) {
      return `Yesterday, ${date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })}`;
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  // Format duration from seconds
  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Get status color and icon for chip
  const getStatusInfo = (status) => {
    switch (status) {
      case 'success':
      case 'Successful':
        return { color: 'success', icon: <CheckCircleIcon sx={{ fontSize: 16 }} /> };
      case 'failed':
      case 'Failed':
      case 'failure':
        return { color: 'error', icon: <ErrorIcon sx={{ fontSize: 16 }} /> };
      case 'unknown':
        return { color: 'default', icon: <HelpIcon sx={{ fontSize: 16 }} /> };
      default:
        return { color: 'default', icon: <HelpIcon sx={{ fontSize: 16 }} /> };
    }
  };

  const statusInfo = conversationDetails ? getStatusInfo(conversationDetails.status || conversationDetails.analysis?.call_successful) : null;

  // Audio player controls
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Here you would integrate with actual audio playback
  };

  const handleRewind = () => {
    setCurrentTime(Math.max(0, currentTime - 10));
  };

  const handleFastForward = () => {
    setCurrentTime(Math.min(duration, currentTime + 10));
  };

  const webhookPerCredit = webhookData?.getCosting[0]?.percredit || 0

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100vw', sm: '600px', md: '800px' },
          maxWidth: '90vw',
          boxShadow: '-4px 0 8px rgba(0, 0, 0, 0.1)',
          bgcolor: '#f8fafc',
          marginTop: '64px', // Adjust based on your header height
          height: 'calc(100% - 64px)'
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 3, borderBottom: '1px solid #e5e7eb', bgcolor: '#ffffff' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ 
              width: 40, 
              height: 40, 
              borderRadius: '50%', 
              bgcolor: 'rgba(0, 0, 0, 0.87)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <ChatIcon sx={{ fontSize: 20, color: '#ffffff' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Conversation with {conversationDetails?.agent_id ? 'Agent' : 'Unknown Agent'}
              </Typography>
              {conversationId && (
                <Typography variant="body2" sx={{ color: '#6b7280', fontFamily: 'monospace', fontSize: '12px' }}>
                  {conversationId}
                </Typography>
              )}
            </Box>
          </Box>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ overflow: 'auto', height: 'calc(100vh - 120px)' }}>
        {isLoading || detailsLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : detailsError ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" sx={{ color: '#ef4444', mb: 1 }}>
              Error loading conversation details
            </Typography>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
              {detailsError}
            </Typography>
          </Box>
        ) : conversationDetails ? (
          <Box sx={{ p: 3 }}>
            {/* Audio Player */}
            {/* {conversationDetails.has_audio && (
              <Paper sx={{ p: 3, mb: 3, bgcolor: '#f8fafc' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <IconButton 
                    onClick={handlePlayPause}
                    sx={{ 
                      bgcolor: '#3b82f6', 
                      color: 'white',
                      '&:hover': { bgcolor: '#2563eb' }
                    }}
                  >
                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                  </IconButton>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton size="small" onClick={handleRewind}>
                      <RewindIcon />
                    </IconButton>
                    <IconButton size="small" onClick={handleFastForward}>
                      <FastForwardIcon />
                    </IconButton>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
                    <SpeedIcon sx={{ fontSize: 16, color: '#6b7280' }} />
                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                      1.0x
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ 
                  height: 60, 
                  bgcolor: '#e5e7eb', 
                  borderRadius: 1, 
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    Audio Waveform
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    {formatDuration(currentTime)} / {formatDuration(conversationDetails.metadata?.call_duration_secs || 0)}
                  </Typography>
                </Box>
              </Paper>
            )} */}

            {/* Main Content and Metadata Side by Side */}
            <Box sx={{ display: 'flex', gap: 3 }}>
              {/* Left Content */}
              <Box sx={{ flex: 1 }}>
                {/* Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                  <Tabs value={tabValue} onChange={handleTabChange} aria-label="conversation tabs">
                    <Tab label="Overview" />
                    <Tab label="Transcription" />
                    <Tab label="Client data" />
                  </Tabs>
                </Box>

                {/* Tab Content */}
                <TabPanel value={tabValue} index={0}>
                  {/* Summary */}
                  {conversationDetails.analysis?.transcript_summary && (
                    <Paper sx={{ p: 3, mb: 3, bgcolor: '#ffffff' }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Summary
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {conversationDetails.analysis.transcript_summary}
                      </Typography>
                    </Paper>
                  )}

                  {/* Call Status */}
                  <Paper sx={{ p: 3, mb: 3, bgcolor: '#ffffff' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Call status
                    </Typography>
                    <Chip
                      label={
                        conversationDetails?.status === "done" && conversationDetails?.analysis?.call_successful  === "unknown" ?
                        "Unknown" :
                        conversationDetails?.status === "done" && conversationDetails?.analysis?.call_successful  === "success" ?
                        "Success" :
                        conversationDetails?.status === "in-progress" ?
                        "Ongoing" :
                        "-"
                      }
                      color={statusInfo.color}
                      // icon={statusInfo.icon}
                      size="small"
                      variant="outlined"
                    />
                  </Paper>

                  {/* User ID */}
                  <Paper sx={{ p: 3, bgcolor: '#ffffff' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      User ID
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#374151' }}>
                      {conversationDetails.user_id || 'No user ID'}
                    </Typography>
                  </Paper>
                </TabPanel>

                <TabPanel value={tabValue} index={1}>
                  {/* Transcription */}
                  {conversationDetails.transcript && conversationDetails.transcript.length > 0 ? (
                    <Box sx={{ 
                      maxHeight: '600px', 
                      overflowY: 'auto', 
                      p: 2,
                      bgcolor: '#ffffff',
                      borderRadius: 2
                    }}>
                      {conversationDetails.transcript.map((message, index) => {
                        const isAgent = message.role === 'agent';
                        return (
                          (message.original_message || message.message) && (
                          <Box 
                            key={index} 
                            sx={{ 
                              display: 'flex', 
                              justifyContent: isAgent ? 'flex-start' : 'flex-end',
                              mb: 2
                            }}
                          >
                           
                            <Box sx={{ 
                              display: 'flex',
                              flexDirection: isAgent ? 'row' : 'row-reverse',
                              alignItems: 'flex-start',
                              gap: 1,
                              maxWidth: '100%'
                            }}>
                              {/* Icon outside bubble */}
                              <Box sx={{ flexShrink: 0, mt: '2px' }}>
                                {isAgent ? (
                                  <SupportAgentIcon sx={{ fontSize: 24, color: '#6b7280' }} />
                                ) : (
                                  <PersonIcon sx={{ fontSize: 24, color: '#6b7280' }} />
                                )}
                              </Box>

                              {/* Message column */}
                             
                             
                             <Box sx={{ 
                                maxWidth: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: isAgent ? 'flex-start' : 'flex-end'
                              }}>
                                {/* Message bubble */}
                                <Paper sx={{ 
                                  p: 2, 
                                  pb: 3, // space for timestamp in corner
                                  bgcolor: isAgent ? 'rgba(0, 0, 0, 0.02)' : 'rgba(0, 0, 0, 0.06)',
                                  borderRadius: isAgent ? '18px 18px 18px 4px' : '18px 18px 4px 18px',
                                  position: 'relative'
                                }}>
                                  <Typography variant="body1" sx={{ 
                                    color: '#374151',
                                    lineHeight: 1.5,
                                    fontSize: '14px',
                                    whiteSpace: 'pre-wrap',
                                    wordBreak: 'break-word'
                                  }}>
                                    {message.original_message || message.message || "Agent is thinking..."}
                                  </Typography>

                                  {/* Time in bottom corner inside bubble */}
                                  <Typography variant="caption" sx={{ 
                                    position: 'absolute', 
                                    bottom: 6, 
                                    right:  8,
                                    left: 'auto',
                                    color: '#9ca3af'
                                  }}>
                                    {formatDuration(message.time_in_call_secs)}
                                  </Typography>
                                </Paper>
                              </Box>
                            
                            </Box>
                            
                          </Box>
                        )
                        );
                      })}
                    </Box>
                  ) : (
                    <Paper sx={{ p: 3, bgcolor: '#ffffff' }}>
                      <Typography variant="body1" sx={{ color: '#6b7280', textAlign: 'center' }}>
                        No transcription available
                      </Typography>
                    </Paper>
                  )}
                </TabPanel>

                <TabPanel value={tabValue} index={2}>
                  {/* Client Data */}
                  <Paper sx={{ p: 3, bgcolor: '#ffffff' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Client Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                          Source
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#374151' }}>
                          {conversationDetails.conversation_initiation_client_data?.source_info?.source || 'N/A'}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>
                          Version
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#374151' }}>
                          {conversationDetails.conversation_initiation_client_data?.source_info?.version || 'N/A'}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </TabPanel>
              </Box>

              {/* Right Metadata */}
              <Box sx={{ width: 280, flexShrink: 0 }}>
                <Paper sx={{ p: 3, bgcolor: '#ffffff', position: 'sticky', top: 0 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                    Metadata
                  </Typography>

                  <Box sx={{ space: 2 }}>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Date
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {formatDate(conversationDetails.metadata?.start_time_unix_secs)}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Duration
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {formatDuration(conversationDetails?.metadata?.call_duration_secs)}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Credits (Call)
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {conversationDetails?.metadata?.charging?.call_charge || 0}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Credits (LLM)
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {conversationDetails?.metadata?.charging?.llm_charge || 0}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Cost (Call)
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {/* {(conversationDetails?.metadata?.charging?.llm_price || 0).toFixed(3)} */}
                        {(webhookPerCredit * (conversationDetails?.metadata?.charging?.call_charge)).toFixed(3)}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Cost (LLM)
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                        {(conversationDetails?.metadata?.charging?.llm_price || 0).toFixed(3)}
                        
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                        Total Credits Cost
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#374151' }}>
                      US { `$${((webhookPerCredit * (conversationDetails?.metadata?.charging?.call_charge))+ (conversationDetails?.metadata?.charging?.llm_price)).toFixed(3)}`}
                        {/* US ${(((conversationDetails?.metadata?.charging?.call_charge+conversationDetails?.metadata?.charging?.llm_charge)* webhookPerCredit) || 0).toFixed(3)} */}
                      </Typography>
                      {/* <Typography variant="body2" sx={{ color: '#6b7280' }}>
                        Total: US${((conversationDetails?.metadata?.charging?.llm_price || 0) * (conversationDetails?.metadata?.call_duration_secs || 0) / 60).toFixed(3)}
                      </Typography> */}
                    </Box>

                    {/* {conversationDetails.metadata?.termination_reason && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500, mb: 1 }}>
                          Termination Reason
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#ef4444', fontSize: '12px' }}>
                          {conversationDetails.metadata.termination_reason}
                        </Typography>
                      </Box>
                    )} */}
                  </Box>
                </Paper>
              </Box>
            </Box>
          </Box>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" sx={{ color: '#6b7280' }}>
              No conversation details available
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default ConversationDetailSidebar;
