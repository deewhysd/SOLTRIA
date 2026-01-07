
import React from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setView('main');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#" 
          onClick={handleLogoClick}
          className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs">S</div>
          Slotra
        </a>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#book" className="px-4 py-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all">Book a Slot</a>
          {currentView === 'admin' && (
            <button 
              onClick={() => setView('main')}
              className="text-blue-600 font-semibold"
            >
              Exit Admin
            </button>
          )}
        </nav>

        {/* Mobile Mini Menu */}
        <div className="md:hidden">
          <a href="#book" className="text-xs px-3 py-1.5 bg-slate-900 text-white rounded-full">Book</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
