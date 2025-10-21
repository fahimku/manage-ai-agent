import React, { useState } from 'react';
import Layout from '../../../Components/Layout';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Switch,
  FormControlLabel,
  Chip,
  CircularProgress,
  Grid,
  Divider,
  Alert,
  Paper,
  IconButton
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import api from '../../../api/axios';
import { showError, showSuccess } from '../../../Components/reuse/Toast';
import useCallOnce from '../../../hooks/useCallOnce';
import { validateToken } from '../../../redux/actions/validateAction';
import { cancelPlan } from '../../../redux/actions/callAgentActions';
import CancelPlanConfirmationDialog from './CancelPlanConfirmationDialog';

function CallAgentPlans() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { cancelingPlan } = useSelector((state) => state.callAgent);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isYearly, setIsYearly] = useState(false);
  const [urlMessage, setUrlMessage] = useState(null);
  const [currentPlanId, setCurrentPlanId] = useState(null);
  const [subscriptionId, setSubscriptionId] = useState(null);
  const [checkingSubscription, setCheckingSubscription] = useState(false);
  const [updatingPlanId, setUpdatingPlanId] = useState(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [planToCancel, setPlanToCancel] = useState(null);
  const [showUpgradeView, setShowUpgradeView] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState(null);

  useCallOnce('callagent/fetchPlans', () => { fetchPlans(); return undefined; }, []);
  useCallOnce('callagent/handleUrl', () => { handleUrlParameters(); return undefined; }, []);
  useCallOnce('callagent/fetchCurrentSubscription', () => { fetchCurrentSubscription(); return undefined; }, []);
  useCallOnce('callagent/checkSubscriptionAtRoot', () => {
    dispatch(validateToken());
  });

  const handleUrlParameters = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const cancel = urlParams.get('cancel');
    
    if (success === 'true') {
      setUrlMessage({ type: 'success', text: 'Payment successful! Your subscription has been activated.' });
      showSuccess('Payment successful! Your subscription has been activated.');
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (cancel === 'true') {
      setUrlMessage({ type: 'warning', text: 'Payment was cancelled. You can try again anytime.' });
      showError('Payment was cancelled. You can try again anytime.');
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  };

  const fetchCurrentSubscription = async () => {
    try {
      setCheckingSubscription(true);
      const response = await api.get('/subscriptions/current');
      if (response?.data?.success && response?.data?.data?.subscription?.plan?._id) {
        const subscription = response.data.data.subscription;
        // Store the full subscription data
        setCurrentSubscription(subscription);
        // If subscription is canceled at period end, reset to no plan
        if (subscription.cancelAtPeriodEnd === true) {
          setCurrentPlanId(null);
          setSubscriptionId(null);
        } else {
          setCurrentPlanId(subscription.plan._id);
          setSubscriptionId(subscription.stripeSubscriptionId);
        }
      } else {
        setCurrentPlanId(null);
        setSubscriptionId(null);
        setCurrentSubscription(null);
      }
    } catch (error) {
      // No active subscription or API error; treat as no plan
      setCurrentPlanId(null);
      setSubscriptionId(null);
      setCurrentSubscription(null);
    } finally {
      setCheckingSubscription(false);
    }
  };

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await api.get('/subscriptions/plans');
      if (response.data.success) {
        setPlans(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch plans:', error);
      showError('Failed to load subscription plans');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return (price / 100).toFixed(2);
  };

  const getPlanTier = (name) => {
    if (name.toLowerCase().includes('starter')) return 'Starter';
    if (name.toLowerCase().includes('professional')) return 'Professional';
    if (name.toLowerCase().includes('scale')) return 'Scale';
    if (name.toLowerCase().includes('enterprise')) return 'Enterprise';
    if (name.toLowerCase().includes('pro')) return 'Pro';
    return name;
  };

  const getFilteredPlans = () => {
    const interval = isYearly ? 'year' : 'month';
    return plans.filter(plan => plan.interval === interval).sort((a, b) => a.sortOrder - b.sortOrder);
  };

  const getMostPopularPlan = (filteredPlans) => {
    return filteredPlans.find(plan => plan.metadata?.popular);
  };

  const handleSelectPlan = async (plan) => {
    try {
      // If user already has an active subscription, update the plan instead of going to checkout
    //   if (subscriptionId) {
    //     if (currentPlanId === plan._id) return; // already on this plan
    //     setUpdatingPlanId(plan._id);
    //     const res = await api.post(`/subscriptions/${subscriptionId}/update`, {
    //       newPlanId: plan._id,
    //       prorate: true
    //     });
    //     setUpdatingPlanId(null);
    //     if (res?.data?.success) {
    //       showSuccess('Plan updated successfully');
    //       setCurrentPlanId(plan._id);
    //     } else {
    //       showError(res?.data?.message || 'Failed to update plan');
    //     }
    //   } else {
        const successUrl = `https://managedev.agentzena.ai/call-agent?success=true`;
        const cancelUrl = `https://managedev.agentzena.ai/call-agent?cancel=true`;
        const response = await api.post('/subscriptions/create-checkout', {
          planId: plan._id,
          successUrl: successUrl,
          cancelUrl: cancelUrl
        });
        if (response.data.success && response.data.data?.url) {
          window.location.href = response.data.data.url;
        } else {
          showError('Failed to create checkout session');
        }
    //   }
    } catch (error) {
      console.error('Checkout error:', error);
      const message = error?.response?.data?.message || 'Failed to create checkout session';
      showError(message);
    }
  };

  const handleCancelPlan = (plan) => {
    setPlanToCancel(plan);
    setShowCancelDialog(true);
  };

  const handleConfirmCancelPlan = async () => {
    if (!planToCancel) return;
    
    try {
      const result = await dispatch(cancelPlan(planToCancel._id));
      
      if (result.success) {
        showSuccess(result?.data?.message || 'Plan cancellation scheduled successfully');
        setShowCancelDialog(false);
        setPlanToCancel(null);
        
        // Refresh subscription data
        await fetchCurrentSubscription();
        dispatch(validateToken());
      } else {
        showError(result.error || 'Failed to cancel plan');
      }
    } catch (error) {
      console.error('Cancel plan error:', error);
      showError(error?.response?.data?.message || 'Failed to cancel plan');
    }
  };

  const handleCloseCancelDialog = () => {
    setShowCancelDialog(false);
    setPlanToCancel(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });
  };

  const filteredPlans = getFilteredPlans();
  const popularPlan = getMostPopularPlan(filteredPlans);

  // Render package details view
  const renderPackageDetails = () => {
    if (!currentSubscription || !currentSubscription.plan) return null;

    const plan = currentSubscription.plan;
    const planName = getPlanTier(plan.name);

    return (
      <Box sx={{ mt: 3, px: 2, maxWidth: 600, }}>
        {/* Back Button */}
        {showUpgradeView && (
          <Box sx={{ mb: 3 }}>
            <IconButton 
              onClick={() => setShowUpgradeView(false)}
              sx={{ 
                color: '#1f2937',
                '&:hover': { bgcolor: '#f3f4f6' }
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          </Box>
        )}

        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#111827' }}>
          Plan
        </Typography>

        <Paper sx={{ p: 3, border: '1px solid #e5e7eb', borderRadius: 2, boxShadow: 'none' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#6b7280' }}>
              Current Plan
            </Typography>
            <Chip
              label={currentSubscription.status}
              size="small"
              sx={{
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontWeight: 600,
                textTransform: 'capitalize'
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Name</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>{planName}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Price</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                ${formatPrice(plan.price)} / {plan.interval}ly
              </Typography>
            </Box>

            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Date</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                {formatDate(currentSubscription.createdAt)}
              </Typography>
            </Box> */}

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Conversations</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                {plan.maxConversations || '-'}
              </Typography>
            </Box>

            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Cost per call</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                ${plan.maxConversations ? (plan.price / 100 / plan.maxConversations).toFixed(2) : '-'}
              </Typography>
            </Box> */}

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Current Period Start</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                {formatDate(currentSubscription.currentPeriodStart)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Current Period End</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                {formatDate(currentSubscription.currentPeriodEnd)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: '#6b7280' }}>Next Billing Date</Typography>
              <Typography sx={{ fontWeight: 600, color: '#111827' }}>
                {formatDate(currentSubscription.nextBillingDate)}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            fullWidth
            onClick={() => setShowUpgradeView(true)}
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              borderRadius: 1,
              bgcolor: '#1f2937',
              color: 'white',
              '&:hover': {
                bgcolor: '#374151'
              }
            }}
          >
            Upgrade
          </Button>
        </Paper>
      </Box>
    );
  };

  if (loading || checkingSubscription) {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
          <CircularProgress />
        </Box>
    );
  }

  // Show package details if user has active subscription and not in upgrade view
  if (currentPlanId && !showUpgradeView) {
    return renderPackageDetails();
  }

  return (
      <Box sx={{ mt: 3, px: 2, maxWidth: 1600, mx: 'auto' }}>
        {/* Back Button for Upgrade View */}
        {showUpgradeView && (
          <Box sx={{ mb: 3 }}>
            <IconButton 
              onClick={() => setShowUpgradeView(false)}
              sx={{ 
                color: '#1f2937',
                '&:hover': { bgcolor: '#f3f4f6' }
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          </Box>
        )}
        
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#1f2937' }}>
            Choose the plan that fits your growth
          </Typography>
          
          {/* URL Message Alert */}
          {urlMessage && (
            <Alert 
              severity={urlMessage.type} 
              sx={{ 
                mb: 3, 
                maxWidth: 600, 
                mx: 'auto',
                '& .MuiAlert-message': {
                  width: '100%',
                  textAlign: 'center'
                }
              }}
              onClose={() => setUrlMessage(null)}
            >
              {urlMessage.text}
            </Alert>
          )}
          
          {/* Toggle Switch */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', borderRadius: 3, overflow: 'hidden', border: '1px solid #e5e7eb', padding: '10px' }}>
              <Button
                variant={!isYearly ? 'contained' : 'text'}
                onClick={() => setIsYearly(false)}
                sx={{
                  borderTopRightRadius: 10,
                  borderBottomRightRadius: 10,
                  px: 3,
                  py: 1,
                  bgcolor: !isYearly ? '#1f2937' : 'transparent',
                  color: !isYearly ? 'white' : '#6b7280',
                  fontWeight: 600,
                  textTransform: 'none',
                  minWidth: 100,
                  '&:hover': {
                    bgcolor: !isYearly ? '#374151' : '#f3f4f6'
                  }
                }}
              >
                Monthly
              </Button>
              <Button
                variant={isYearly ? 'contained' : 'text'}
                onClick={() => setIsYearly(true)}
                sx={{
                    borderTopLeftRadius: 10,
                    borderBottomLeftRadius: 10,
                  px: 3,
                  py: 1,
                  bgcolor: isYearly ? '#1f2937' : 'transparent',
                  color: isYearly ? 'white' : '#6b7280',
                  fontWeight: 600,
                  textTransform: 'none',
                  minWidth: 100,
                  '&:hover': {
                    bgcolor: isYearly ? '#374151' : '#f3f4f6'
                  }
                }}
              >
                Yearly
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Pricing Cards */}
        <Grid container spacing={3} justifyContent="center">
          {filteredPlans.map((plan, index) => {
            const isPopular = plan.metadata?.popular;
            const isStarter = plan.metadata?.tier === 'starter';
            const planTier = getPlanTier(plan.name);
            
            return (
              <Grid item xs={12} sm={6} md={3} key={plan._id}>
                <Card
                  sx={{
                    height: '100%',
                    position: 'relative',
                    borderRadius: 2,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    bgcolor: isStarter ? '#1f2937' : 'white',
                    color: isStarter ? 'white' : '#1f2937',
                    border: isPopular && !isStarter ? '2px solid #10b981' : '1px solid #e5e7eb',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                    }
                  }}
                >
                  {/* Popular Badge */}
                  {isPopular && !isStarter && (
                    <Chip
                      label="Most Popular"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        bgcolor: '#10b981',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        height: 20,
                        zIndex: 1,
                        '& .MuiChip-label': {
                          px: 1.5,
                          fontSize: '0.7rem'
                        }
                      }}
                    />
                  )}

                  <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {/* Plan Name */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        mt: 1,
                        mb: 2,
                        color: isStarter ? 'white' : '#1f2937'
                      }}
                    >
                      {planTier}
                    </Typography>

                    {/* Price */}
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="h3"
                        sx={{
                          fontWeight: 700,
                          fontSize: '2.5rem',
                          lineHeight: 1,
                          color: isStarter ? 'white' : '#1f2937'
                        }}
                      >
                        ${formatPrice(plan.price)}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: isStarter ? '#d1d5db' : '#6b7280',
                          fontWeight: 500
                        }}
                      >
                        per {plan.interval}
                      </Typography>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ mb: 2, bgcolor: isStarter ? '#374151' : '#e5e7eb' }} />

                    {/* Features */}
                    <Box sx={{ flex: 1, mb: 3 }}>
                      {plan.features.map((feature, featureIndex) => (
                        <Box key={featureIndex} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              bgcolor: isStarter ? '#10b981' : '#10b981',
                              mr: 1.5,
                              flexShrink: 0
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              color: isStarter ? '#e5e7eb' : '#6b7280',
                              fontSize: '0.875rem'
                            }}
                          >
                            {feature}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Select / Change / Current Buttons */}
                    {currentPlanId === plan._id ? (
                      <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
                        <Box
                          component="div"
                          sx={{
                            py: 1,
                            px: 2,
                            textAlign: 'center',
                            fontWeight: 600,
                            textTransform: 'none',
                            fontSize: '0.95rem',
                            borderRadius: 1,
                            bgcolor: '#1f2937',
                            color: 'white',
                            border: '1px solid white',
                            cursor: 'default',
                            userSelect: 'none',
                            whiteSpace: 'nowrap',
                            flex: 1
                          }}
                        >
                          Selected Plan
                        </Box>
                        <Button
                          variant="contained"
                          fullWidth
                          disabled={cancelingPlan}
                          sx={{
                            py: 1,
                            fontWeight: 700,
                            textTransform: 'none',
                            fontSize: '0.95rem',
                            borderRadius: 1,
                            bgcolor: '#dc2626', borderColor: '#dc2626',
                            color: 'white',
                            '&:hover': { bgcolor: '#b91c1c' },
                            '&:disabled': { bgcolor: '#9ca3af' },
                            whiteSpace: 'nowrap',
                            flex: 1
                          }}
                          onClick={() => handleCancelPlan(plan)}
                        >
                          {cancelingPlan ? 'Canceling...' : 'Cancel Plan'}
                        </Button>
                      </Box>
                    ) : (
                      <Button
                        variant={subscriptionId ? (isStarter ? 'outlined' : 'contained') : (isStarter ? 'outlined' : 'contained')}
                        fullWidth
                        disabled={checkingSubscription || updatingPlanId === plan._id}
                        onClick={() => handleSelectPlan(plan)}
                        sx={{
                          py: 1.5,
                          fontWeight: 600,
                          textTransform: 'none',
                          fontSize: '1rem',
                          borderRadius: 1,
                          bgcolor: isStarter ? 'transparent' : '#1f2937',
                          color: isStarter ? 'white' : 'white',
                          borderColor: isStarter ? 'white' : 'transparent',
                          '&:hover': {
                            bgcolor: isStarter ? 'white' : '#374151',
                            color: isStarter ? '#1f2937' : 'white',
                            borderColor: isStarter ? 'white' : 'transparent'
                          }
                        }}
                      >
                        {subscriptionId ? `Change to ${planTier}` : `Select ${planTier}`}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Cancel Plan Confirmation Dialog */}
        <CancelPlanConfirmationDialog
          open={showCancelDialog}
          onClose={handleCloseCancelDialog}
          planName={planToCancel ? getPlanTier(planToCancel.name) : ''}
          isCanceling={cancelingPlan}
          onConfirm={handleConfirmCancelPlan}
        />
      </Box>
  );
}

export default CallAgentPlans;
