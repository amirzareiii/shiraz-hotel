import React from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';

const Confirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const trackingCode = state?.trackingCode || 'UNKNOWN';

  return (
    <Box>
      <Header />
      <Box
        sx={{
          minHeight: '100vh',
          minWidth: '100vw',

          background: 'linear-gradient(to right, #4f7cb8, #fa8453)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Paper
          sx={{
            p: 4,
            borderRadius: 4,
            maxWidth: 500,
            textAlign: 'center',
            backgroundColor: '#fff',
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={2}>
            🎉 Payment Successful!
          </Typography>
          <Typography variant="h6" mb={2}>
            Your tracking code:
          </Typography>
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={{ color: '#fa8453', mb: 3 }}
          >
            {trackingCode}
          </Typography>
          <Button
            variant="contained"
            sx={{
              background: '#fa8453',
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
              },
            }}
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
        </Paper>
      </Box>
      <Footer />
    </Box>
  );
};

export default Confirmation;
