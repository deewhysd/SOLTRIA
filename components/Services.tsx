
import React from 'react';
import { SERVICES } from '../constants.tsx';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-24 bg-white px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Choose Your Session</h2>
          <p className="text-slate-500">Select a service below to get started with your booking.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 border-b-4 hover:border-b-blue-600"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
              <div className="inline-block px-2 py-1 rounded bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-4">
                {service.duration} Session
              </div>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                {service.description}
              </p>
              <button 
                onClick={() => onSelectService(service.title)}
                className="w-full py-3 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-900 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
