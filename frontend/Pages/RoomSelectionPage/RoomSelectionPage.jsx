import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import axios from 'axios';

const roomTypes = [
  { type: 'Single Room', price: 50, image: '/images/single-room.jpg' },
  { type: 'Double Room', price: 80, image: '/images/double-room.jpg' },
  { type: 'Triple Room', price: 110, image: '/images/triple-room.jpg' },
  { type: 'Suite', price: 150, image: '/images/suite.jpg' },
];

const mealOptions = [
  { label: 'Without Meal', extra: 0, icon: '🍽️' },
  { label: 'With Breakfast', extra: 10, icon: '🥐' },
  { label: 'Half Board', extra: 20, icon: '🍴' },
  { label: 'Full Board', extra: 35, icon: '🥗' },
];

const RoomSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reservationData = location.state;

  const [selectedRoom, setSelectedRoom] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(1);

  useEffect(() => {
    if (
      !reservationData ||
      !reservationData.checkIn ||
      !reservationData.checkOut
    ) {
      return;
    }

    const inDate = new Date(reservationData.checkIn);
    const outDate = new Date(reservationData.checkOut);
    const diffTime = Math.abs(outDate - inDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setNights(diffDays);
  }, [reservationData]);

  useEffect(() => {
    const room = roomTypes.find(r => r.type === selectedRoom);
    const meal = mealOptions.find(m => m.label === selectedMeal);

    if (room && meal) {
      const total = (room.price + meal.extra) * nights;
      setTotalPrice(total);
    }
  }, [selectedRoom, selectedMeal, nights]);

  const handleSubmit = async () => {
    if (!selectedRoom || !selectedMeal) return;

    const finalData = {
      ...reservationData,
      roomType: selectedRoom,
      mealOption: selectedMeal,
      nights,
      totalPrice,
    };

    console.log('DATA TO SEND:', finalData);

    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/reserve`, finalData);
      navigate('/payment', { state: finalData });
    } catch (err) {
      console.error('❌ Error saving reservation:', err);
    }
  };

  return (
    <Box>
      <Header />
      <Box
        sx={{
          minHeight: '100vh',
          minWidth: '100vw',
          background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: 16,
        }}
      >
        <Paper
          sx={{
            padding: 4,
            borderRadius: 3,
            maxWidth: 1000,
            width: '100%',
            backgroundColor: '#fff',
            boxShadow: 3,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
            Select Your Room & Meal Option
          </Typography>

          {/* Room Type Selection */}
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  boxShadow: 3,
                  borderRadius: 2,
                  '&:hover': { transform: 'scale(1.05)' },
                  transition: 'transform 0.3s ease-in-out',
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Choose a Room
                  </Typography>
                  <RadioGroup
                    value={selectedRoom}
                    onChange={e => setSelectedRoom(e.target.value)}
                  >
                    {roomTypes.map(room => (
                      <FormControlLabel
                        key={room.type}
                        value={room.type}
                        control={<Radio />}
                        label={`${room.type} - $${room.price}/night`}
                      />
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </Grid>

            {/* Meal Option Selection */}
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  boxShadow: 3,
                  borderRadius: 2,
                  '&:hover': { transform: 'scale(1.05)' },
                  transition: 'transform 0.3s ease-in-out',
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Choose a Meal Option
                  </Typography>
                  <RadioGroup
                    value={selectedMeal}
                    onChange={e => setSelectedMeal(e.target.value)}
                  >
                    {mealOptions.map(meal => (
                      <FormControlLabel
                        key={meal.label}
                        value={meal.label}
                        control={<Radio />}
                        label={`${meal.icon} ${meal.label} ${
                          meal.extra ? `(+ $${meal.extra})` : ''
                        }`}
                      />
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Nights Selection */}
          <Card
            sx={{
              boxShadow: 3,
              borderRadius: 2,
              marginTop: 4,
              '&:hover': { transform: 'scale(1.05)' },
              transition: 'transform 0.3s ease-in-out',
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Number of Nights
              </Typography>
              <TextField
                type="number"
                value={nights}
                onChange={e => setNights(Number(e.target.value))}
                fullWidth
                min={1}
                sx={{ mb: 3 }}
              />
            </CardContent>
          </Card>

          {/* Summary */}
          {selectedRoom && selectedMeal && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6">
                Nights: <strong>{nights}</strong>
              </Typography>
              <Typography variant="h6">
                Total Price: <strong>${totalPrice} USD</strong>
              </Typography>
            </Box>
          )}

          {/* Submit Button */}
          <Button
            variant="contained"
            sx={{
              mt: 4,
              background: '#fa8453',
              fontWeight: 'bold',
              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
              },
            }}
            onClick={handleSubmit}
            disabled={!selectedRoom || !selectedMeal}
          >
            Proceed to Payment
          </Button>
        </Paper>
      </Box>
      <Footer />
    </Box>
  );
};

export default RoomSelection;
