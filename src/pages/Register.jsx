import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useDispatch, useSelector } from 'react-redux';
import { signup, clearAuthError } from '../redux/actions/authActions';

const inputStyle = {
  background: '#fff',
  borderRadius: 4,
  fontSize: 15,
  color: '#111',
};
const inputSx = {
  '& .MuiInputBase-root': {
    backgroundColor: '#fff',
  },
  '& .MuiInputBase-root.Mui-focused': {
    backgroundColor: '#fff',
  },
  '& .MuiInputBase-root:hover': {
    backgroundColor: '#fff',
  },
  '& .MuiInputBase-root.Mui-disabled': {
    backgroundColor: '#f5f5f5',
  },
  '& .MuiInputBase-input': {
    backgroundColor: '#fff',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#bdbdbd',
  },
  '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#111',
  },
};

function Register() {
  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthError());
    setApiError('');
    if (localStorage.getItem('user')) {
      navigate('/dashboard');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, dispatch]);

  useEffect(() => {
    setApiError(error || '');
  }, [error]);

  const onSubmit = async (data) => {
    try {
      await dispatch(signup(data.company, data.email, data.password));
      reset();
      dispatch(clearAuthError());
      navigate('/login');
    } catch (e) {}
  };
  const password = watch('password');

  const handleNavigate = (path) => {
    reset();
    dispatch(clearAuthError());
    setApiError('');
    navigate(path);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 80% 20%, #1abc9c 0%, #111 100%), radial-gradient(circle at 20% 80%, #6c5ce7 0%, #111 100%)', backgroundBlendMode: 'screen' }}>
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.10)', padding: 32, width: 350 }}>
        <h2 style={{ fontWeight: 700, marginBottom: 22, textAlign: 'center', fontFamily: 'Inter, sans-serif', color: '#111' }}>Sign Up</h2>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div style={{ marginBottom: 14 }}>
            <TextField
              label="Company Name"
              type="text"
              fullWidth
              variant="outlined"
              size="small"
              InputProps={{ style: inputStyle }}
              sx={inputSx}
              {...register('company', { required: 'Company Name is required' })}
              error={!!errors.company}
              helperText={errors.company ? errors.company.message : ''}
            />
          </div>
          <div style={{ marginBottom: 14 }}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              variant="outlined"
              size="small"
              InputProps={{ style: inputStyle }}
              sx={inputSx}
              {...register('email', { required: 'Email is required' })}
              error={!!errors.email}
              helperText={errors.email ? errors.email.message : ''}
            />
          </div>
          <div style={{ marginBottom: 14 }}>
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              variant="outlined"
              size="small"
              InputProps={{
                style: inputStyle,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((show) => !show)} edge="end" size="small">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters long' } })}
              error={!!errors.password}
              helperText={errors.password ? errors.password.message : ''}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <TextField
              label="Confirm Password"
              type={showConfirm ? 'text' : 'password'}
              fullWidth
              variant="outlined"
              size="small"
              InputProps={{
                style: inputStyle,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirm((show) => !show)} edge="end" size="small">
                      {showConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={inputSx}
              {...register('confirmPassword', {
                required: 'Confirm Password is required',
                validate: value => value === password || 'Passwords do not match',
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword ? errors.confirmPassword.message : ''}
            />
          </div>
          <Button
            type="submit"
            fullWidth
            disabled={loading}
            variant="contained"
            sx={{ background: '#111', color: '#fff', fontWeight: 700, fontSize: 16, mb: 1, borderRadius: 2, py: 1 }}
          >
            {loading ? 'Creating...' : 'Register'}
          </Button>
          {apiError && (
            <div style={{
              background: '#fdecea',
              color: '#b71c1c',
              border: '1px solid #f5c6cb',
              borderRadius: 8,
              padding: '10px 12px',
              textAlign: 'center',
              fontWeight: 600,
              marginTop: 10,
            }}>
              {apiError}
            </div>
          )}
        </form>
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <a href="#" onClick={(e)=>{e.preventDefault(); handleNavigate('/login');}} style={{ color: '#111', fontWeight: 500, textDecoration: 'none' }}>Already have an account? Login</a>
        </div>
      </div>
    </div>
  );
}

export default Register;
