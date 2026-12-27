import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Typography,
  Paper,
  Button,
  Grid,
  MenuItem,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';

const months = [...Array(12).keys()].map(i => String(i + 1).padStart(2, '0'));
const years = [...Array(10).keys()].map(i =>
  String(new Date().getFullYear() + i)
);

const generateCaptcha = () => {
  const chars = '123456789';
  return Array.from(
    { length: 4 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join('');
};

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('Received in payment page:', state);
  }, []);

  const handlePayment = async () => {
    if (
      !name ||
      !cardNumber ||
      !cvv ||
      !month ||
      !year ||
      captcha !== captchaInput
    ) {
      setError('Please fill all fields correctly');
      return;
    }

    const paymentData = {
      reservation_email: state?.email, // ایمیل رزرو از مراحل قبل
      card_last4: cardNumber.slice(-4),
      card_holder: name,
      paid_amount: state?.totalPrice,
    };

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/payment`,
        paymentData
      );
      const { trackingCode } = res.data;

      navigate('/confirmation', { state: { trackingCode } });
    } catch (err) {
      console.error('Payment error:', err);
      setError('An error occurred. Try again.');
    }
  };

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
          py: 10,
        }}
      >
        <Paper
          sx={{
            p: 4,
            borderRadius: 4,
            maxWidth: 600,
            width: '100%',
            boxShadow: 6,
            backgroundColor: '#ffffffdd',
          }}
        >
          <Typography variant="h5" fontWeight="bold" mb={3}>
            Payment Details
          </Typography>

          <Typography variant="subtitle1" mb={2}>
            Amount to Pay: <strong>${state?.totalPrice} USD</strong>
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Card Name"
                fullWidth
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Card Number"
                fullWidth
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Month"
                select
                fullWidth
                value={month}
                onChange={e => setMonth(e.target.value)}
              >
                {months.map(m => (
                  <MenuItem key={m} value={m}>
                    {m}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Year"
                select
                fullWidth
                value={year}
                onChange={e => setYear(e.target.value)}
              >
                {years.map(y => (
                  <MenuItem key={y} value={y}>
                    {y}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="CVV"
                fullWidth
                value={cvv}
                onChange={e => setCvv(e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Captcha" value={captcha} fullWidth disabled />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Enter Captcha"
                fullWidth
                value={captchaInput}
                onChange={e => setCaptchaInput(e.target.value)}
              />
            </Grid>
          </Grid>

          {error && (
            <Typography color="error" mt={2}>
              {error}
            </Typography>
          )}

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              background: '#fa8453',
              fontWeight: 'bold',
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
              },
            }}
            onClick={handlePayment}
          >
            Pay Now
          </Button>
        </Paper>
      </Box>
      <Footer />
    </Box>
  );
};

export default Payment;
