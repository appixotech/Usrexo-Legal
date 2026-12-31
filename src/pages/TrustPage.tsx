import React from 'react';
import {
  ArrowRight,
  Ban,
  Camera,
  Headphones,
  Lock,
  Scale,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

interface TrustPageProps {
  navigate: (to: string) => void;
}

export const TrustPage: React.FC<TrustPageProps> = ({ navigate }) => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
    <div className="text-center max-w-2xl mx-auto space-y-3">
      <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
        Safety First
      </span>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-navy tracking-tight">
        Built for trust &amp; peace of mind
      </h1>
      <p className="text-sm sm:text-base text-navy/65">
        Every layer of Usrexo — from pickup OTPs to deposit holds — is designed to protect both Renters and Owners.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {[
        {
          icon: ShieldCheck,
          title: '4-Digit OTP Handovers',
          desc: 'Rentals only start and finish after server-verified Handover and Return OTP codes match between both users.',
        },
        {
          icon: Camera,
          title: 'Condition Proof Photos',
          desc: 'Timestamped pickup and return photos attach directly to each booking record for transparent evidence.',
        },
        {
          icon: Wallet,
          title: 'Refundable Deposits',
          desc: 'Security deposits stay tracked separately from rental revenue and are refunded after clean return verification.',
        },
        {
          icon: Scale,
          title: 'Dispute Desk & Payout Hold',
          desc: 'Raising a dispute automatically places the owner payout ON_HOLD until our support team reviews all evidence.',
        },
        {
          icon: Lock,
          title: 'Encrypted Payments',
          desc: 'All online payments run through Razorpay SDKs — Usrexo never stores raw card numbers, CVVs, or UPI PINs.',
        },
        {
          icon: Headphones,
          title: 'Direct Human Support',
          desc: 'Submit tickets inside Profile → Help & Support or reach our care desk directly by email or phone.',
        },
      ].map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-white rounded-2xl border border-ivory-border p-6 shadow-card space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-navy-soft text-navy flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <h2 className="text-base font-extrabold text-navy">{card.title}</h2>
            <p className="text-xs sm:text-[13px] text-navy/65 leading-relaxed">{card.desc}</p>
          </div>
        );
      })}
    </div>

    <div className="rounded-3xl bg-rose-50 border border-rose-200 p-7 sm:p-9 space-y-4">
      <div className="flex items-center gap-2 text-rose-800 font-extrabold text-lg">
        <Ban className="w-5 h-5" /> Prohibited Items &amp; Gated Categories
      </div>
      <p className="text-xs sm:text-sm text-rose-900/80 leading-relaxed max-w-3xl">
        Weapons, illegal goods, stolen property, hazardous chemicals, and unverified regulated vehicles are strictly prohibited on Usrexo. <strong>Bikes &amp; Scooters</strong> remain gated until DL, RC, insurance, and compliance verification workflows launch.
      </p>
      <div className="flex flex-wrap gap-3 pt-1">
        <button
          onClick={() => navigate('/legal')}
          className="px-5 py-2.5 rounded-xl bg-navy text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          Visit Legal Hub <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => navigate('/contact')}
          className="px-5 py-2.5 rounded-xl bg-white border border-rose-200 text-rose-800 text-xs font-bold"
        >
          Contact Grievance Officer
        </button>
      </div>
    </div>
  </div>
);
