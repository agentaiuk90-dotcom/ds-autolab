import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { DynoSection } from './components/DynoSection';
import { ConversionSection } from './components/ConversionSection';
import { ReviewsSocial } from './components/ReviewsSocial';
import { ContactFooter } from './components/ContactFooter';
import { MSectionDivider } from './components/Logo';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090A0F] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <MSectionDivider />
        <Services />
        <MSectionDivider />
        <DynoSection />
        <MSectionDivider />
        <ConversionSection />
        <MSectionDivider />
        <ReviewsSocial />
        <MSectionDivider />
        <ContactFooter />
      </main>
    </div>
  );
};

export default App;
