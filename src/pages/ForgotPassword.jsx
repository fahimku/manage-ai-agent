import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import AuthLayout from '../Components/AuthLayout';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = data => {
    // handle forgot password
    alert('Password reset link sent to: ' + data.email);
  };
  const inputStyle = {
    background: '#fff',
    borderRadius: 4,
    fontSize: 15,
    color: '#111',
  };
  return (
    <AuthLayout>
      <h2 style={{ fontWeight: 700, marginBottom: 22, textAlign: 'left', fontFamily: 'Inter, sans-serif', color: '#111' }}>Forgot Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div style={{ marginBottom: 20 }}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              variant="outlined"
              size="small"
              InputProps={{ style: inputStyle }}
              {...register('email', { required: 'Email is required' })}
              error={!!errors.email}
              helperText={errors.email ? errors.email.message : ''}
            />
          </div>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ background: '#111', color: '#fff', fontWeight: 700, fontSize: 16, mb: 1, borderRadius: 2, py: 1 }}
          >
            Send Reset Link
          </Button>
      </form>
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <Link to="/login" style={{ color: '#111', fontWeight: 500, textDecoration: 'none' }}>Back to Login</Link>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
