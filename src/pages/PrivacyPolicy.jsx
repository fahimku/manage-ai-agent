import React from 'react';
import { 
  Box, 
  Typography, 
  Paper,
  Container,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import { 
  FiberManualRecord as BulletIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

function PrivacyPolicy() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('token');

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Only show Back button if user is not logged in */}
        {!isLoggedIn ? (
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center',
              cursor: 'pointer',
              color: '#6b7280',
              '&:hover': { color: '#374151' }
            }}
            onClick={handleBack}
          >
            <ArrowBackIcon sx={{ mr: 1, fontSize: 20 }} />
            <Typography variant="body2">Back</Typography>
          </Box>
        ) : (
          <Box sx={{ width: '80px' }} />
        )}
        
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700, 
            color: '#111827',
            flex: 1,
            textAlign: 'center'
          }}
        >
          Privacy Policy
        </Typography>
        
        {/* Empty div to balance the layout */}
        <Box sx={{ width: '80px' }} />
      </Box>

      {/* Content */}
      <Paper sx={{ p: { xs: 3, md: 4 }, boxShadow: 'none', border: '1px solid #e5e7eb' }}>
        
                 {/* Header */}
         <Box sx={{ mb: 4, textAlign: 'left', pb: 3, borderBottom: '2px solid #e5e7eb' }}>
           {/* <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 2 }}>
             Privacy Policy
           </Typography> */}
           <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600 }}>
             Effective Date: 25th August 2025
           </Typography>
         </Box>

         {/* 1. Introduction */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             1. Introduction
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
              <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena</Box> ("we," "our," or "us") is a product of <Box component="span" sx={{ fontWeight: 'bold' }}>KonnectBio Inc.</Box>, headquartered at 121 Varick Street, 4th Floor, New York, NY 10013, USA.
            </Typography>
            <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
              This Privacy Policy explains how we collect, use, disclose, and protect personal information when you install and use the <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena Shopify App</Box> ("<Box component="span" sx={{ fontWeight: 'bold' }}>App</Box>") and when you access the <Box component="span" sx={{ fontWeight: 'bold' }}>manage.agentzena.ai portal</Box> ("<Box component="span" sx={{ fontWeight: 'bold' }}>Portal</Box>").
            </Typography>
            <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6 }}>
              By installing the <Box component="span" sx={{ fontWeight: 'bold' }}>App</Box>, connecting it to your <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify store</Box>, or using the <Box component="span" sx={{ fontWeight: 'bold' }}>Portal</Box>, you agree to this Privacy Policy.
            </Typography>
         </Box>

                 {/* 2. Information We Collect */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             2. Information We Collect
           </Typography>
           
           <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 1, mt: 2 }}>
             2.1 From Merchants (Brands)
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             When you install <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena</Box> from the <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify App Store</Box>, we collect:
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify account details</Box>: store name, store domain, contact email, owner name, and Shopify account ID.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Authentication tokens</Box>: provided by Shopify to enable integration.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Subscription and billing information</Box>: plan details, payment status, and billing contact info.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Bot configuration settings</Box>: preferences you set in the <Box component="span" sx={{ fontWeight: 'bold' }}>Portal</Box> for <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena behavior</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>

           <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 1, mt: 3 }}>
             2.2 From Customers of the Merchant
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             When a customer interacts with <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena</Box> on your store, we may process:
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Order-related data</Box>: order number, purchase history, delivery status, and returns information (via <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify API</Box>).
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Customer contact details</Box>: name, email, phone (if provided for order lookup).
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Chat transcripts</Box>: conversation content between the customer and the <Box component="span" sx={{ fontWeight: 'bold' }}>bot</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Browsing behavior</Box> (optional): product views and cart status, if enabled by the merchant.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>

           <Typography variant="h6" sx={{ fontWeight: 600, color: '#374151', mb: 1, mt: 3 }}>
             2.3 Automatically Collected Data
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Technical information</Box>: IP address, browser type, device type, operating system.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Usage analytics</Box>: timestamps, interaction counts, feature usage within the <Box component="span" sx={{ fontWeight: 'bold' }}>Portal</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>
         </Box>

                 {/* 3. How We Use the Information */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             3. How We Use the Information
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             We use collected data to:
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Provide and operate the <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena bot</Box> for your <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify store</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary="Resolve customer order inquiries and provide shopping assistance."
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Configure and improve <Box component="span" sx={{ fontWeight: 'bold' }}>bot performance</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Authenticate and manage merchant accounts in the <Box component="span" sx={{ fontWeight: 'bold' }}>Portal</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Process <Box component="span" sx={{ fontWeight: 'bold' }}>payments</Box> and manage <Box component="span" sx={{ fontWeight: 'bold' }}>subscriptions</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Monitor and analyze <Box component="span" sx={{ fontWeight: 'bold' }}>usage</Box> to improve services.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Communicate <Box component="span" sx={{ fontWeight: 'bold' }}>service updates</Box>, <Box component="span" sx={{ fontWeight: 'bold' }}>security alerts</Box>, and <Box component="span" sx={{ fontWeight: 'bold' }}>support messages</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>
         </Box>

                 {/* 4. How We Share the Information */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             4. How We Share the Information
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             We do not sell <Box component="span" sx={{ fontWeight: 'bold' }}>personal information</Box>. We may share data with:
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Service providers</Box>: hosting, payment processing, analytics, and customer support tools under confidentiality agreements.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Shopify</Box>: as required by their <Box component="span" sx={{ fontWeight: 'bold' }}>API data-sharing rules</Box> and <Box component="span" sx={{ fontWeight: 'bold' }}>App Store terms</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Legal authorities</Box>: if required by law, regulation, or legal process.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Business transfers</Box>: if <Box component="span" sx={{ fontWeight: 'bold' }}>KonnectBio Inc.</Box> undergoes a merger, acquisition, or sale of assets.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>
         </Box>

                 {/* 5. Data Retention */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             5. Data Retention
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Merchant account data</Box> is retained for as long as your <Box component="span" sx={{ fontWeight: 'bold' }}>subscription</Box> is active, plus 90 days for account closure handling.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Customer order data</Box> is retained only as long as needed to resolve their inquiry, and no longer than 180 days, unless the merchant explicitly configures a longer retention period.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Chat transcripts</Box> may be stored for training and quality purposes if merchant settings allow, otherwise they are auto-deleted after 90 days.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>
         </Box>

                 {/* 6. Data Security */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             6. Data Security
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             We implement industry-standard security measures including <Box component="span" sx={{ fontWeight: 'bold' }}>encryption in transit</Box> (<Box component="span" sx={{ fontWeight: 'bold' }}>TLS 1.2+</Box>) and <Box component="span" sx={{ fontWeight: 'bold' }}>at rest</Box> (<Box component="span" sx={{ fontWeight: 'bold' }}>AES-256</Box>), <Box component="span" sx={{ fontWeight: 'bold' }}>role-based access control</Box>, and <Box component="span" sx={{ fontWeight: 'bold' }}>continuous monitoring</Box>.
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6 }}>
             No method of transmission or storage is 100% secure, but we strive to protect all data against <Box component="span" sx={{ fontWeight: 'bold' }}>unauthorized access</Box>, <Box component="span" sx={{ fontWeight: 'bold' }}>alteration</Box>, or <Box component="span" sx={{ fontWeight: 'bold' }}>destruction</Box>.
           </Typography>
         </Box>

                 {/* 7. Your Rights */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             7. Your Rights
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mb: 2 }}>
             Depending on your location, you may have the right to:
           </Typography>
           <List dense sx={{ pl: 2 }}>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     <Box component="span" sx={{ fontWeight: 'bold' }}>Access</Box>, <Box component="span" sx={{ fontWeight: 'bold' }}>correct</Box>, or <Box component="span" sx={{ fontWeight: 'bold' }}>delete</Box> your <Box component="span" sx={{ fontWeight: 'bold' }}>personal information</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Opt out of certain <Box component="span" sx={{ fontWeight: 'bold' }}>data processing activities</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Request <Box component="span" sx={{ fontWeight: 'bold' }}>data portability</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
             <ListItem sx={{ py: 0.5 }}>
               <ListItemIcon sx={{ minWidth: 20 }}>
                 <BulletIcon sx={{ fontSize: 8, color: '#6b7280' }} />
               </ListItemIcon>
               <ListItemText 
                 primary={
                   <Box>
                     Lodge a complaint with a <Box component="span" sx={{ fontWeight: 'bold' }}>data protection authority</Box>.
                   </Box>
                 }
                 sx={{ '& .MuiListItemText-primary': { color: '#374151', fontSize: '14px' } }}
               />
             </ListItem>
           </List>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6, mt: 2 }}>
             Requests can be sent to <Box component="span" sx={{ fontWeight: 'bold' }}>admin@konnect.bio</Box>.
           </Typography>
         </Box>

         {/* 8. International Data Transfers */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             8. International Data Transfers
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6 }}>
             <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena</Box> operates from the <Box component="span" sx={{ fontWeight: 'bold' }}>United States</Box> but may process data using <Box component="span" sx={{ fontWeight: 'bold' }}>service providers</Box> in other countries. We use appropriate safeguards, such as <Box component="span" sx={{ fontWeight: 'bold' }}>Standard Contractual Clauses</Box>, when transferring <Box component="span" sx={{ fontWeight: 'bold' }}>personal data</Box> internationally.
           </Typography>
         </Box>

         {/* 9. Use by Children */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             9. Use by Children
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6 }}>
             <Box component="span" sx={{ fontWeight: 'bold' }}>AgentZena</Box> is not intended for children under 16, and we do not knowingly collect <Box component="span" sx={{ fontWeight: 'bold' }}>personal data</Box> from minors.
           </Typography>
         </Box>

         {/* 10. Changes to This Policy */}
         <Box sx={{ mb: 4 }}>
           <Typography variant="h5" sx={{ fontWeight: 600, color: '#111827', mb: 2 }}>
             10. Changes to This Policy
           </Typography>
           <Typography variant="body1" sx={{ color: '#374151', lineHeight: 1.6 }}>
             We may update this <Box component="span" sx={{ fontWeight: 'bold' }}>Privacy Policy</Box> from time to time. Updates will be posted at <Box component="span" sx={{ fontWeight: 'bold' }}>manage.agentzena.ai/privacy</Box> with a new "<Box component="span" sx={{ fontWeight: 'bold' }}>Effective Date</Box>."
           </Typography>
         </Box>

      </Paper>
    </Container>
  );
}

export default PrivacyPolicy;
