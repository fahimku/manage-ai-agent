import React from 'react';
import Layout from '../Components/Layout';
import { 
  Typography, 
  Box,
  Card,
  CardContent,
  IconButton,
  Grid
} from '@mui/material';
import { 
  Refresh as RefreshIcon,
  BarChart as BarChartIcon
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { FONT_FAMILY } from '../Constant';

function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  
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

  // Metric cards data
  const metrics = [
    {
      label: 'Number of calls',
      value: '0',
      hasRefresh: true
    },
    {
      label: 'Average duration',
      value: '0:00'
    },
    {
      label: 'Total cost',
      value: '0',
      suffix: 'credits'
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
              {metrics.map((metric, index) => (
                <Grid 
                  size={{ xs: 12, sm: 6, md: 4 }} 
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
                      {/* Refresh Icon for first card */}
                      {metric.hasRefresh && (
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: { xs: 6, sm: 8 },
                            right: { xs: 6, sm: 8 },
                            color: '#9ca3af',
                            '&:hover': {
                              backgroundColor: '#f3f4f6'
                            }
                          }}
                        >
                          <RefreshIcon sx={{ fontSize: { xs: 14, sm: 16 } }} />
                        </IconButton>
                      )}
                      
                      {/* Metric Label */}
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: '#6b7280',
                          fontSize: { xs: '11px', sm: '12px', md: '13px' },
                          mb: { xs: 0.75, sm: 1 },
                          fontWeight: 500,
                          fontFamily: FONT_FAMILY
                        }}
                      >
                        {metric.label}
                      </Typography>
                      
                      {/* Metric Value */}
                      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5 }}>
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
                        {metric.suffix && (
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: '#6b7280',
                              fontSize: { xs: '10px', sm: '11px', md: '12px' },
                              fontFamily: FONT_FAMILY
                            }}
                          >
                            {metric.suffix}
                          </Typography>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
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
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}

export default Dashboard;