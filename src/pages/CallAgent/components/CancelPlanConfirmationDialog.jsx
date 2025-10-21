import React from 'react';
import { 
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import { Cancel as CancelIcon } from '@mui/icons-material';

function CancelPlanConfirmationDialog({ open, onClose, planName, isCanceling, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <CancelIcon sx={{ color: '#dc2626' }} />
        Cancel Subscription Plan
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Are you sure you want to cancel your subscription plan? This action will cancel your plan at the end of the current billing period.
        </Typography>
        {planName && (
          <Box sx={{ mt: 2, p: 2, bgcolor: '#f9fafb', borderRadius: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
              Plan: {planName}
            </Typography>
            <Typography variant="caption" sx={{ color: '#6b7280' }}>
              Your subscription will remain active until the end of the current billing period.
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button 
          onClick={onClose} 
          color="inherit"
          disabled={isCanceling}
        >
          Keep Plan
        </Button>
        <Button 
          onClick={onConfirm} 
          variant="contained"
          disabled={isCanceling}
          sx={{
            backgroundColor: '#dc2626',
            borderColor: '#dc2626',
            color: '#ffffff',
            '&:hover': { 
              backgroundColor: '#b91c1c',
              borderColor: '#b91c1c'
            },
            '&:disabled': {
              backgroundColor: '#9ca3af',
              borderColor: '#9ca3af'
            }
          }}
        >
          {isCanceling ? 'Canceling...' : 'Cancel Plan'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CancelPlanConfirmationDialog;
