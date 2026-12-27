import React, { useRef } from 'react';
import Header from '../../Components/Header';
import { Box } from '@mui/material';
import HeroSection from './Hero.Section';
import QuickBookingForm from './QuickBookingForm';
import Footer from '../../Components/Footer';
import HomeAboutSection from './HomeAboutSection';

const Home = () => {
  const bookingRef = useRef(null);
  const aboutRef = useRef(null);

  const scrollToBooking = () => {
    if (bookingRef.current) {
      bookingRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    if (aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box sx={{ maxWidth: '100vw' }}>
      <Header />
      <HeroSection
        scrollToBooking={scrollToBooking}
        scrollToAbout={scrollToAbout}
      />
      <div ref={bookingRef}>
        <QuickBookingForm />
      </div>
      <div ref={aboutRef}>
        <HomeAboutSection />
      </div>
      <Footer />
    </Box>
  );
};

export default Home;
