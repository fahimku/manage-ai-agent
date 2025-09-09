import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  FormControl,
  Select,
  MenuItem,
  Chip,
  Autocomplete,
  TextField,
  Button
} from '@mui/material';
import { Link as LinkIcon } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { changeLanguage } from '../../../redux/actions/languageActions';

// Language options with country flags (similar to ElevenLabs)
const languageOptions = [
  { code: 'EN', name: 'English', flag: '🇺🇸' },
  { code: 'AR', name: 'Arabic', flag: '🇸🇦' },
  { code: 'BG', name: 'Bulgarian', flag: '🇧🇬' },
  { code: 'ZH', name: 'Chinese', flag: '🇨🇳' },
  { code: 'HR', name: 'Croatian', flag: '🇭🇷' },
  { code: 'CS', name: 'Czech', flag: '🇨🇿' },
  { code: 'DA', name: 'Danish', flag: '🇩🇰' },
  { code: 'NL', name: 'Dutch', flag: '🇳🇱' },
  { code: 'FIL', name: 'Filipino', flag: '🇵🇭' },
  { code: 'FI', name: 'Finnish', flag: '🇫🇮' },
  { code: 'FR', name: 'French', flag: '🇫🇷' },
  { code: 'DE', name: 'German', flag: '🇩🇪' },
  { code: 'EL', name: 'Greek', flag: '🇬🇷' },
  { code: 'HI', name: 'Hindi', flag: '🇮🇳' },
  { code: 'HU', name: 'Hungarian', flag: '🇭🇺' },
  { code: 'ID', name: 'Indonesian', flag: '🇮🇩' },
  { code: 'IT', name: 'Italian', flag: '🇮🇹' },
  { code: 'JA', name: 'Japanese', flag: '🇯🇵' },
  { code: 'KO', name: 'Korean', flag: '🇰🇷' },
  { code: 'MS', name: 'Malay', flag: '🇲🇾' },
  { code: 'NO', name: 'Norwegian', flag: '🇳🇴' },
  { code: 'PL', name: 'Polish', flag: '🇵🇱' },
  { code: 'PT', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'RO', name: 'Romanian', flag: '🇷🇴' },
  { code: 'RU', name: 'Russian', flag: '🇷🇺' },
  { code: 'SK', name: 'Slovak', flag: '🇸🇰' },
  { code: 'ES', name: 'Spanish', flag: '🇪🇸' },
  { code: 'SV', name: 'Swedish', flag: '🇸🇪' },
  { code: 'TH', name: 'Thai', flag: '🇹🇭' },
  { code: 'TR', name: 'Turkish', flag: '🇹🇷' },
  { code: 'UK', name: 'Ukrainian', flag: '🇺🇦' },
  { code: 'UR', name: 'Urdu', flag: '🇵🇰' },
  { code: 'VI', name: 'Vietnamese', flag: '🇻🇳' }
];

// Special options for Additional Languages
const specialOptions = [
  { code: 'all', name: 'All', flag: '', isSpecial: true },
  { code: 'none', name: 'None', flag: '', isSpecial: true }
];

// Combined options for Additional Languages dropdown (excluding selected agent language)
const getAllLanguageOptions = (selectedAgentLanguage) => {
  const filteredLanguageOptions = languageOptions.filter(lang => lang.code !== selectedAgentLanguage);
  return [...specialOptions, ...filteredLanguageOptions];
};

