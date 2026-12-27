import React from 'react';
import { Container, Grid, Typography, Link, Box } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const Footer = ({
  links = [
    { id: 'Home', name: 'Home', link: `/` },
    { id: 'About', name: 'About', link: `/about` },
    { id: 'Contact', name: 'Contact', link: `/contact` },
  ],

  contact = {
    phone: '+98 71 33660000',
    email: 'info@shiraz-hotel.com',
    address: 'Shiraz, Quran Gate, Shiraz Hotel',
  },

  mapSrc = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.170759140788!2d52.5311!3d29.6103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fb20d073d5f5c4d%3A0x1b8fcb90718f6c31!2sQuran%20Square!5e0!3m2!1sen!2s!4v1711045623456!5m2!1sen!2s',
}) => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(to right, #4f7cb8, #fa8453)',
        color: '#fff',
        pt: 4,
        pb: 4,
        mt: 0.8,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Important Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Important Links
            </Typography>
            {links.map(link => (
              <Link
                key={link.id}
                href={link.link}
                underline="none"
                display="block"
                sx={{
                  mb: 1,
                  color: '#fff',
                  '&:hover': { color: '#fa8453', fontWeight: 'bold' },
                }}
              >
                {link.name}
              </Link>
            ))}
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Contact Information
            </Typography>
            <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
              <PhoneIcon sx={{ mr: 1 }} />
              <Typography variant="body2">{contact.phone}</Typography>
            </Box>
            <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
              <EmailIcon sx={{ mr: 1 }} />
              <Typography variant="body2">{contact.email}</Typography>
            </Box>
            <Box display="flex" alignItems="center">
              <RoomIcon sx={{ mr: 1 }} />
              <Typography variant="body2">{contact.address}</Typography>
            </Box>
          </Grid>

          {/* Location Map */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Our Location
            </Typography>
            <Box
              sx={{
                width: '100%',
                height: 130,
                borderRadius: 4,
                overflow: 'hidden',
              }}
            >
              <iframe
                title="Hotel Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                src={mapSrc}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
