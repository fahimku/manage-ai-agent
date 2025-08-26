import React from 'react';
import { useSelector } from 'react-redux';
import { 
  Box, 
  Typography,
  Button,
  Paper,
  Chip,
  Grid
} from '@mui/material';
import { 
  Computer as ComputerIcon,
  Bolt as BoltIcon,
  Info as InfoIcon
} from '@mui/icons-material';

function BillingUsagePlans() {
  const { user } = useSelector((state) => state.auth);
  
  // Calculate trial dates based on user creation date
  const getTrialDates = () => {
    if (!user?.createdAt) return { startDate: 'N/A', endDate: 'N/A' };
    
    const startDate = new Date(user.createdAt);
    const endDate = new Date(startDate.getTime() + (15 * 24 * 60 * 60 * 1000)); // 15 days
    
    const formatDate = (date) => {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };
    
    return {
      startDate: formatDate(startDate),
      endDate: formatDate(endDate)
    };
  };
  
  const { startDate, endDate } = getTrialDates();
  
  return (
    <Box sx={{ width: '100%', px: { xs: 0, sm: 0 } }}>
      {/* Usage & Plans Content */}
      <Box sx={{ width: '100%' }}>
        {/* Trial Information & Billing Frequency */}
        <Paper sx={{ 
          p: { xs: 2, sm: 3 }, 
          mb: 3,
          border: '1px solid #e5e7eb',
          borderRadius: 2,
          boxShadow: 'none',
          backgroundColor: '#ffffff'
        }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}>
                         <Typography variant="body1" sx={{ 
               color: '#111827',
               fontSize: { xs: '14px', sm: '15px' },
               fontWeight: 500
             }}>
                Your free trial started on <strong>{startDate}</strong> and will expire on <strong>{endDate}</strong>
             </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2,
              flexDirection: { xs: 'column', sm: 'row' }
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '13px', sm: '14px' }
              }}>
                Billed monthly
              </Typography>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  borderColor: '#111827',
                  color: '#111827',
                  fontWeight: 500,
                  textTransform: 'none',
                  fontSize: { xs: '11px', sm: '12px' },
                  px: { xs: 1.5, sm: 2 },
                  py: { xs: 0.5, sm: 0.75 },
                  borderRadius: 1.5,
                  minWidth: 'auto',
                  '&:hover': {
                    borderColor: '#374151',
                    backgroundColor: '#f9fafb',
                    color: '#374151'
                  }
                }}
              >
                Update
              </Button>
            </Box>
          </Box>
        </Paper>

        {/* Subscription Cards */}
        <Grid container spacing={3}>
          
          {/* AI Agent Card */}
          <Grid size={{ xs: 12, sm: 6 }}>
                         <Paper sx={{ 
               p: { xs: 2, sm: 3 },
               border: '1px solid #e5e7eb',
               borderRadius: 2,
               boxShadow: 'none',
               backgroundColor: '#ffffff',
               height: '100%',
               display: 'flex',
               flexDirection: 'column'
             }}>
              {/* Header */}
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                mb: 2
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <BoltIcon sx={{ 
                    fontSize: { xs: 20, sm: 24 }, 
                  }} />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600,
                    color: '#111827',
                    fontSize: { xs: '1.1rem', sm: '1.25rem' }
                  }}>
                    AI Agent
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Chip 
                    label="ACTIVE" 
                    size="small"
                    sx={{
                      backgroundColor: '#10b981',
                      color: '#ffffff',
                      fontWeight: 600,
                      fontSize: { xs: '10px', sm: '11px' },
                      height: { xs: 20, sm: 24 }
                    }}
                  />
                  <Typography variant="body2" sx={{ 
                    color: '#111827',
                    fontWeight: 600,
                    fontSize: { xs: '13px', sm: '14px' }
                  }}>
                    $40/month
                  </Typography>
                </Box>
              </Box>

                             {/* Usage Information */}
               <Box sx={{ 
                 mt: 'auto',
                 pt: 2,
                 borderTop: '1px solid #f3f4f6'
               }}>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                   <Typography variant="body2" sx={{ 
                     color: '#6b7280',
                     fontSize: { xs: '12px', sm: '13px' }
                   }}>
                     1 of 2,000 tickets used
                   </Typography>
                   <InfoIcon sx={{ 
                     fontSize: { xs: 16, sm: 18 }, 
                     color: '#9ca3af',
                     cursor: 'pointer'
                   }} />
                 </Box>
                 <Typography variant="body2" sx={{ 
                   color: '#6b7280',
                   fontSize: { xs: '12px', sm: '13px' }
                 }}>
                   $0 extra cost
                 </Typography>
               </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default BillingUsagePlans;
