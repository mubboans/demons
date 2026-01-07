import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CoreValues from './components/CoreValues';
import WhyChooseUs from './components/WhyChooseUs';
import WhatWeOffer from './components/WhatWeOffer';
import OfferSummary from './components/OfferSummary';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-background text-text selection:bg-primary selection:text-white overflow-x-hidden">
        <SEO
          title="Home"
          description="Dominating the Digital Era. Digital Expert Marketers with Organized Network Solutions."
          keywords="Digital Marketing, SEO, PPC, Google Ads, Social Media Agency, Mumbai"
        />

        <Header />

        <main>
          <Hero />
          <AboutSection />
          <CoreValues />
          <WhyChooseUs />
          <WhatWeOffer />
          <OfferSummary />
          <Contact />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