function LanguageSettings() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading } = useSelector((state) => state.language);
  
  const [agentLanguage, setAgentLanguage] = useState(user?.defaultLanguage || 'EN');
  const [additionalLanguages, setAdditionalLanguages] = useState([]);

  // Initialize additional languages from user data
  useEffect(() => {
    if (user?.additionalLanguage && Array.isArray(user.additionalLanguage)) {
      const userAdditionalLanguages = user.additionalLanguage.map(langCode => 
        languageOptions.find(lang => lang.code === langCode)
      ).filter(Boolean);
      setAdditionalLanguages(userAdditionalLanguages);
    }
  }, [user]);

  // Remove agent language from additional languages when agent language changes
  useEffect(() => {
    setAdditionalLanguages(prev => 
      prev.filter(lang => lang.code !== agentLanguage)
    );
  }, [agentLanguage]);

  console.log(user,"user");

  const handleAgentLanguageChange = (event) => {
    setAgentLanguage(event.target.value);
  };

  const handleAdditionalLanguagesChange = (event, newValue) => {
    // Handle special options
    if (newValue.some(item => item.code === 'all')) {
      // If "All" is selected, select all languages except special options and agent language
      const filteredOptions = languageOptions.filter(lang => lang.code !== agentLanguage);
      setAdditionalLanguages(filteredOptions);
    } else if (newValue.some(item => item.code === 'none')) {
      // If "None" is selected, clear all selections
      setAdditionalLanguages([]);
    } else {
      // Regular selection
      setAdditionalLanguages(newValue);
    }
  };

  const handleSave = async () => {
    try {
      const languageData = {
        defaultLanguage: agentLanguage,
        additionalLanguage: additionalLanguages.map(lang => lang.code)
      };
      
      await dispatch(changeLanguage(languageData));
    } catch (error) {
      console.error('Failed to save language settings:', error);
    }
  };

  const selectedAgentLanguage = languageOptions.find(lang => lang.code === agentLanguage);

  return (
    <Box sx={{ maxWidth: 700 }}>
      {/* Agent Language Section */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <LinkIcon sx={{ mr: 1, color: '#6b7280' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827' }}>
                Agent Language
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
              Choose the default language the agent will communicate in.
            </Typography>
          </Box>
          
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <Select
              value={agentLanguage}
              onChange={handleAgentLanguageChange}
              displayEmpty
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 400,
                  },
                },
              }}
              sx={{
                '& .MuiSelect-select': {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  py: 1
                }
              }}
            >
              {languageOptions.map((language) => (
                <MenuItem key={language.code} value={language.code}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.5 }}>
                    <Box sx={{ 
                      width: '1.2rem', 
                      height: '1.2rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      borderRadius: '50%',
                      overflow: 'hidden'
                    }}>
                      <Typography sx={{ fontSize: '0.9rem', lineHeight: 1 }}>{language.flag}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 400 }}>{language.name}</Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Additional Languages Section */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Box >
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <LinkIcon sx={{ mr: 1, color: '#6b7280' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827' }}>
                Additional Languages
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>
              Specify additional languages which callers can choose from.
            </Typography>
          </Box>
          
          <Autocomplete
            multiple
            size="small"
            options={getAllLanguageOptions(agentLanguage)}
            value={additionalLanguages}
            onChange={handleAdditionalLanguagesChange}
            getOptionLabel={(option) => option.name}
            disableCloseOnSelect
            renderOption={(props, option) => {
              const isSelected = additionalLanguages.some(lang => lang.code === option.code);
              return (
                <Box component="li" {...props}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1, 
                    py: 0.5,
                    width: '100%',
                    position: 'relative'
                  }}>
                    {option.isSpecial ? (
                      <Box sx={{ width: '1.2rem', height: '1.2rem' }}></Box>
                    ) : (
                      <Box sx={{ 
                        width: '1.2rem', 
                        height: '1.2rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        borderRadius: '50%',
                        overflow: 'hidden'
                      }}>
                        <Typography sx={{ fontSize: '0.9rem', lineHeight: 1 }}>{option.flag}</Typography>
                      </Box>
                    )}
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 400, flex: 1 }}>{option.name}</Typography>
                    {isSelected && option.code !== 'none' && (
                      <Box sx={{ 
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)'
                      }}>
                        <Typography sx={{ fontSize: '0.75rem', color: '#000' }}>✓</Typography>
                      </Box>
                    )}
                  </Box>
                </Box>
              );
            }}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option.code}
                  size="small"
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {option.flag && (
                        <Typography sx={{ fontSize: '0.8rem' }}>{option.flag}</Typography>
                      )}
                      <Typography variant="caption">{option.name}</Typography>
                    </Box>
                  }
                  sx={{
                    '& .MuiChip-label': {
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5
                    }
                  }}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Add additional languages"
                sx={{
                  minWidth: 200,
                  '& .MuiOutlinedInput-root': {
                    '& .MuiAutocomplete-input': {
                      minWidth: '120px'
                    }
                  }
                }}
              />
            )}
            ListboxProps={{
              style: {
                maxHeight: 400,
                padding: '8px 0',
              },
            }}
            sx={{
              minWidth: 200
            }}
          />
        </Box>
      </Paper>

      {/* Save Button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading}
          sx={{
            color: 'white',
            px: 3,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            
          }}
        >
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </Box>
    </Box>
  );
}

export default LanguageSettings;
