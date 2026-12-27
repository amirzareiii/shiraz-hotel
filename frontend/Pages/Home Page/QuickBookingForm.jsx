import { Box, Button, Typography, Alert } from '@mui/material';
import { useState } from 'react';
import CustomImageList from './CustomImage';
import './QuickBookingForm.css';
import { useNavigate } from 'react-router-dom';

export default function QuickBookingForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    checkIn: '',
    guests: 1,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors(prev => ({ ...prev, [name]: '' }));
    setSuccess('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = 'First name is required.';
    if (!formData.lastName.trim())
      newErrors.lastName = 'Last name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = 'Invalid email format.';
    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required.';
    if (!formData.guests || formData.guests < 1)
      newErrors.guests = 'At least 1 guest is required.';
    return newErrors;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess('');
      return;
    }

    setSuccess(`Thank you ${formData.firstName}! Redirecting you...`);

    setTimeout(() => {
      navigate('/reservation-details', { state: formData });
    }, 2000);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center',
        background: 'linear-gradient(to right, #fa8453, #4f7cb8 )',
        overflow: 'auto',
        marginY: '.5rem',
        // width: '80%',
      }}
    >
      {/* Reservation Form */}
      <Box
        sx={{
          width: { xs: 400, md: 430 },
          height: 'auto',
          background: 'linear-gradient(to right, #fa8453, #4f7cb8 )',
          padding: '3rem',
          borderRadius: '15px',
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
          border: '1px solid #fa8453',
          marginY: '9rem',
          marginX: '3rem',
        }}
      >
        <h1
          style={{
            fontFamily: 'sans-serif',
            fontSize: '22px',
            marginBottom: '20px',
            color: '#fff',
            textAlign: 'center',
            marginTop: '0',
          }}
        >
          Reservation
        </h1>

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            color: '#fff',
          }}
        >
          <Typography fontFamily={'sans-serif'} color="#fff">
            First/Last Name
          </Typography>
          <div className="inputContainer">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="customInput"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="customInput"
            />
          </div>
          {errors.firstName && (
            <Alert severity="error">{errors.firstName}</Alert>
          )}
          {errors.lastName && <Alert severity="error">{errors.lastName}</Alert>}

          <Typography fontFamily={'sans-serif'} color="#fff">
            Email
          </Typography>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="emailInput"
          />
          {errors.email && <Alert severity="error">{errors.email}</Alert>}

          <Typography fontFamily={'sans-serif'} color="#fff">
            Check In
          </Typography>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            className="emailInput"
          />
          {errors.checkIn && <Alert severity="error">{errors.checkIn}</Alert>}

          <Typography fontFamily={'sans-serif'} color="#fff">
            Number Of Guests
          </Typography>
          <input
            type="number"
            name="guests"
            placeholder="Guests"
            min="1"
            value={formData.guests}
            onChange={handleChange}
            className="emailInput"
          />
          {errors.guests && <Alert severity="error">{errors.guests}</Alert>}

          <Button
            type="submit"
            sx={{
              width: '50%',
              background: 'linear-gradient(to right, #fa8453, #ff5733)',
              color: '#fff',
              fontFamily: 'sans-serif',
              padding: '14px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              marginLeft: '6.5rem',
              marginTop: '10px',
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
              },
            }}
          >
            Reserve
          </Button>
        </form>
      </Box>

      {/* Image Section */}
      <Box
        sx={{
          width: '55%',
          marginTop: '1rem',
          marginX: '1rem',
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'center',
        }}
      >
        <CustomImageList />
      </Box>
    </Box>
  );
}
