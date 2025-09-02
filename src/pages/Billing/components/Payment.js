import React from 'react';
import { 
  Box, 
  Typography,
  Button,
  Paper
} from '@mui/material';
import { 
  CreditCard as CreditCardIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material';

function Payment() {
  return (
    <Box sx={{ width: '100%', px: { xs: 0, sm: 0 } }}>
      {/* Payment Information Content */}
      <Box sx={{ width: '100%' }}>
        {/* Payment Method Section */}
        <Paper sx={{ 
          p: { xs: 2, sm: 3 }, 
          mb: 3,
          border: '1px solid #e5e7eb',
          borderRadius: 2,
          boxShadow: 'none',
          backgroundColor: '#ffffff'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <CreditCardIcon sx={{ 
              fontSize: { xs: 20, sm: 24 }, 
              color: '#6b7280', 
              mr: 1.5 
            }} />
            <Typography variant="h6" sx={{ 
              fontWeight: 600,
              color: '#111827',
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}>
              Payment method
            </Typography>
          </Box>
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'stretch',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}>
            <Box sx={{ 
              flex: 1,
              p: 2,
              mr: 2,
              backgroundColor: '#f9fafb',
              borderRadius: 1,
              border: '1px solid #e5e7eb'
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '13px', sm: '14px' }
              }}>
                No payment method registered on your account
              </Typography>
            </Box>
            
            <Button
              variant="outlined"
              sx={{
                borderColor: '#111827',
                color: '#111827',
                fontWeight: 500,
                textTransform: 'none',
                fontSize: { xs: '13px', sm: '14px' },
                px: { xs: 2, sm: 3 },
                py: { xs: 1, sm: 1.5 },
                borderRadius: 2,
                minWidth: { xs: '100%', sm: 'auto' },
                '&:hover': {
                  borderColor: '#374151',
                  backgroundColor: '#f9fafb',
                  color: '#374151'
                }
              }}
            >
              Add Payment Method
            </Button>
          </Box>
        </Paper>

        {/* Billing Frequency Section */}
        <Paper sx={{ 
          p: { xs: 2, sm: 3 },
          border: '1px solid #e5e7eb',
          borderRadius: 2,
          boxShadow: 'none',
          backgroundColor: '#ffffff'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <ScheduleIcon sx={{ 
              fontSize: { xs: 20, sm: 24 }, 
              color: '#6b7280', 
              mr: 1.5 
            }} />
            <Typography variant="h6" sx={{ 
              fontWeight: 600,
              color: '#111827',
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}>
              Billing frequency
            </Typography>
          </Box>
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'stretch',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}>
            <Box sx={{ 
              flex: 1,
              p: 2,
              mr: 2,
              backgroundColor: '#f9fafb',
              borderRadius: 1,
              border: '1px solid #e5e7eb'
            }}>
              <Typography variant="body2" sx={{ 
                color: '#6b7280',
                fontSize: { xs: '13px', sm: '14px' }
              }}>
                All plans are billed <strong>monthly</strong>
              </Typography>
            </Box>
            
            <Button
              variant="outlined"
              sx={{
                borderColor: '#111827',
                color: '#111827',
                fontWeight: 500,
                textTransform: 'none',
                fontSize: { xs: '13px', sm: '14px' },
                px: { xs: 2, sm: 3 },
                py: { xs: 1, sm: 1.5 },
                borderRadius: 2,
                minWidth: { xs: '100%', sm: 'auto' },
                '&:hover': {
                  borderColor: '#374151',
                  backgroundColor: '#f9fafb',
                  color: '#374151'
                }
              }}
            >
              Change Frequency
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default Payment;
