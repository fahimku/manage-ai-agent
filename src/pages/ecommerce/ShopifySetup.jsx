import React, { useState } from 'react';
import { Card, CardContent, Typography, Stack, Button, CircularProgress } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ShopifyDialog from './ShopifyDialog';
// import { showSuccess } from '../../Components/reuse/Toast';
import { useDispatch, useSelector } from 'react-redux';
import { checkShopifyConnection } from '../../redux/actions/shopifyActions';
import useCallOnce from '../../hooks/useCallOnce';

function ShopifySetup() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const { loading, isConnected, stores } = useSelector((s) => s.shopify);

  useCallOnce('shopify/getUserDataWithStores', () => {
    dispatch(checkShopifyConnection());
  }, [dispatch]);

  const handleConnect = (payload) => {
    // TODO: call backend to save credentials
    // showSuccess('Shopify connected successfully');
    setOpen(false);
  };

  return (
    <>
      <Card variant="outlined" sx={{ borderRadius: 2, height: '100%', cursor: 'pointer', '&:hover': { boxShadow: 3 } }}>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <ShoppingBagIcon color="success" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Shopify</Typography>
            </Stack>
            {loading ? (
              <CircularProgress size={18} />
            ) : (
              <Button
                variant="outlined"
                disableRipple
                sx={{
                  borderColor: isConnected ? 'success.main' : 'error.main',
                  color: isConnected ? 'success.main' : 'error.main',
                  fontWeight: 700,
                  px: 2.5,
                  pointerEvents: 'none',
                }}
              >
                {isConnected ? 'CONNECTED' : 'NOT CONNECTED'}
              </Button>
            )}
          </Stack>
          <Typography variant="body2" sx={{ color: '#6b7280' }}>
            Connect your Shopify store using your store URL, private app access token, and app secret key.
          </Typography>

           {!loading && (
             <Button
               variant="contained"
               sx={{ mt: 2 }}
               onClick={() => setOpen(true)}
             >
               {isConnected ? 'View Connection' : 'Connect'}
             </Button>
           )}
        </CardContent>
      </Card>

      <ShopifyDialog
        open={open}
        onClose={() => setOpen(false)}
        onConnect={handleConnect}
        readOnly={isConnected}
        initialValues={isConnected && stores?.length > 0 ? stores[0] : null}
      />
    </>
  );
}

export default ShopifySetup;
