import { Box, Button } from '@mui/material';
import './HeroSection.css';

const HeroSection = ({ scrollToBooking, scrollToAbout }) => {
  return (
    <div className="hero-section">
      <div className="hero-overlay">
        <h1 className="hero-title">
          An Unforgettable Stay in the Heart of Shiraz
        </h1>
        <p className="hero-subtitle">
          Experience luxury and unparalleled tranquility with modern amenities
          and VIP services
        </p>
        <Box className="box-button">
          <Button
            className="hero-button"
            onClick={scrollToBooking}
            sx={{
              background: 'linear-gradient(to right, #fa8453, #ff5733)',
              padding: '0.75rem 2rem',
              borderRadius: '99px',
              fontSize: '1rem',
              fontWeight: 'bold',
              color: '#fff',
              textDecoration: 'none',
              transition: 'background 0.3s ease',
              boxShadow: '0 4px 10px #fa8453',

              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                color: '#fff',
              },
            }}
          >
            Book Now
          </Button>
          <Button
            className="hero-button"
            onClick={scrollToAbout}
            sx={{
              background: 'linear-gradient(to right, #fa8453, #ff5733)',
              padding: '0.75rem 2rem',
              borderRadius: '99px',
              fontSize: '1rem',
              fontWeight: 'bold',
              color: '#fff',
              textDecoration: 'none',
              transition: 'background 0.3s ease',
              boxShadow: '0 4px 10px #fa8453',

              '&:hover': {
                background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                color: '#fff',
              },
            }}
          >
            About Us
          </Button>
        </Box>
      </div>
    </div>
  );
};

export default HeroSection;
