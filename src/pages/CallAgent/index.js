import React, { useState } from 'react';
import Layout from '../../Components/Layout.jsx';
import { 
  Box, 
  Typography, 
  Tabs, 
  Tab, 
  Paper
} from '@mui/material';
import { 
  Storage as StorageIcon,
  Phone as PhoneIcon
} from '@mui/icons-material';
import CallAgentPlans from './components/CallAgentPlans.jsx';
import CallAgentPhoneNumber from './components/CallAgentPhoneNumber.jsx';
import api from '../../api/axios';
import { useEffect } from 'react';

// Tab Panel component
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`agent-tabpanel-${index}`}
      aria-labelledby={`agent-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function CallAgent() {
  const [tabValue, setTabValue] = useState(0);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [checkingSubscription, setCheckingSubscription] = useState(true);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  useEffect(() => {
    let isMounted = true;
    const check = async () => {
      try {
        const res = await api.get('/subscriptions/current');
        const subscription = res?.data?.data?.subscription;
        // Check if subscription exists, has a plan, and is NOT canceled at period end
        const ok = !!(
          res?.data?.success && 
          subscription?.plan?._id && 
          subscription?.cancelAtPeriodEnd !== true
        );
        if (isMounted) setHasActiveSubscription(ok);
      } catch (e) {
        if (isMounted) setHasActiveSubscription(false);
      } finally {
        if (isMounted) setCheckingSubscription(false);
      }
    };
    check();
    return () => { isMounted = false; };
  }, []);

  return (
    <Layout>
      <Box sx={{  mt: 3, px: { xs: 0, sm: 2 } }}>
        {/* Header */}
        <Box sx={{ mb: 3, px: { xs: 2, sm: 0 } }}>
          <Typography variant="h5" sx={{ 
            fontWeight: 700, 
            mb: 1,
            fontSize: { xs: '1.5rem', sm: '2rem' },
            color: '#111827'
          }}>
            Call Agent
          </Typography>
          {/* <Typography variant="body2" sx={{ 
            color: '#6b7280',
            fontSize: { xs: '14px', sm: '16px' },
            lineHeight: 1.5
          }}>
            Manage your AI agent's call agent
          </Typography> */}
        </Box>

        {/* Tabs */}
        <Paper sx={{ width: '100%', mb: 2, mx: { xs: 0, sm: 0 } }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange}
              aria-label="call agent tabs"
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: { xs: '12px', sm: '14px' },
                  minHeight: { xs: '40px', sm: '48px' },
                  px: { xs: 1, sm: 2 },
                  minWidth: { xs: 'auto', sm: 'auto' }
                },
                '& .Mui-selected': {
                  color: '#374151'
                },
                '& .MuiTabs-scrollButtons': {
                  display: { xs: 'flex', sm: 'none' }
                }
              }}
            >
              <Tab 
                icon={<StorageIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />} 
                label="Plans" 
                iconPosition="start"
              />
              <Tab 
                icon={<PhoneIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />} 
                label="Phone Number" 
                iconPosition="start"
                disabled={checkingSubscription ? true : !hasActiveSubscription}
              />
            </Tabs>
          </Box>
        </Paper>

        {/* Tab Panels */}
        <TabPanel value={tabValue} index={0}>
          <CallAgentPlans />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <CallAgentPhoneNumber />
        </TabPanel>
      </Box>
    </Layout>
  );
}

export default CallAgent;
