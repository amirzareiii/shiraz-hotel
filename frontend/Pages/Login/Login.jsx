import React from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
} from '@mui/material';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

const Login = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        minWidth: '99vw',
        background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header />

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '12rem',
          paddingBottom: '8rem',
          width: '99vw',
        }}
      >
        <Paper
          elevation={6}
          sx={{
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '100px 50px',
            width: '100%',
            maxWidth: 420,
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
            color: '#fff',
          }}
        >
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold', color: '#fff' }}
          >
            Welcome Back
          </Typography>

          <TextField
            placeholder="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            type="email"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon sx={{ color: '#4f7cb8' }} />
                </InputAdornment>
              ),
              sx: {
                color: '#fff',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                input: { color: '#fff' },
              },
            }}
          />
          <TextField
            placeholder="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: '#4f7cb8' }} />
                </InputAdornment>
              ),
              sx: {
                color: '#fff',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                input: { color: '#fff' },
              },
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              paddingY: 1.2,
              fontWeight: 'bold',
              fontSize: '16px',
              background: 'linear-gradient(to right, #fa8453, #ff5733)',
              borderRadius: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                color: '#fff',
              },
            }}
          >
            Login
          </Button>

          <Typography
            variant="body2"
            align="center"
            mt={2}
            sx={{ color: '#ccc' }}
          >
            Don’t have an account?{' '}
            <a
              href="/createAccount"
              style={{ color: '#fff', textDecoration: 'underline' }}
            >
              Create Account
            </a>
          </Typography>
        </Paper>
      </Box>

      <Footer />
    </Box>
  );
};

export default Login;
