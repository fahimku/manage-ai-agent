import React, { useState } from 'react';
import { Box, Paper, Typography, CircularProgress, Alert, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import api from '../../../api/axios';
import useCallOnce from '../../../hooks/useCallOnce';

function StripeBillingHistory() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rows, setRows] = useState([]);

  const fetchHistory = () => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get('/subscriptions/history');
        if (res?.data?.success && Array.isArray(res?.data?.data)) {
          setRows(res.data.data);
        } else {
          setRows([]);
        }
      } catch (e) {
        setError(e?.response?.data?.message || 'Failed to fetch subscription history');
      } finally {
        setLoading(false);
      }
    })();
    // Return undefined since this is not an async function that needs cleanup
    return undefined;
  };

  useCallOnce('billing/fetchSubscriptionHistory', fetchHistory);

  const fmtDateTime = (iso) => {
    if (!iso) return '-';
    try {
      return new Date(iso).toLocaleString();
    } catch (_) {
      return iso;
    }
  };

  const fmtMoney = (cents) => {
    if (typeof cents !== 'number') return '-';
    return `$${(cents / 100).toFixed(2)}`;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ p: { xs: 2, sm: 3 }, border: '1px solid #e5e7eb', borderRadius: 2, boxShadow: 'none', backgroundColor: '#ffffff' }}>
        {/* <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 2 }}>
          Stripe Billing History
        </Typography> */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <AccountBalanceIcon sx={{ 
              fontSize: { xs: 20, sm: 24 }, 
              color: '#6b7280', 
              mr: 1.5 
            }} />
            <Typography variant="h6" sx={{ 
              fontWeight: 600,
              color: '#111827',
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}>
              Stripe Billing History
            </Typography>
          </Box>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={40} sx={{ color: '#111827' }} />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        {!loading && !error && (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2, maxHeight: 48 * 10 + 56, overflowY: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Created</TableCell>
                  
                  <TableCell sx={{ fontWeight: 600 }}>Plan</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Interval</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Current Period</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Next Billing</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  {/* <TableCell sx={{ fontWeight: 600 }}>Stripe Sub ID</TableCell> */}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ color: '#6b7280' }}>
                      No history available
                    </TableCell>
                  </TableRow>
                )}
                {rows.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>{fmtDateTime(item.created)}</TableCell>
                    
                    <TableCell>{item?.plan || '-'}</TableCell>
                    {/* <TableCell>{fmtMoney(item?.price)}</TableCell> */}
                    <TableCell>{item?.price}</TableCell>
                    <TableCell>{item?.interval || '-'}</TableCell>
                    <TableCell>
                      {fmtDateTime(item?.currentPeriod?.start)} - {fmtDateTime(item?.currentPeriod?.end)}
                    </TableCell>
                    <TableCell>{fmtDateTime(item.nextBilling)}</TableCell>
                    <TableCell>
                      <Chip
                        label={item.status || '-'}
                        size="small"
                        sx={{
                          backgroundColor: item.status === 'active' ? '#10b981' : item.status === 'canceled' ? '#ef4444' : '#6b7280',
                          color: '#ffffff',
                          fontWeight: 600
                        }}
                      />
                    </TableCell>
                    {/* <TableCell>{item.stripeSubscriptionId || '-'}</TableCell> */}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
}

export default StripeBillingHistory;


