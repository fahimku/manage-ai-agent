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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import { Phone as PhoneIcon, Close as CloseIcon } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import useCallOnce from '../../../hooks/useCallOnce';
import { fetchAvailablePhoneNumbers, purchasePhoneNumber } from '../../../redux/actions/callAgentActions';
import { validateToken } from '../../../redux/actions/validateAction';
import TableSkeleton from '../../../Components/reuse/TableSkeleton';
import { showSuccess, showError } from '../../../Components/reuse/Toast';


function CallAgentPhoneNumber() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { numbers, loading, error, page, limit } = useSelector((state) => state.callAgent);
  const [localPage, setLocalPage] = React.useState(1);
  const [loadingNext, setLoadingNext] = React.useState(false);
  const tableContainerRef = React.useRef(null);
  const [openDialog, setOpenDialog] = React.useState(false);
  const dialogTableRef = React.useRef(null);
  const [dialogPage, setDialogPage] = React.useState(1);
  const [dialogLoading, setDialogLoading] = React.useState(false);
  const [dialogLoadingNext, setDialogLoadingNext] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [selectedNumber, setSelectedNumber] = React.useState(null);
  const [successMessage, setSuccessMessage] = React.useState('');

  // useCallOnce(
  //   'voiceAgent/getAvailablePhoneNumbers',
  //   () => {
  //     dispatch(fetchAvailablePhoneNumbers(1, 25));
  //     setLocalPage(1);
  //   },
  //   [dispatch]
  // );

  // if (loading && !loadingNext) {
  //   return (
  //       <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
  //         <CircularProgress />
  //       </Box>
  //   );
  // }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        {/* <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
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
          
        </Box> */}
        {successMessage && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage('')}>
            {successMessage}
          </Alert>
        )}
        {!user?.twilio?.phoneNumber && (
          <Box sx={{ mb: 2, p: 2, borderRadius: 2, border: '1px solid #fca5a5', bgcolor: '#fff1f2' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, color: '#111827' }}>
              First let's get a Twilio phone number
            </Typography>
            <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 1.5 }}>
              In order to make calls or send messages, you need to get a Twilio phone number.
            </Typography>
            <Button variant="contained" color="error" size="small" onClick={async () => {
              setOpenDialog(true);
              setDialogPage(1);
              setDialogLoading(true);
              await dispatch(fetchAvailablePhoneNumbers(1, 25));
              setDialogLoading(false);
            }}>
              Get a number
            </Button>
          </Box>
        )}
        {user?.twilio?.phoneNumber && (
          <Box sx={{ mb: 2, p: 2.5, borderRadius: 2, border: '1px solid #e5e7eb', bgcolor: '#f9fafb' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#111827' }}>
              Your Twilio Number
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: '#ffffff', border: '1px solid #e5e7eb' }}>
                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 0.5 }}>Phone Number</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#111827' }}>{user.twilio.phoneNumber}</Typography>
              </Box>
              <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: '#ffffff', border: '1px solid #e5e7eb' }}>
                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 0.5 }}>Friendly Name</Typography>
                <Typography variant="body1" sx={{ color: '#111827' }}>{user.twilio.friendlyName || '-'}</Typography>
              </Box>
              <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: '#ffffff', border: '1px solid #e5e7eb' }}>
                <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 0.5 }}>SID</Typography>
                <Typography variant="body1" sx={{ fontFamily: 'monospace', color: '#111827', wordBreak: 'break-all' }}>{user.twilio.sid}</Typography>
              </Box>
            </Box>
          </Box>
        )}
        {/* {error ? (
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
        )} */}
      </Paper>

      {/* Buy Number Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={(event, reason) => {
          if (reason === 'backdropClick') return;
          setOpenDialog(false);
        }} 
        fullWidth 
        maxWidth="lg"
        disableEscapeKeyDown
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Buy A Number - Search Results</Typography>
          <IconButton aria-label="close" onClick={() => setOpenDialog(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
        <TableContainer ref={dialogTableRef} component={Paper} variant="outlined" sx={{ borderRadius: 2, maxHeight: 48 * 10 + 56, overflowY: 'auto' }}>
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
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {/* {dialogLoading && numbers.length === 0 ? ( */}
              {loading && !loadingNext ? (
                <TableSkeleton rows={10} columns={9} />
              ) : numbers?.map((n, index) => (
                <TableRow key={`dlg-${n.phoneNumber}`} hover>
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
                  <TableCell align="right">
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        setSelectedNumber(n.phoneNumber);
                        setConfirmOpen(true);
                      }}
                    >
                      Choose this Number
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {numbers.length === 0 && !dialogLoading && (
                <TableRow>
                  <TableCell colSpan={9}>
                    <Typography variant="body2" sx={{ color: '#6b7280' }}>
                      No phone numbers found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
        {loading && !loadingNext ? null : (
          <>
          <Box sx={{ flex: 1, pl: 2 }}>
            <Typography variant="caption" sx={{ mr: 2, color: '#6b7280' }}>
              Total {numbers.length}
            </Typography>
            <Typography variant="caption" sx={{ mr: 2, color: '#6b7280' }}>
              Page {dialogPage}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            disabled={dialogLoadingNext}
            onClick={async () => {
              const nextPage = dialogPage + 1;
              setDialogLoadingNext(true);
              setLoadingNext(true);
              const items = await dispatch(fetchAvailablePhoneNumbers(nextPage, 25, true));
              setDialogLoadingNext(false);
              setLoadingNext(false);
              if (items && items.length > 0) {
                setDialogPage(nextPage);
                requestAnimationFrame(() => {
                  const el = dialogTableRef.current;
                  if (el) el.scrollTop = el.scrollHeight;
                });
              }
            }}
          >
            {dialogLoadingNext ? <CircularProgress size={16} sx={{ mr: 1 }} /> : null}
            Next
          </Button>
          </>
        )}
          
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={(e, reason) => {
          if (reason === 'backdropClick') return;
          setConfirmOpen(false);
        }}
        maxWidth="sm"
        fullWidth
        disableEscapeKeyDown
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Confirm Purchase</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#374151' }}>
            Are you sure you want to buy this number <strong>{selectedNumber}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            variant="outlined"
            onClick={() => setConfirmOpen(false)}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={async () => {
              if (!selectedNumber) return;
              setDialogLoading(true);
              const res = await dispatch(purchasePhoneNumber(selectedNumber));
              setDialogLoading(false);
              console.log(res);
              if (res?.success) {
                setConfirmOpen(false);
                setOpenDialog(false);
                setSuccessMessage(res?.message || 'Phone number purchased successfully.');
                await dispatch(validateToken());
              } else {
                showError(res?.error || 'Failed to purchase phone number');
              }
            }}
            sx={{ bgcolor: '#111827', '&:hover': { bgcolor: '#000' } }}
          >
            {dialogLoading ? <CircularProgress size={16} sx={{ color: '#fff' }} /> : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default CallAgentPhoneNumber;
