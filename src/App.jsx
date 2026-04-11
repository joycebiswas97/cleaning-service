import { useState } from 'react'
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

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServiceAreaChecker />
      <HowItWorks />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <FAQ />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
