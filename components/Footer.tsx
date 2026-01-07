
import React from 'react';
import { ViewState } from '../types';

interface FooterProps {
  setView: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-xl font-bold text-slate-900 mb-2">Slotra</div>
            <p className="text-sm text-slate-500">© 2024 Slotra Inc. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            <button 
              onClick={() => setView('admin')}
              className="hover:text-blue-600 transition-colors"
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
