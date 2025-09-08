import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  ListItemText,
  Checkbox,
  Autocomplete,
  TextField,
  Link,
  Button
} from '@mui/material';
import { Link as LinkIcon } from '@mui/icons-material';

// Language options with country flags (similar to ElevenLabs)
const languageOptions = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'bg', name: 'Bulgarian', flag: '🇧🇬' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'hr', name: 'Croatian', flag: '🇭🇷' },
  { code: 'cs', name: 'Czech', flag: '🇨🇿' },
  { code: 'da', name: 'Danish', flag: '🇩🇰' },
  { code: 'nl', name: 'Dutch', flag: '🇳🇱' },
  { code: 'fil', name: 'Filipino', flag: '🇵🇭' },
  { code: 'fi', name: 'Finnish', flag: '🇫🇮' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'el', name: 'Greek', flag: '🇬🇷' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'hu', name: 'Hungarian', flag: '🇭🇺' },
  { code: 'id', name: 'Indonesian', flag: '🇮🇩' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ms', name: 'Malay', flag: '🇲🇾' },
  { code: 'no', name: 'Norwegian', flag: '🇳🇴' },
  { code: 'pl', name: 'Polish', flag: '🇵🇱' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ro', name: 'Romanian', flag: '🇷🇴' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'sk', name: 'Slovak', flag: '🇸🇰' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'sv', name: 'Swedish', flag: '🇸🇪' },
  { code: 'th', name: 'Thai', flag: '🇹🇭' },
  { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
  { code: 'uk', name: 'Ukrainian', flag: '🇺🇦' },
  { code: 'vi', name: 'Vietnamese', flag: '🇻🇳' }
];

// Special options for Additional Languages
const specialOptions = [
  { code: 'all', name: 'All', flag: '', isSpecial: true },
  { code: 'none', name: 'None', flag: '', isSpecial: true }
];

// Combined options for Additional Languages dropdown
const allLanguageOptions = [...specialOptions, ...languageOptions];

function LanguageSettings() {
  const [agentLanguage, setAgentLanguage] = useState('en');
  const [additionalLanguages, setAdditionalLanguages] = useState([]);

  const handleAgentLanguageChange = (event) => {
    setAgentLanguage(event.target.value);
  };

  const handleAdditionalLanguagesChange = (event, newValue) => {
    // Handle special options
    if (newValue.some(item => item.code === 'all')) {
      // If "All" is selected, select all languages except special options
      setAdditionalLanguages(languageOptions);
    } else if (newValue.some(item => item.code === 'none')) {
      // If "None" is selected, clear all selections
      setAdditionalLanguages([]);
    } else {
      // Regular selection
      setAdditionalLanguages(newValue);
    }
  };

  const handleSave = () => {
    // Handle save functionality
    console.log('Agent Language:', agentLanguage);
    console.log('Additional Languages:', additionalLanguages);
    // Add your save logic here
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
            options={allLanguageOptions}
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
      {/* <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            color: 'white',
            px: 3,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
           
          }}
        >
          Save
        </Button>
      </Box> */}
    </Box>
  );
}

export default LanguageSettings;
