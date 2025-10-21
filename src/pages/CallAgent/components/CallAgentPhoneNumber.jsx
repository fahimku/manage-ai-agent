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
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
// import useCallOnce from '../../../hooks/useCallOnce';
import { fetchAvailablePhoneNumbers, purchasePhoneNumber } from '../../../redux/actions/callAgentActions';
import { validateToken } from '../../../redux/actions/validateAction';
import TableSkeleton from '../../../Components/reuse/TableSkeleton';
import { showError } from '../../../Components/reuse/Toast';


function CallAgentPhoneNumber() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { numbers, loading, error, page, limit } = useSelector((state) => state.callAgent);
  const [loadingNext, setLoadingNext] = React.useState(false);
  const [openDialog, setOpenDialog] = React.useState(false);
  const dialogTableRef = React.useRef(null);
  const [dialogPage, setDialogPage] = React.useState(1);
  const [dialogLoading, setDialogLoading] = React.useState(false);
  const [dialogLoadingNext, setDialogLoadingNext] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [selectedNumber, setSelectedNumber] = React.useState(null);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [searchFilters, setSearchFilters] = React.useState({
    country: 'US',
    state: '',
    areaCode: '',
    contains: ''
  });

  // Common menu props for nice looking, fixed-height dropdown that opens below field
  const selectMenuProps = {
    PaperProps: {
      sx: {
        maxHeight: 320, // fixed height
        borderRadius: 2,
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
      }
    },
    anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
    transformOrigin: { vertical: 'top', horizontal: 'left' }
  };

  // US States list with area codes
  const usStates = [
    { code: 'AL', name: 'Alabama', id: 1, areaCodes: ['205', '251', '256', '334', '938'] },
    { code: 'AK', name: 'Alaska', id: 2, areaCodes: ['907'] },
    { code: 'AZ', name: 'Arizona', id: 3, areaCodes: ['480', '520', '602', '623', '928'] },
    { code: 'AR', name: 'Arkansas', id: 4, areaCodes: ['479', '501', '870'] },
    { code: 'CA', name: 'California', id: 5, areaCodes: ['209', '213', '310', '323', '408', '415', '424', '442', '510', '530', '559', '562', '619', '626', '628', '650', '657', '661', '669', '707', '714', '747', '760', '805', '818', '820', '831', '858', '909', '916', '925', '949', '951'] },
    { code: 'CO', name: 'Colorado', id: 6, areaCodes: ['303', '719', '720', '970'] },
    { code: 'CT', name: 'Connecticut', id: 7, areaCodes: ['203', '475', '860', '959'] },
    { code: 'DE', name: 'Delaware', id: 8, areaCodes: ['302'] },
    { code: 'FL', name: 'Florida', id: 9, areaCodes: ['239', '305', '321', '352', '386', '407', '561', '727', '754', '772', '786', '813', '850', '863', '904', '941', '954'] },
    { code: 'GA', name: 'Georgia', id: 10, areaCodes: ['229', '404', '470', '478', '678', '706', '762', '770', '912'] },
    { code: 'HI', name: 'Hawaii', id: 11, areaCodes: ['808'] },
    { code: 'ID', name: 'Idaho', id: 12, areaCodes: ['208', '986'] },
    { code: 'IL', name: 'Illinois', id: 13, areaCodes: ['217', '224', '309', '312', '331', '618', '630', '708', '730', '773', '779', '815', '847', '872'] },
    { code: 'IN', name: 'Indiana', id: 14, areaCodes: ['219', '260', '317', '463', '574', '765', '812', '930'] },
    { code: 'IA', name: 'Iowa', id: 15, areaCodes: ['319', '515', '563', '641', '712'] },
    { code: 'KS', name: 'Kansas', id: 16, areaCodes: ['316', '620', '785', '913'] },
    { code: 'KY', name: 'Kentucky', id: 17, areaCodes: ['270', '364', '502', '606', '859'] },
    { code: 'LA', name: 'Louisiana', id: 18, areaCodes: ['225', '318', '337', '504', '985'] },
    { code: 'ME', name: 'Maine', id: 19, areaCodes: ['207'] },
    { code: 'MD', name: 'Maryland', id: 20, areaCodes: ['240', '301', '410', '443', '667'] },
    { code: 'MA', name: 'Massachusetts', id: 21, areaCodes: ['339', '351', '413', '508', '617', '774', '781', '857', '978'] },
    { code: 'MI', name: 'Michigan', id: 22, areaCodes: ['231', '248', '269', '313', '517', '586', '616', '734', '810', '906', '947', '989'] },
    { code: 'MN', name: 'Minnesota', id: 23, areaCodes: ['218', '320', '507', '612', '651', '763', '952'] },
    { code: 'MS', name: 'Mississippi', id: 24, areaCodes: ['228', '601', '662', '769'] },
    { code: 'MO', name: 'Missouri', id: 25, areaCodes: ['314', '417', '573', '636', '660', '816'] },
    { code: 'MT', name: 'Montana', id: 26, areaCodes: ['406'] },
    { code: 'NE', name: 'Nebraska', id: 27, areaCodes: ['308', '402', '531'] },
    { code: 'NV', name: 'Nevada', id: 28, areaCodes: ['702', '725', '775'] },
    { code: 'NH', name: 'New Hampshire', id: 29, areaCodes: ['603'] },
    { code: 'NJ', name: 'New Jersey', id: 30, areaCodes: ['201', '551', '609', '732', '848', '856', '862', '908', '973'] },
    { code: 'NM', name: 'New Mexico', id: 31, areaCodes: ['505', '575'] },
    { code: 'NY', name: 'New York', id: 32, areaCodes: ['212', '315', '332', '347', '516', '518', '585', '607', '631', '646', '680', '716', '718', '845', '914', '917', '929', '934'] },
    { code: 'NC', name: 'North Carolina', id: 33, areaCodes: ['252', '336', '704', '743', '828', '910', '919', '980', '984'] },
    { code: 'ND', name: 'North Dakota', id: 34, areaCodes: ['701'] },
    { code: 'OH', name: 'Ohio', id: 35, areaCodes: ['216', '220', '234', '330', '380', '419', '440', '513', '567', '614', '740', '937'] },
    { code: 'OK', name: 'Oklahoma', id: 36, areaCodes: ['405', '539', '580', '918'] },
    { code: 'OR', name: 'Oregon', id: 37, areaCodes: ['458', '503', '541', '971'] },
    { code: 'PA', name: 'Pennsylvania', id: 38, areaCodes: ['215', '267', '272', '412', '484', '570', '610', '717', '724', '814', '878'] },
    { code: 'RI', name: 'Rhode Island', id: 39, areaCodes: ['401'] },
    { code: 'SC', name: 'South Carolina', id: 40, areaCodes: ['803', '843', '854', '864'] },
    { code: 'SD', name: 'South Dakota', id: 41, areaCodes: ['605'] },
    { code: 'TN', name: 'Tennessee', id: 42, areaCodes: ['423', '615', '629', '731', '865', '901', '931'] },
    { code: 'TX', name: 'Texas', id: 43, areaCodes: ['210', '214', '254', '281', '325', '346', '361', '409', '430', '432', '469', '512', '713', '726', '737', '806', '817', '830', '832', '903', '915', '936', '940', '956', '972', '979'] },
    { code: 'UT', name: 'Utah', id: 44, areaCodes: ['385', '435', '801'] },
    { code: 'VT', name: 'Vermont', id: 45, areaCodes: ['802'] },
    { code: 'VA', name: 'Virginia', id: 46, areaCodes: ['276', '434', '540', '571', '703', '757', '804'] },
    { code: 'WA', name: 'Washington', id: 47, areaCodes: ['206', '253', '360', '425', '509', '564'] },
    { code: 'WV', name: 'West Virginia', id: 48, areaCodes: ['304', '681'] },
    { code: 'WI', name: 'Wisconsin', id: 49, areaCodes: ['262', '414', '534', '608', '715', '920'] },
    { code: 'WY', name: 'Wyoming', id: 50, areaCodes: ['307'] }
  ];

  const handleGetNumberClick = async () => {
    setOpenDialog(true);
    setDialogPage(1);
    setDialogLoading(true);
    
    // Prepare filters with area code as state value
    const filtersToSend = {
      ...searchFilters,
      state: searchFilters.areaCode || searchFilters.state
    };
    
    await dispatch(fetchAvailablePhoneNumbers(1, 25, false, filtersToSend));
    setDialogLoading(false);
  };

  const handleSearchFilters = async () => {
    // Validate area code selection for states with multiple area codes
    const selectedState = usStates.find(s => s.id === searchFilters.state);
    if (selectedState && selectedState.areaCodes.length > 1 && !searchFilters.areaCode) {
      showError('Please select an area code for this state');
      return;
    }

    // Prepare filters with area code as state value
    const filtersToSend = {
      ...searchFilters,
      state: searchFilters.areaCode || searchFilters.state
    };

    setDialogPage(1);
    setDialogLoading(true);
    await dispatch(fetchAvailablePhoneNumbers(1, 25, false, filtersToSend));
    setDialogLoading(false);
  };

  const handleResetFilters = async () => {
    const resetFilters = {
      country: 'US',
      state: '',
      areaCode: '',
      contains: ''
    };
    setSearchFilters(resetFilters);
    setDialogPage(1);
    setDialogLoading(true);
    await dispatch(fetchAvailablePhoneNumbers(1, 25, false, resetFilters));
    setDialogLoading(false);
  };

  const handleNextClick = async () => {
    const nextPage = dialogPage + 1;
    setDialogLoadingNext(true);
    setLoadingNext(true);
    
    // Prepare filters with area code as state value
    const filtersToSend = {
      ...searchFilters,
      state: searchFilters.areaCode || searchFilters.state
    };
    
    const items = await dispatch(fetchAvailablePhoneNumbers(nextPage, 25, true, filtersToSend));
    setDialogLoadingNext(false);
    setLoadingNext(false);
    if (items && items.length > 0) {
      setDialogPage(nextPage);
      requestAnimationFrame(() => {
        const el = dialogTableRef.current;
        if (el) el.scrollTop = el.scrollHeight;
      });
    }
  };

  const handleConfirmClick = async () => {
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
  };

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
        {successMessage && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage('')}>
            {successMessage}
          </Alert>
        )}
        {!user?.twilio?.phoneNumber && (
          <Box sx={{ mb: 2, p: 2, borderRadius: 2, border: '1px solid #fca5a5', bgcolor: '#fff1f2' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, color: '#111827' }}>
              First let's get a  phone number
            </Typography>
            <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mb: 1.5 }}>
              In order to make calls or send messages, you need to get a phone number.
            </Typography>
            <Button variant="contained" color="error" size="small" onClick={handleGetNumberClick}>
              Get a number
            </Button>
          </Box>
        )}
        {user?.twilio?.phoneNumber && (
          <Box sx={{ mb: 2, p: 2.5, borderRadius: 2, border: '1px solid #e5e7eb', bgcolor: '#f9fafb' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: '#111827' }}>
              Call Agent Details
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
          {/* Search Filters */}
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2} alignItems="center">
              {/* Country */}
              <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Country</InputLabel>
                  <Select
                    value={searchFilters.country}
                    onChange={(e) => setSearchFilters(prev => ({ ...prev, country: e.target.value }))}
                    label="Country"
                    MenuProps={selectMenuProps}
                  >
                    <MenuItem value="US">United States</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* State */}
              <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>State</InputLabel>
                  <Select
                    value={searchFilters.state}
                    onChange={(e) => {
                      const selectedStateId = e.target.value;
                      const selectedState = usStates.find(s => s.id === selectedStateId);
                      const singleAreaCode = selectedState?.areaCodes?.length === 1 ? selectedState.areaCodes[0] : '';
                      setSearchFilters(prev => ({ 
                        ...prev, 
                        state: selectedStateId,
                        // If only one area code exists for the state, auto-select it; otherwise reset
                        areaCode: singleAreaCode
                      }));
                    }}
                    label="State"
                    MenuProps={selectMenuProps}
                  >
                    {usStates.map((state) => (
                      <MenuItem key={state.id} value={state.id}>
                        {state.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Area Code - Only show if state has multiple area codes */}
              {searchFilters.state && usStates.find(s => s.id === searchFilters.state)?.areaCodes?.length > 1 && (
                <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Area Code</InputLabel>
                    <Select
                      value={searchFilters.areaCode}
                      onChange={(e) => setSearchFilters(prev => ({ ...prev, areaCode: e.target.value }))}
                      label="Area Code"
                      MenuProps={selectMenuProps}
                    >
                      {usStates.find(s => s.id === searchFilters.state)?.areaCodes?.map((areaCode) => (
                        <MenuItem key={areaCode} value={areaCode}>
                          {areaCode}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              )}

              {/* Contains */}
              <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
                <TextField
                  fullWidth
                  label="Search"
                  placeholder="e.g., 13156597890"
                  value={searchFilters.contains}
                  onChange={(e) => setSearchFilters(prev => ({ ...prev, contains: e.target.value }))}
                  size="small"
                />
              </Grid>

              {/* Action Buttons */}
              <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    onClick={handleSearchFilters}
                    disabled={dialogLoading}
                    size="small"
                    sx={{ flex: 1 }}
                  >
                    Search
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleResetFilters}
                    disabled={dialogLoading}
                    size="small"
                    sx={{ flex: 1 }}
                  >
                    Reset
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Phone Numbers Table */}
          <TableContainer ref={dialogTableRef} component={Paper} variant="outlined" sx={{ borderRadius: 2, maxHeight: 48 * 10 + 56, overflowY: 'auto' }}>
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>S.No</TableCell>
                <TableCell>Friendly Name</TableCell>
                <TableCell>Phone Number</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Country</TableCell>
                {/* <TableCell align="center">Voice</TableCell>
                <TableCell align="center">SMS</TableCell>
                <TableCell align="center">MMS</TableCell> */}
                <TableCell align="center">Action</TableCell>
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
                  {/* <TableCell align="center">{n?.capabilities?.voice ? 'Yes' : 'No'}</TableCell>
                  <TableCell align="center">{n?.capabilities?.sms ? 'Yes' : 'No'}</TableCell>
                  <TableCell align="center">{n?.capabilities?.mms ? 'Yes' : 'No'}</TableCell> */}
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
        {(loading && !loadingNext) || numbers.length === 0 ? null : (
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
            onClick={handleNextClick}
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
            onClick={handleConfirmClick}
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
