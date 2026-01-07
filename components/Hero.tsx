
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
      <div className="container mx-auto max-w-5xl text-center fade-in">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-6 border border-blue-100">
          ✨ Simple scheduling for modern teams
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
          Book Smarter.<br /><span className="text-blue-600">Meet Faster.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          Slotra helps professionals accept bookings and manage appointments with ease. No clutter, just seamless coordination.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <a href="#book" className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all transform hover:-translate-y-1 shadow-xl shadow-slate-200">
            Book a Slot
          </a>
          <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all">
            View Services
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-slate-100 pt-16">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl">⚡</div>
            <h3 className="font-bold text-slate-900">Easy Scheduling</h3>
            <p className="text-sm text-slate-500">Pick a time that works. Our intuitive interface handles the timezone math for you.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl">💳</div>
            <h3 className="font-bold text-slate-900">No Payments Required</h3>
            <p className="text-sm text-slate-500">Focus on the meeting, not the transaction. Slotra is free for personal scheduling.</p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl">🛠️</div>
            <h3 className="font-bold text-slate-900">Simple Management</h3>
            <p className="text-sm text-slate-500">A clean dashboard for you to track and manage all incoming requests in one place.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
