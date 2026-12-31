import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Lock,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { WebSettings } from '../data/fallback';

interface HowItWorksPageProps {
  settings: WebSettings;
  navigate: (to: string) => void;
  onDownload: (platform?: 'android' | 'ios', title?: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  settings,
  navigate,
  onDownload,
}) => {
  const [tab, setTab] = useState<'renter' | 'owner'>('renter');
  const keepPct = Math.max(0, Math.min(100, 100 - settings.commissionPercent));
  const keepPctText = Number.isInteger(keepPct) ? String(keepPct) : keepPct.toFixed(1);

  const steps =
    tab === 'renter'
      ? [
          {
            step: '01',
            icon: Search,
            title: 'Discover nearby gear',
            desc: 'Browse by category, city, GPS distance, price range, and live open dates — unavailable dates are blocked automatically.',
          },
          {
            step: '02',
            icon: CalendarCheck,
            title: 'Request & pay after approval',
            desc: 'Sending a request costs ₹0. Once the owner accepts, complete rental + refundable security deposit payment securely via Razorpay.',
          },
          {
            step: '03',
            icon: ShieldCheck,
            title: 'Verify pickup with Handover OTP',
            desc: 'Inspect the item together at pickup, save condition photos, and enter the 4-digit Handover OTP to activate the booking.',
          },
          {
            step: '04',
            icon: CheckCircle2,
            title: 'Return & get your deposit back',
            desc: 'Share the 4-digit Return OTP when returning the item. Once confirmed, your refundable deposit returns to your original payment method.',
          },
        ]
      : [
          {
            step: '01',
            icon: Camera,
            title: 'List your item in 2 minutes',
            desc: 'Upload real photos, set daily/weekly rates and a refundable security deposit, and block days you need the item yourself.',
          },
          {
            step: '02',
            icon: BadgeCheck,
            title: 'Approve requests you trust',
            desc: 'Chat directly with renters before accepting. Every accepted request protects your calendar from double bookings.',
          },
          {
            step: '03',
            icon: Lock,
            title: 'OTP & photo protection',
            desc: 'Pickup and return require matching 4-digit OTPs plus condition proof photos stored permanently against the booking timeline.',
          },
          {
            step: '04',
            icon: Wallet,
            title: `Keep ${keepPctText}% of every rental`,
            desc: 'Track net earnings inside the app. After the 24-hour cooling window, payouts settle to your linked UPI ID or Bank Account with UTR.',
          },
        ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
          Simple &amp; Transparent
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy tracking-tight">
          How Usrexo works
        </h1>
        <p className="text-sm sm:text-base text-navy/65">
          One account unlocks both Renter and Owner modes — every rental runs through the exact same OTP-protected lifecycle.
        </p>
        <div className="inline-flex bg-white p-1.5 rounded-2xl border border-ivory-border shadow-card">
          <button
            onClick={() => setTab('renter')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition ${
              tab === 'renter' ? 'bg-navy text-white' : 'text-navy/65 hover:text-navy'
            }`}
          >
            For Renters
          </button>
          <button
            onClick={() => setTab('owner')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition ${
              tab === 'owner' ? 'bg-amberbrand text-white' : 'text-navy/65 hover:text-navy'
            }`}
          >
            For Owners
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="bg-white rounded-3xl border border-ivory-border p-6 shadow-card space-y-4"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    tab === 'renter'
                      ? 'bg-navy-soft text-navy'
                      : 'bg-amberbrand-soft text-amberbrand-deep'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-extrabold text-ivory-border">{item.step}</span>
              </div>
              <h2 className="text-base font-extrabold text-navy">{item.title}</h2>
              <p className="text-xs sm:text-[13px] text-navy/65 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl bg-white border border-ivory-border p-8 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            Free Cancellation
          </div>
          <div className="text-xl font-extrabold text-navy">
            Up to {settings.freeCancellationHours} hours before
          </div>
          <p className="text-xs text-navy/60 leading-relaxed">
            Cancel before the free window for a full refund. Owner cancellations always refund 100%.
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amberbrand-deep">
            Deposit Refunds
          </div>
          <div className="text-xl font-extrabold text-navy">5–7 business days</div>
          <p className="text-xs text-navy/60 leading-relaxed">
            Refunded back to your original payment method after clean return confirmation.
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-navy">
            Owner Payout Window
          </div>
          <div className="text-xl font-extrabold text-navy">24h cooling period</div>
          <p className="text-xs text-navy/60 leading-relaxed">
            Protects both sides from immediate disputes before UPI or bank payout settlement.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => onDownload()}
          className="px-6 py-3.5 rounded-xl bg-navy hover:bg-navy-deep text-white text-sm font-bold inline-flex items-center gap-2"
        >
          Get Started on the App <ArrowRight className="w-4 h-4" />
        </button>
        <button
          onClick={() => navigate('/refund-policy')}
          className="px-6 py-3.5 rounded-xl bg-white border border-ivory-border text-navy text-sm font-bold hover:bg-ivory-deep"
        >
          Read Refund Policy
        </button>
      </div>
    </div>
  );
};
