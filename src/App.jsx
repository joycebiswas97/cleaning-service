import { useState } from 'react'
import Navbar from './components/navbar.jsx';
import Hero from './components/hero.jsx';
import HowItWorks from './components/howItWorks.jsx';
import WhyChooseUs from './components/whyChooseUs.jsx';
import Services from './components/services.jsx';
import Testimonials from './components/testimonials.jsx';
import FAQ from './components/faq.jsx';
import Footer from './components/footer.jsx';

function App() {
  return (
    <>
      <Navbar/>
      <Hero />
      <HowItWorks />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <FAQ />
      <Footer />
    </>
  )
}

export default App
