import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  navigate: (to: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => (
  <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
    <div className="w-16 h-16 rounded-2xl bg-navy text-amberbrand flex items-center justify-center mx-auto shadow-elevated">
      <Compass className="w-8 h-8" />
    </div>
    <div className="text-xs font-extrabold uppercase tracking-widest text-amberbrand-deep">
      404 • Page Not Found
    </div>
    <h1 className="text-3xl sm:text-4xl font-extrabold text-navy">
      We couldn&apos;t find that page.
    </h1>
    <p className="text-sm text-navy/65 max-w-md mx-auto">
      The link you opened may have moved or expired. Head back to browse rentals or visit our Legal Hub.
    </p>
    <div className="flex flex-wrap justify-center gap-3 pt-2">
      <button
        onClick={() => navigate('/')}
        className="px-5 py-3 rounded-xl bg-navy hover:bg-navy-deep text-white text-xs font-bold inline-flex items-center gap-1.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </button>
      <button
        onClick={() => navigate('/explore')}
        className="px-5 py-3 rounded-xl bg-white border border-ivory-border text-navy text-xs font-bold hover:bg-ivory-deep"
      >
        Explore Gear
      </button>
      <button
        onClick={() => navigate('/legal')}
        className="px-5 py-3 rounded-xl bg-amberbrand-soft text-amberbrand-deep text-xs font-bold hover:bg-amberbrand hover:text-white transition"
      >
        Legal Hub
      </button>
    </div>
  </div>
);
