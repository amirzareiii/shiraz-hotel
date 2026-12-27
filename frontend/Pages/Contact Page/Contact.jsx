import React from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import { LocationOn, Email, Phone } from '@mui/icons-material';

const Contact = () => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(to right, #f8f9fa, #ddd)',
        minHeight: '100vh',
        width: '100vw',
      }}
    >
      <Header />
      <Box
        sx={{
          background: 'linear-gradient(to right, #fa8453, #ff5733)',
          py: 5,
          textAlign: 'center',
          color: '#fff',
          clipPath: 'ellipse(130% 100% at 50% 0%)',
        }}
      >
        <Typography
          variant="h3"
          fontWeight={700}
          mb={2}
          fontFamily="Poppins, sans-serif"
          mt={8}
        >
          Let's Talk
        </Typography>
        <Typography variant="h6" maxWidth="sm" mx="auto">
          We'd love to hear from you. Whether it's feedback, questions, or
          collaboration.
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 5, mb: 10 }}>
        <Grid container spacing={6} justifyContent="center">
          {/* Contact Form */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backdropFilter: 'blur(10px)',
                background: 'rgba(255, 255, 255, 0.7)',
                p: 4,
                borderRadius: '20px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
              }}
            >
              <Typography
                variant="h5"
                mb={3}
                fontWeight={600}
                color="#fa8453"
                textAlign="center"
              >
                Contact Us
              </Typography>
              <form>
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Phone"
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={4}
                  variant="outlined"
                  sx={{ mb: 3 }}
                />
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(to right, #fa8453, #ff5733)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '16px',
                    py: 1.5,
                    '&:hover': {
                      background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                      color: '#fff',
                    },
                  }}
                >
                  Send Message
                </Button>
              </form>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                background: 'linear-gradient(to right, #f8f9fa, #e3f2fd)',
                borderRadius: '20px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                p: 4,
                display: 'flex',
                flexDirection: 'column', // آیتم‌ها به صورت عمودی قرار می‌گیرند
                justifyContent: 'center',
                textAlign: 'center',
                height: '50%',
                mt: '5px',
              }}
            >
              <Typography
                variant="h5"
                mb={3}
                fontWeight={600}
                color="#4f7cb8"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  letterSpacing: '0.5px',
                }}
              >
                Get in Touch
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column', // آیتم‌ها عمودی و مرتب
                  alignItems: 'flex-start', // چیدمان از سمت چپ
                  justifyContent: 'flex-start',
                  gap: 2, // فاصله یکنواخت بین آیتم‌ها
                }}
              >
                <Box display="flex" alignItems="center">
                  <LocationOn
                    sx={{ color: '#fa8453', fontSize: '24px', mr: 2 }}
                  />
                  <Typography
                    variant="body1"
                    color="#4f7cb8"
                    sx={{ fontWeight: 500 }}
                  >
                    Shiraz, Quran Gate, Shiraz Hotel
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <Phone sx={{ color: '#fa8453', fontSize: '24px', mr: 2 }} />
                  <Typography
                    variant="body1"
                    color="#4f7cb8"
                    sx={{ fontWeight: 500 }}
                  >
                    +98 71 33660000
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center">
                  <Email sx={{ color: '#fa8453', fontSize: '24px', mr: 2 }} />
                  <Typography
                    variant="body1"
                    color="#4f7cb8"
                    sx={{ fontWeight: 500 }}
                  >
                    info@shiraz-hotel.com
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </Box>
  );
};

export default Contact;
