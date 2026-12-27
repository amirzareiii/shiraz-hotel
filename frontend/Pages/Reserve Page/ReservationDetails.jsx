import React, { useState } from 'react';
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  Alert,
  Grid,
  Paper,
  ListSubheader,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';

const ReservationDetailsForm = () => {
  const location = useLocation();
  const previousData = location.state || {};
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    idNumber: '',
    phoneNumber: '',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.idNumber.trim())
      newErrors.idNumber = 'ID Number is required.';
    return newErrors;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    const combinedData = {
      ...previousData,
      ...formData,
    };

    setSuccess('Redirecting to room selection...');
    setTimeout(() => {
      navigate('/select-room', { state: combinedData });
    }, 1500);
  };

  return (
    <Box>
      <Header />
      <Box
        sx={{
          height: '100vh', // گرفتن ارتفاع کامل صفحه
          width: '100vw',

          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(to right, #fa8453, #4f7cb8)', // پس‌زمینه صفحه
          marginTop: '40px',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 420, // عرض فرم محدود به 420px
            p: 3,
            borderRadius: 2,
            boxShadow: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}
          >
            Complete Reservation Info
          </Typography>
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}
          {/* Display previous form data (read-only) in a separate card */}
          <Paper
            sx={{
              padding: 2,
              marginBottom: 2,
              borderRadius: 2,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#333',
            }}
          >
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
              Reservation Information
            </Typography>

            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  label="First Name"
                  value={previousData.firstName || ''}
                  InputProps={{ readOnly: true }}
                  variant="filled"
                  fullWidth
                  sx={{ background: '#f0f0f0', borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Last Name"
                  value={previousData.lastName || ''}
                  InputProps={{ readOnly: true }}
                  variant="filled"
                  fullWidth
                  sx={{ background: '#f0f0f0', borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Guests"
                  value={previousData.guests || ''}
                  InputProps={{ readOnly: true }}
                  variant="filled"
                  fullWidth
                  sx={{ background: '#f0f0f0', borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Check-in Date"
                  value={previousData.checkIn || ''}
                  InputProps={{ readOnly: true }}
                  variant="filled"
                  fullWidth
                  sx={{ background: '#f0f0f0', borderRadius: 2 }}
                />
              </Grid>
            </Grid>
          </Paper>
          {/* Reservation Details Form */}
          <TextField
            label="ID/Passport Number"
            name="idNumber"
            value={formData.idNumber}
            onChange={handleChange}
            error={!!errors.idNumber}
            helperText={errors.idNumber}
            variant="filled"
            fullWidth
            sx={{ mb: 2 }}
          />
          <TextField
            label="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
            variant="filled"
            fullWidth
            sx={{ mb: 4 }}
          />
          <Button
            type="submit"
            onClick={handleSubmit}
            sx={{
              background: 'linear-gradient(to right, #fa8453, #ff5733)',
              color: '#fff',
              fontSize: '16px',
              py: 1.5,
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                color: '#fff',
              },
              fontWeight: 'bold',
              width: '100%',
            }}
          >
            Next Step
          </Button>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default ReservationDetailsForm;
