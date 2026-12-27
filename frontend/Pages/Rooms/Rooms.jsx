import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';

const roomData = [
  {
    type: 'Single',
    title: 'Single Room',
    price: 50,
    img: '/images/rooms3.jpg',
    desc: 'Comfortable room for 1 guest with basic amenities.',
  },
  {
    type: 'Double',
    title: 'Double Room',
    price: 80,
    img: '/images/hotel-bozorg3-870x555.jpg',
    desc: 'Spacious room for 2 guests with modern design.',
  },
  {
    type: 'Triple',
    title: 'Triple Room',
    price: 110,
    img: '/images/parksaadihotel-3.jpg',
    desc: 'Great for 3 guests, including sitting area.',
  },
  {
    type: 'Suite',
    title: 'Luxury Suite',
    price: 150,
    img: '/images/mumtaz-suite-room.jpg',
    desc: 'Our best suite with luxury features and view.',
  },
  {
    type: 'Single',
    title: 'Single Garden View',
    price: 60,
    img: '/images/rooms2.jpg',
    desc: 'Single room with a relaxing garden view.',
  },
];

const roomDescriptions = {
  Single:
    '🛏️ A cozy space designed for solo travelers. Features a comfortable single bed, modern bathroom, writing desk, and peaceful garden view. Perfect for business trips or quick stays.',
  Double:
    '👫 Ideal for couples or two guests. Comes with a spacious double bed, stylish interior, private balcony, and complimentary breakfast. Relax in comfort and privacy.',
  Triple:
    '👨‍👩‍👧 Great choice for small families or friends. Includes three single beds or a combination setup, ample space, and all essential amenities to enjoy your stay together.',
  Suite:
    '🏰 Experience ultimate luxury in our suites with a king-sized bed, living room, elegant decor, jacuzzi bathtub, and panoramic city view. Perfect for honeymoons or VIPs.',
};

const Rooms = () => {
  const [filter, setFilter] = useState('All');

  const filteredRooms =
    filter === 'All' ? roomData : roomData.filter(room => room.type === filter);

  return (
    <Box>
      <Header />
      <Box
        sx={{
          pt: 20,
          minHeight: '100vh',
          minWidth: '99vw',
          backgroundColor: '#f5f5f5',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          color="#fa8453"
          mb={4}
        >
          Our Rooms
        </Typography>

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          {['All', 'Single', 'Double', 'Triple', 'Suite'].map(type => (
            <Button
              key={type}
              onClick={() => setFilter(type)}
              sx={{
                mx: 1,
                px: 3,
                py: 1,
                backgroundColor: filter === type ? '#fa8453' : '#e0e0e0',
                color: filter === type ? '#fff' : '#333',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#4f7cb8',
                  color: '#fff',
                },
              }}
            >
              {type}
            </Button>
          ))}
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {filteredRooms.map((room, index) => (
            <Grid item xs={12} sm={6} md={2} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  overflow: 'hidden',
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={room.img}
                  alt={room.title}
                  sx={{
                    transition: 'transform 0.4s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.08)',
                    },
                  }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {room.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {room.desc}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    color="#4f7cb8"
                  >
                    ${room.price} / night
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        {filter !== 'All' && roomDescriptions[filter] && (
          <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                maxWidth: 800,
                background: 'linear-gradient(to right, #ffffff, #f0f0f0)',
                borderLeft: '8px solid #fa8453',
                p: 3,
                borderRadius: 3,
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                textAlign: 'left',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: '#4f7cb8',
                  fontWeight: 'bold',
                  mb: 1,
                }}
              >
                {filter} Room Description
              </Typography>
              <Typography variant="body1" sx={{ color: '#333' }}>
                {roomDescriptions[filter]}
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
      <Footer />
    </Box>
  );
};

export default Rooms;
