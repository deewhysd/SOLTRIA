
import React, { useState } from 'react';
import { ViewState } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('main');
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentView={view} setView={setView} />
      
      <main className="flex-grow">
        {view === 'main' ? (
          <>
            <Hero />
            <Services onSelectService={handleSelectService} />
            <BookingForm prefilledService={selectedService} />
          </>
        ) : (
          <AdminDashboard />
        )}
      </main>

      <Footer setView={setView} />
    </div>
  );
};

export default App;
