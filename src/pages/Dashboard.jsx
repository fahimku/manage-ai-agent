import React from 'react';
import Layout from '../Components/Layout';
import { 
  Typography, 
  Box,
  Card,
  CardContent,
  IconButton,
  Grid,
  CircularProgress
} from '@mui/material';
import { 
  Refresh as RefreshIcon,
  BarChart as BarChartIcon,
  Phone as PhoneIcon,
  Token,
  Timer,
  AttachMoney as MoneyIcon
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { FONT_FAMILY } from '../Constant';
import { getWebhookData } from '../redux/actions/billingActions';
import useCallOnce from '../hooks/useCallOnce';

function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { webhookData, loading, error } = useSelector((state) => state.billing);
  
  // Fetch webhook data using useCallOnce - only once
  useCallOnce('billing/getWebhookData', () => {
    dispatch(getWebhookData());
  });
  
  // Function to get greeting based on current time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return 'Good morning';
    } else if (hour >= 12 && hour < 17) {
      return 'Good afternoon';
    } else if (hour >= 17 && hour < 21) {
      return 'Good evening';
    } else {
      return 'Good night';
    }
  };

  // Calculate webhook data summary
  const getWebhookSummary = () => {
    if (!webhookData || !webhookData.data || !Array.isArray(webhookData.data)) {
      return {
        totalWebhooks: 0,
        totalCost: 0,
        totalDuration: 0,
        percredit: 0,
        agentZenaPercentage: 0
      };
    }
    
    const webhookArray = webhookData.data;
    
    const summary = {
      totalWebhooks: webhookArray.length,
      totalCost: 0,
      totalDuration: 0,
      percredit: webhookData.percredit || 0,
      agentZenaPercentage: webhookData.agentZenaPercentage || 0
    };
    
    webhookArray.forEach(webhook => {
      // Cost calculation
      if (webhook.price) {
        summary.totalCost += webhook.price;
      }
      
      // Duration calculation
      if (webhook.body?.data?.metadata?.call_duration_secs) {
        summary.totalDuration += webhook.body.data.metadata.call_duration_secs;
      }
    });
    
    return summary;
  };

  const webhookSummary = getWebhookSummary();

  // Calculate total cost in dollars (same as BillingUsagePlans)
  const totalCreditsCost = webhookSummary.totalCost * webhookSummary.percredit;
  const totalZenaCost = (webhookSummary.agentZenaPercentage / 100) * totalCreditsCost;
  const totalAmount = totalCreditsCost + totalZenaCost;

  // Format duration to rounded minutes with 'min' suffix
  const formatDuration = (seconds) => {
    if (!seconds) return '0 min';
    const minutes = Math.round(seconds / 60);
    return `${minutes} min`;
  };

  // Metric cards data with real data from webhook
  const metrics = [
    {
      label: 'Conversations',
      value: webhookSummary.totalWebhooks.toLocaleString(),
      icon: PhoneIcon,
      color: '#10b981'
    },
    {
      label: 'Total Credits',
      value: webhookSummary.totalCost.toLocaleString(),
      icon: Token,
      color: '#f59e0b'
    },
    {
      label: 'Total Duration',
      value: formatDuration(webhookSummary.totalDuration),
      icon: Timer,
      color: '#8b5cf6'
    },
    {
      label: 'Total Cost',
      value: `$${totalAmount.toFixed(4)}`,
      icon: MoneyIcon,
      color: '#ef4444'
    }
  ];

  return (
    <Layout>
      <Box sx={{ maxWidth: 1200, mt: { xs: 2, sm: 3 }, px: { xs: 1, sm: 2 } }}>
        {/* Header Section */}
        <Box sx={{ mb: { xs: 3, sm: 4 }, px: { xs: 1, sm: 0 } }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#9ca3af',
              fontSize: { xs: '12px', sm: '14px' },
              mb: { xs: 0.25, sm: 0.5 },
              fontFamily: FONT_FAMILY
            }}
          >
            My Workspace
          </Typography>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              color: '#111827',
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2.25rem' },
              fontFamily: FONT_FAMILY
            }}
          >
            {getGreeting()}, {user?.company || 'User'}
          </Typography>
        </Box>

        {/* Metric Cards Section */}
        <Box sx={{ mb: { xs: 3, sm: 4 }, px: { xs: 1, sm: 0 } }}>
          <Box sx={{ 
            overflowX: 'auto',
            '&::-webkit-scrollbar': {
              height: '6px'
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#f3f4f6'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#d1d5db',
              borderRadius: '3px'
            }
          }}>
            <Grid 
              container 
              spacing={{ xs: 1, sm: 2 }} 
              sx={{ 
                // minWidth: { xs: '100vw', sm: 'auto' },
                // px: { xs: 1, sm: 0 },
                // pb: 1
              }}
            >
              {metrics.map((metric, index) => {
                const IconComponent = metric.icon;
                return (
                  <Grid 
                    size={{ xs: 12, sm: 6, md: 3 }} 
                    key={index}
                    sx={{ 
                      // minWidth: { xs: 'calc(100vw - 32px)', sm: 'auto' },
                      // width: { xs: 'calc(100vw - 32px)', sm: 'auto' }
                    }}
                  >
                    <Card 
                      sx={{ 
                        height: '100%',
                        border: '1px solid #e5e7eb',
                        borderRadius: 2,
                        boxShadow: 'none',
                        backgroundColor: '#ffffff',
                        '&:hover': {
                          borderColor: '#d1d5db',
                          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                        }
                      }}
                    >
                      <CardContent sx={{ p: { xs: 1.5, sm: 2 }, position: 'relative' }}>
                        {/* Icon */}
                        <Box sx={{ 
                          display: 'flex', 
                          justifyContent: 'center', 
                          mb: 1 
                        }}>
                          <IconComponent sx={{ 
                            fontSize: { xs: 24, sm: 28 }, 
                            color: metric.color 
                          }} />
                        </Box>
                        
                        {/* Metric Label */}
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: '#6b7280',
                            fontSize: { xs: '11px', sm: '12px', md: '13px' },
                            mb: { xs: 0.75, sm: 1 },
                            fontWeight: 500,
                            fontFamily: FONT_FAMILY,
                            textAlign: 'center'
                          }}
                        >
                          {metric.label}
                        </Typography>
                        
                        {/* Metric Value */}
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, justifyContent: 'center' }}>
                          <Typography 
                            variant="h5" 
                            sx={{ 
                              fontWeight: 700,
                              color: '#111827',
                              fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                              fontFamily: FONT_FAMILY
                            }}
                          >
                            {metric.value}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Box>

        {/* Main Content Area */}
        <Card 
          sx={{ 
            border: '1px solid #e5e7eb',
            borderRadius: 2,
            boxShadow: 'none',
            backgroundColor: '#ffffff',
            minHeight: { xs: 300, sm: 400 },
            mx: { xs: 1, sm: 0 }
          }}
        >
          <CardContent sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            py: { xs: 6, sm: 8 },
            px: { xs: 2, sm: 4 }
          }}>
            {loading ? (
              <CircularProgress size={40} sx={{ color: '#111827' }} />
            ) : error ? (
              <>
                <BarChartIcon sx={{ 
                  fontSize: { xs: 48, sm: 56, md: 64 }, 
                  color: '#ef4444', 
                  mb: { xs: 1.5, sm: 2 } 
                }} />
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 600,
                    color: '#ef4444',
                    mb: { xs: 0.75, sm: 1 },
                    fontSize: { xs: '1rem', sm: '1.125rem' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  Error loading data
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#9ca3af',
                    textAlign: 'center',
                    maxWidth: { xs: 300, sm: 400 },
                    fontSize: { xs: '12px', sm: '14px' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  {error}
                </Typography>
              </>
            ) : webhookSummary.totalWebhooks > 0 ? (
              <>
                <BarChartIcon sx={{ 
                  fontSize: { xs: 48, sm: 56, md: 64 }, 
                  color: '#10b981', 
                  mb: { xs: 1.5, sm: 2 } 
                }} />
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 600,
                    color: '#111827',
                    mb: { xs: 0.75, sm: 1 },
                    fontSize: { xs: '1rem', sm: '1.125rem' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  Dashboard Overview
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#9ca3af',
                    textAlign: 'center',
                    maxWidth: { xs: 300, sm: 400 },
                    fontSize: { xs: '12px', sm: '14px' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  Your conversation metrics are displayed above. Click on any metric card to view detailed information.
                </Typography>
              </>
            ) : (
              <>
                <BarChartIcon sx={{ 
                  fontSize: { xs: 48, sm: 56, md: 64 }, 
                  color: '#9ca3af', 
                  mb: { xs: 1.5, sm: 2 } 
                }} />
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 600,
                    color: '#6b7280',
                    mb: { xs: 0.75, sm: 1 },
                    fontSize: { xs: '1rem', sm: '1.125rem' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  No metrics
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: '#9ca3af',
                    textAlign: 'center',
                    maxWidth: { xs: 300, sm: 400 },
                    fontSize: { xs: '12px', sm: '14px' },
                    fontFamily: FONT_FAMILY
                  }}
                >
                  There are no metrics for the specified period.
                </Typography>
              </>
            )}
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}

export default Dashboard;