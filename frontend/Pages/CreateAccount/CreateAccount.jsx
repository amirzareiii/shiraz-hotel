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
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

const CreateAccount = () => {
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
          paddingTop: '11rem',
          paddingBottom: '8.4rem',
          width: '99vw',
        }}
      >
        <Paper
          elevation={6}
          sx={{
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '40px 30px',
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
            Create Account
          </Typography>

          <TextField
            placeholder="Full Name"
            variant="outlined"
            fullWidth
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon sx={{ color: '#4f7cb8' }} />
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
          <TextField
            placeholder="Confirm Password"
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
            Register
          </Button>

          <Typography
            variant="body2"
            align="center"
            mt={2}
            sx={{ color: '#ccc' }}
          >
            Already have an account?{' '}
            <a
              href="/login"
              style={{ color: '#fff', textDecoration: 'underline' }}
            >
              Login
            </a>
          </Typography>
        </Paper>
      </Box>

      <Footer />
    </Box>
  );
};

export default CreateAccount;
