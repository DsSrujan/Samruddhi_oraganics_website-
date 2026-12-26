import { useCallback, useRef, useState } from 'react';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicePillarsSection from './components/ServicePillarsSection';
import FlagshipProductSection from './components/FlagshipProductSection';
import HowItWorksSection from './components/HowItWorksSection';
import VisionSection from './components/VisionSection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import Footer from './components/Footer';
import BookingDrawer from './components/BookingDrawer';

export default function App() {
  const pillarsRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerService, setDrawerService] = useState('Samruddhi Garden Care — 1kg Pack');

  const openBookingDrawer = useCallback((serviceLabel) => {
    if (serviceLabel) setDrawerService(serviceLabel);
    setDrawerOpen(true);
  }, []);

  const closeBookingDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleJumpToPillar = useCallback((pillarNum) => {
    pillarsRef.current?.jumpToPillar(pillarNum);
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar onBookClick={openBookingDrawer} />

      <main>
        <HeroSection onBookClick={openBookingDrawer} onJumpToPillar={handleJumpToPillar} />
        <ServicePillarsSection ref={pillarsRef} onBookClick={openBookingDrawer} />
        <FlagshipProductSection onBookClick={openBookingDrawer} />
        <HowItWorksSection onBookClick={openBookingDrawer} />
        <VisionSection />
        <AboutSection onBookClick={openBookingDrawer} />
        <TeamSection onBookClick={openBookingDrawer} />
      </main>

      <Footer onBookClick={openBookingDrawer} />

      <BookingDrawer
        isOpen={drawerOpen}
        initialService={drawerService}
        onClose={closeBookingDrawer}
      />
    </>
  );
}
