import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

function ResetPassword() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const onSubmit = data => {
    // handle reset password
    alert('Password has been reset!');
  };
  const password = watch('password');
  const inputStyle = {
    background: '#fff',
    borderRadius: 4,
    fontSize: 15,
    color: '#111',
  };
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 80% 20%, #1abc9c 0%, #111 100%), radial-gradient(circle at 20% 80%, #6c5ce7 0%, #111 100%)', backgroundBlendMode: 'screen' }}>
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.10)', padding: 32, width: 350 }}>
        <h2 style={{ fontWeight: 700, marginBottom: 22, textAlign: 'center', fontFamily: 'Inter, sans-serif', color: '#111' }}>Reset Password</h2>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div style={{ marginBottom: 14 }}>
            <TextField
              label="New Password"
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
              {...register('password', { required: 'New password is required' })}
              error={!!errors.password}
              helperText={errors.password ? errors.password.message : ''}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <TextField
              label="Confirm New Password"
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
              {...register('confirmPassword', {
                required: 'Confirm password is required',
                validate: value => value === password || 'Passwords do not match',
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword ? errors.confirmPassword.message : ''}
            />
          </div>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ background: '#111', color: '#fff', fontWeight: 700, fontSize: 16, mb: 1, borderRadius: 2, py: 1 }}
          >
            Reset Password
          </Button>
        </form>
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link to="/login" style={{ color: '#111', fontWeight: 500, textDecoration: 'none' }}>Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
