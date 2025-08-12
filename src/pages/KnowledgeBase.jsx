// import React, { useState, useEffect } from 'react';
// import Layout from '../Components/Layout';
// import { 
//   TextField, 
//   Button, 
//   Typography, 
//   Box,
//   Card,
//   CardContent
// } from '@mui/material';
// import { FONT_FAMILY } from '../Constant';
// import { useDispatch, useSelector } from 'react-redux';
// import { getPrompt, updatePrompt } from '../redux/actions/knowledgeBaseActions';
// import useCallOnce from '../hooks/useCallOnce';
// import { showSuccess } from '../Components/reuse/Toast';

// function KnowledgeBase() {
//   const dispatch = useDispatch();
//   const { loading, promptData, error } = useSelector((state) => state.knowledgeBase);
  
//   const [formData, setFormData] = useState({
//     firstMessage: '',
//     systemPrompt: ''
//   });

//   // Fetch prompt data when component mounts (using useCallOnce to prevent duplicate calls)
//   useCallOnce('getPrompt', () => {
//     dispatch(getPrompt());
//   }, [dispatch]);

//   // Update form data when API data is received
//   useEffect(() => {
//     if (promptData?.data) {
//       const apiData = promptData.data;
//       setFormData({
//         firstMessage: apiData.firstMessage || '',
//         systemPrompt: apiData.prompt || '' // Note: API uses 'prompt' not 'systemPrompt'
//       });
//     }
//   }, [promptData]);

//   const handleChange = (field) => (event) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: event.target.value
//     }));
//   };

//   const handleSave = async () => {
//     try {
//       const payload = {
//         prompt: formData.systemPrompt,
//         firstMessage: formData.firstMessage
//       };
      
//       const response = await dispatch(updatePrompt(payload));
      
//       if (response?.success) {
//         showSuccess(response.message || 'Knowledge base updated successfully!');
        
//         // Update form fields with the response data
//         if (response.data) {
//           setFormData({
//             firstMessage: response.data.firstMessage || '',
//             systemPrompt: response.data.prompt || ''
//           });
//         }
//       }
//     } catch (error) {
//       // Error is already handled by the action and displayed in the UI
//       console.error('Failed to update knowledge base:', error);
//     }
//   };

//     return (
//     <Layout>
//       <Box sx={{ maxWidth: 720, mt: 3, px: 2 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
//           Knowledge Base
//         </Typography>

//                          <Card elevation={3} sx={{ borderRadius: 2 }}>
//           <CardContent>
//             {error && (
//                <Box sx={{ 
//                  background: '#fdecea', 
//                  color: '#b71c1c', 
//                  border: '1px solid #f5c6cb', 
//                  borderRadius: 1, 
//                  padding: '8px 12px', 
//                  mb: 2,
//                  fontSize: '14px'
//                }}>
//                  {error}
//                </Box>
//              )}
             
//              {/* First Message Field */}
//             <Box sx={{ mb: 4 }}>
//             <Typography 
//               variant="h6" 
//               component="h2" 
//               sx={{ 
//                 fontFamily: FONT_FAMILY, 
//                 fontWeight: 700, 
//                 color: '#374151',
//                 mb: 1
//               }}
//             >
//               First message
//             </Typography>
//             <Typography 
//               variant="body2" 
//               sx={{ 
//                 color: '#6b7280', 
//                 mb: 2,
//                 fontSize: '14px'
//               }}
//             >
//               The first message the agent will say. If empty, the agent will wait for the user to start the conversation.
//             </Typography>
//                          <TextField
//                multiline
//                rows={2}
//                fullWidth
//                variant="outlined"
//                value={formData.firstMessage}
//                onChange={handleChange('firstMessage')}
//                placeholder="Enter the first message..."
//                InputProps={{
//                  style: { resize: 'both' }
//                }}
//                sx={{
//                  '& .MuiOutlinedInput-root': {
//                    backgroundColor: '#ffffff',
//                    '& fieldset': {
//                      borderColor: '#d1d5db',
//                    },
//                    '&:hover fieldset': {
//                      borderColor: '#9ca3af',
//                    },
//                    '&.Mui-focused fieldset': {
//                      borderColor: '#3b82f6',
//                    },
//                  },
//                  '& .MuiInputBase-input': {
//                    color: '#374151',
//                    fontFamily: FONT_FAMILY,
//                    fontSize: '14px',
//                  },
//                }}
//              />
//           </Box>

//           {/* System Prompt Field */}
//           <Box sx={{ mb: 4 }}>
//             <Typography 
//               variant="h6" 
//               component="h2" 
//               sx={{ 
//                 fontFamily: FONT_FAMILY, 
//                 fontWeight: 700, 
//                 color: '#374151',
//                 mb: 1
//               }}
//             >
//               System prompt
//             </Typography>
//             <Typography 
//               variant="body2" 
//               sx={{ 
//                 color: '#6b7280', 
//                 mb: 2,
//                 fontSize: '14px'
//               }}
//             >
//               The system prompt is used to determine the persona of the agent and the context of the conversation.
//             </Typography>
//                          <TextField
//                multiline
//                rows={13}
//                fullWidth
//                variant="outlined"
//                value={formData.systemPrompt}
//                onChange={handleChange('systemPrompt')}
//                placeholder="Enter the system prompt..."
//                InputProps={{
//                  style: { resize: 'both' }
//                }}
//                sx={{
//                  '& .MuiOutlinedInput-root': {
//                    backgroundColor: '#ffffff',
//                    '& fieldset': {
//                      borderColor: '#d1d5db',
//                    },
//                    '&:hover fieldset': {
//                      borderColor: '#9ca3af',
//                    },
//                    '&.Mui-focused fieldset': {
//                      borderColor: '#3b82f6',
//                    },
//                  },
//                  '& .MuiInputBase-input': {
//                    color: '#374151',
//                    fontFamily: FONT_FAMILY,
//                    fontSize: '14px',
//                  },
//                }}
//              />
//           </Box>

//                                       {/* Save Button */}
//              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
//                <Button
//                  variant="contained"
//                  onClick={handleSave}
//                  disabled={loading}
//                  sx={{ mt: 2 }}
//                >
//                  {loading ? 'Loading...' : 'Save'}
//                </Button>
//              </Box>
//           </CardContent>
//         </Card>
//       </Box>
//     </Layout>
//   );
// }

// export default KnowledgeBase;


import React from 'react';
import Layout from '../Components/Layout';
import { 
  Typography, 
  Box,
  Card,
  CardContent
} from '@mui/material';
import { FONT_FAMILY } from '../Constant';

function KnowledgeBase() {
  return (
    <Layout>
      <Box sx={{ maxWidth: 720, mt: 3, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Knowledge Base
        </Typography>

        <Card elevation={3} sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography 
              variant="body1" 
              sx={{ 
                color: '#6b7280', 
                fontSize: '16px',
                fontFamily: FONT_FAMILY
              }}
            >
              Knowledge Base features coming soon...
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}

export default KnowledgeBase;

