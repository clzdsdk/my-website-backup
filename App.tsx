import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import CaseStudy from './components/CaseStudy';
import FactoryGallery from './components/FactoryGallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CaseStudy />
        <FactoryGallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;