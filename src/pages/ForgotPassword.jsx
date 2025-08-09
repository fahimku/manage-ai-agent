import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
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
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 80% 20%, #1abc9c 0%, #111 100%), radial-gradient(circle at 20% 80%, #6c5ce7 0%, #111 100%)', backgroundBlendMode: 'screen' }}>
      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.10)', padding: 32, width: 350 }}>
        <h2 style={{ fontWeight: 700, marginBottom: 22, textAlign: 'center', fontFamily: 'Inter, sans-serif', color: '#111' }}>Forgot Password</h2>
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
      </div>
    </div>
  );
}

export default ForgotPassword;
