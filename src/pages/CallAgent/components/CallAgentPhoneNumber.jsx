import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
  Button,
} from '@mui/material';
import { Phone as PhoneIcon } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import useCallOnce from '../../../hooks/useCallOnce';
import { fetchAvailablePhoneNumbers } from '../../../redux/actions/callAgentActions';
import TableSkeleton from '../../../Components/reuse/TableSkeleton';


function CallAgentPhoneNumber() {
  const dispatch = useDispatch();
  const { numbers, loading, error, page, limit } = useSelector((state) => state.callAgent);
  const [localPage, setLocalPage] = React.useState(1);
  const [loadingNext, setLoadingNext] = React.useState(false);
  const tableContainerRef = React.useRef(null);

  useCallOnce(
    'voiceAgent/getAvailablePhoneNumbers',
    () => {
      dispatch(fetchAvailablePhoneNumbers(1, 25));
      setLocalPage(1);
    },
    [dispatch]
  );

  if (loading && !loadingNext) {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
          <CircularProgress />
        </Box>
    );
  }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <PhoneIcon sx={{ mr: 1, color: '#6b7280' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827' }}>
                Phone Number
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
            Manage your phone numbers.
            </Typography>
          </Box>
          
        </Box>
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : (
        <TableContainer ref={tableContainerRef} component={Paper} variant="outlined" sx={{ borderRadius: 2, maxHeight: 48 * 10 + 56, overflowY: 'auto' }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>S.No</TableCell>
                <TableCell>Friendly Name</TableCell>
                <TableCell>Phone Number</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Country</TableCell>
                <TableCell align="center">Voice</TableCell>
                <TableCell align="center">SMS</TableCell>
                <TableCell align="center">MMS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading && numbers.length === 0 ? (
                <TableSkeleton rows={10} columns={8} />
              ) : (
                numbers.map((n, index) => (
                  <TableRow key={n.phoneNumber} hover>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{n.friendlyName || '-'}</TableCell>
                    <TableCell>{n.phoneNumber}</TableCell>
                    <TableCell>
                      {[n.locality, n.region, n.postalCode].filter(Boolean).join(', ') || '-'}
                    </TableCell>
                    <TableCell>{n.isoCountry || '-'}</TableCell>
                    <TableCell align="center">{n?.capabilities?.voice ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{n?.capabilities?.sms ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{n?.capabilities?.mms ? 'Yes' : 'No'}</TableCell>
                  </TableRow>
                ))
              )}
              {!loading && numbers.length === 0 && !error && (
                <TableRow>
                  <TableCell colSpan={8}>
                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                      No phone numbers found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        )}
        {!error && (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Box>
            <Typography variant="caption" sx={{ mr: 2, color: '#6b7280' }}>
                Total {numbers.length}
              </Typography> 
              <Typography variant="caption" sx={{ mr: 2, color: '#6b7280' }}>
                Page {localPage}
              </Typography>
              <Button
                type="button"
                variant="outlined"
                size="small"
                disabled={loadingNext}
                onClick={async () => {
                  const nextPage = localPage + 1;
                  setLoadingNext(true);
                  const items = await dispatch(fetchAvailablePhoneNumbers(nextPage, 25, true));
                  setLoadingNext(false);
                  if (items && items.length > 0) {
                    setLocalPage(nextPage);
                    // Scroll to bottom to reveal newly appended rows
                    requestAnimationFrame(() => {
                      const el = tableContainerRef.current;
                      if (el) el.scrollTop = el.scrollHeight;
                    });
                  }
                }}
              >
                {loadingNext ? (
                  <>
                    <CircularProgress size={16} sx={{ mr: 1 }} /> Loading
                  </>
                ) : (
                  'Next'
                )}
              </Button>
            </Box>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default CallAgentPhoneNumber;
