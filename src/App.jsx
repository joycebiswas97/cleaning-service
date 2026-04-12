import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Hero from './components/hero.jsx';
import HowItWorks from './components/howItWorks.jsx';
import WhyChooseUs from './components/whyChooseUs.jsx';
import Services from './components/services.jsx';
import Testimonials from './components/testimonials.jsx';
import ServiceAreaChecker from './components/serviceAreaChecker.jsx';
import FAQ from './components/faq.jsx';
import Footer from './components/footer.jsx';
import BookingCTA from './components/bookingCTA.jsx';
import WhatsAppButton from './components/whatsAppButton.jsx';
import About from './components/about.jsx';
import Contact from './components/contact.jsx';
import Quote from './components/quote.jsx';
import ScrollToTop from './components/scrollToTop.jsx';
import InstantBooking from './components/instantBooking.jsx';
import ScheduledBooking from './components/scheduledBooking.jsx';
import Booking from './components/about.jsx';

function AppContent() {
  const location = useLocation();
  const hideCTA = ['/instant', '/scheduled', '/booking'].includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <ServiceAreaChecker />
            <HowItWorks />
            <Services />
            <WhyChooseUs />
            <Testimonials />
            <FAQ />
            
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/instant" element={<InstantBooking />} />
        <Route path="/scheduled" element={<ScheduledBooking />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/booking" element={<ScheduledBooking />} />
      </Routes>
      {!hideCTA && <BookingCTA />}
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
