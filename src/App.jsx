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
import About from './components/about.jsx';
import Contact from './components/contact.jsx';
import Quote from './components/quote.jsx';
import Booking from '/booking.jsx';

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
      <About />
      <Contact />
      <Quote />
      <Booking />
      <WhatsAppButton />
    </>
  )
}

export default App
