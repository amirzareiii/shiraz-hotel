import React from 'react';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import PoolIcon from '@mui/icons-material/Pool';
import StarRateIcon from '@mui/icons-material/StarRate';
import WifiIcon from '@mui/icons-material/Wifi';
import LocalParkingIcon from '@mui/icons-material/LocalParking';

const facilities = [
  {
    title: 'Great Location',
    desc: 'Easy access to city attractions',
    icon: <LocationOnIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
  {
    title: 'International Restaurant',
    desc: 'Delicious food with a professional chef',
    icon: <RestaurantMenuIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
  {
    title: 'Pool & Spa',
    desc: 'Real relaxation in a modern space',
    icon: <PoolIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
  {
    title: 'Excellent Guest Reviews',
    desc: 'High ratings in traveler surveys',
    icon: <StarRateIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
  {
    title: 'Free High-Speed WiFi',
    desc: 'Stay connected anytime, anywhere',
    icon: <WifiIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
  {
    title: 'Private Parking',
    desc: 'Safe and secure parking for your vehicle',
    icon: <LocalParkingIcon sx={{ fontSize: 40, color: '#fa8453' }} />,
  },
];
const teamMembers = [
  {
    name: 'Mohammad Rezaei',
    role: 'Hotel Manager',
    img: '/images/person 1.jpg',
  },
  {
    name: 'Amir Zarei',
    role: 'FrontEnd Developer ',
    img: '/images/amir.jpg',
  },
  { name: 'Sara Ahmadi', role: 'Head Chef', img: '/images/person 2.jpg' },
  {
    name: 'Ali Karimi',
    role: 'Public Relations Manager',
    img: '/images/person 3.jpg',
  },
  {
    name: 'Ali Karimi',
    role: 'Public Relations Manager',
    img: '/images/person 3.jpg',
  },
];

const About = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#f0f0f0',
        color: '#333',
        minHeight: '100vh',
        minWidth: '100vw',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <Header />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(to right, #fa8453, #ff5733)',
          textAlign: 'center',

          py: 8,
          color: '#fff',
          clipPath: 'ellipse(130% 100% at 50% 0%)',
        }}
      >
        <Typography variant="h3" fontWeight={700} mb={1} mt={8}>
          Welcome to Hotel Shiraz
        </Typography>
        <Typography variant="h6" maxWidth="md" textAlign="center">
          Experience luxury and comfort in the heart of the city with
          world-class amenities.
        </Typography>
      </Box>
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          mb={5}
          color="#4f7cb8"
        >
          Hotel Facilities
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {facilities.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  background: 'linear-gradient(to right, #f8f9fa, #ddd)',
                  textAlign: 'center',
                  borderRadius: '20px',
                  boxShadow: 5,
                  height: '300px',
                  transition: '0.3s',
                  '&:hover': { transform: 'scale(1.05)' },
                }}
              >
                <CardContent>
                  <Typography fontSize={60} mb={2}>
                    {item.icon}
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    color="#4f7cb8"
                    gutterBottom
                  >
                    {item.title}
                  </Typography>
                  <Typography color="#666">{item.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Box
        sx={{
          py: 10,
          background: 'linear-gradient(to right, #f8f9fa, #e9ecef)',
          textAlign: 'center',
        }}
      >
        <Container>
          <Typography variant="h4" fontWeight={700} mb={5} color="#4f7cb8">
            Meet Our Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    background: 'linear-gradient(to right, #fa8453, #ff5733)',
                    textAlign: 'center',
                    borderRadius: '20px',
                    boxShadow: 5,
                    color: '#ddd',
                    transition: '0.3s',
                    '&:hover': { transform: 'scale(1.05)' },
                  }}
                >
                  <CardContent>
                    <Avatar
                      src={member.img}
                      sx={{
                        width: 100,
                        height: 100,
                        mx: 'auto',
                        mb: 2,
                        border: '3px solid #fff',
                      }}
                    />
                    <Typography variant="h6" fontWeight={700} color="#fff">
                      {member.name}
                    </Typography>
                    <Typography color="#fff">{member.role}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
};

export default About;
