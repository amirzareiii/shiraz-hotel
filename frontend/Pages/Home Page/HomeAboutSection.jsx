import { Box, Typography, Button } from '@mui/material';
import './HomeAboutSection.css'; // اضافه کردن فایل CSS

const HomeAboutSection = () => {
  return (
    <Box className="home-about-section">
      {/* Image Section */}
      <Box
        component="img"
        src="/images/1.jpg" // Replace with your actual image path
        alt="About us"
      />

      {/* Text Section */}
      <Box className="home-about-section-text">
        <Typography variant="h4" className="title">
          About Us
        </Typography>
        <Typography className="description">
          Welcome to our hotel, where luxury meets tradition. Located in the
          heart of Shiraz, we offer modern amenities, elegant rooms, and VIP
          services designed to provide you with a peaceful and unforgettable
          stay. Whether you’re here for business or leisure, we ensure your
          experience is exceptional.
        </Typography>
        <Button variant="contained" href="/about" className="learn-more-btn">
          Learn More
        </Button>
      </Box>
    </Box>
  );
};

export default HomeAboutSection;
