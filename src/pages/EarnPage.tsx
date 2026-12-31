import React, { useState } from 'react';
import { ArrowRight, CalendarCheck, ShieldCheck, Wallet } from 'lucide-react';
import { formatINR } from '../config';
import type { WebSettings } from '../data/fallback';

const EARN_PRESETS = [
  { label: 'DSLR Camera', rate: 1200, days: 6 },
  { label: 'Laptop / iPad', rate: 900, days: 8 },
  { label: 'Power Drill Kit', rate: 450, days: 7 },
  { label: 'Camping Tent', rate: 700, days: 5 },
];

interface EarnPageProps {
  settings: WebSettings;
  onDownload: (platform?: 'android' | 'ios', title?: string) => void;
}

export const EarnPage: React.FC<EarnPageProps> = ({ settings, onDownload }) => {
  const [calcRate, setCalcRate] = useState(1200);
  const [calcDays, setCalcDays] = useState(6);

  const commissionPct = settings.commissionPercent;
  const keepPct = Math.max(0, Math.min(100, 100 - commissionPct));
  const keepPctText = Number.isInteger(keepPct) ? String(keepPct) : keepPct.toFixed(1);

  const grossMonthly = calcRate * calcDays;
  const feeMonthly = Math.round((grossMonthly * commissionPct) / 100);
  const netMonthly = grossMonthly - feeMonthly;
  const netYearly = netMonthly * 12;

  return (
    <>
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-amberbrand/20 border border-amberbrand/40 text-amberbrand text-[10.5px] font-extrabold uppercase tracking-wider">
              Earn With Usrexo
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Turn idle gear into monthly side income.
            </h1>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Cameras, laptops, drills, projectors, and camping gear sit unused most of the month. List yours free with your existing account and keep <strong>{keepPctText}%</strong> of every completed rental.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {EARN_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setCalcRate(preset.rate);
                    setCalcDays(preset.days);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                    calcRate === preset.rate && calcDays === preset.days
                      ? 'bg-amberbrand border-amberbrand text-white'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white text-navy rounded-3xl p-6 sm:p-8 shadow-phone space-y-6">
              <div className="flex items-center justify-between border-b border-ivory-border pb-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-navy/50">
                    Estimated Monthly Take-Home
                  </div>
                  <div className="text-4xl font-extrabold text-emerald-700 mt-1">
                    {formatINR(netMonthly)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10.5px] font-bold text-navy/50">Yearly Potential</div>
                  <div className="text-lg font-extrabold text-navy mt-0.5">
                    {formatINR(netYearly)}/yr
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Daily rental rate</span>
                    <span className="text-amberbrand-deep">{formatINR(calcRate)} / day</span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={3000}
                    step={50}
                    value={calcRate}
                    onChange={(e) => setCalcRate(Number(e.target.value))}
                    className="w-full accent-amberbrand"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>Days rented per month</span>
                    <span className="text-navy">{calcDays} days</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={calcDays}
                    onChange={(e) => setCalcDays(Number(e.target.value))}
                    className="w-full accent-navy"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-ivory border border-ivory-border p-3.5 text-xs flex flex-wrap justify-between gap-2 text-navy/70">
                <span>
                  Gross: <strong className="text-navy">{formatINR(grossMonthly)}</strong>
                </span>
                <span>
                  Platform fee ({commissionPct}%):{' '}
                  <strong className="text-rose-600">−{formatINR(feeMonthly)}</strong>
                </span>
                <span>
                  You keep: <strong className="text-emerald-700">{formatINR(netMonthly)}</strong>
                </span>
              </div>

              <button
                onClick={() => onDownload(undefined, 'Start Listing Free in the App')}
                className="w-full py-3.5 rounded-xl bg-navy hover:bg-navy-deep text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition"
              >
                Start Listing Free on the App <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: CalendarCheck,
            title: 'You control availability',
            desc: 'Accept only requests you trust, set minimum rental days, and block personal dates anytime from My Items.',
          },
          {
            icon: ShieldCheck,
            title: 'Protected every rental',
            desc: '4-digit Handover & Return OTPs, condition photos, and refundable security deposits protect your gear.',
          },
          {
            icon: Wallet,
            title: 'Direct UPI & Bank payouts',
            desc: 'Link your UPI ID or bank account once. Track net earnings and bank UTR references right inside the app.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white rounded-2xl border border-ivory-border p-6 shadow-card space-y-3">
              <div className="w-11 h-11 rounded-xl bg-amberbrand-soft text-amberbrand-deep flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-base font-extrabold text-navy">{item.title}</h2>
              <p className="text-xs sm:text-[13px] text-navy/65 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </>
  );
};
