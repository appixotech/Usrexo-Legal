import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import { formatINR } from '../config';
import {
  CATEGORY_IMAGES,
  type WebCategory,
  type WebProduct,
  type WebSettings,
} from '../data/fallback';

interface HomePageProps {
  categories: WebCategory[];
  products: WebProduct[];
  settings: WebSettings;
  isLiveCatalog: boolean;
  navigate: (to: string) => void;
  onDownload: (platform?: 'android' | 'ios', title?: string) => void;
  onToast: (msg: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  products,
  settings,
  isLiveCatalog,
  navigate,
  onDownload,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [openFaq, setOpenFaq] = useState(0);

  const commissionPct = settings.commissionPercent;
  const keepPct = Math.max(0, Math.min(100, 100 - commissionPct));
  const keepPctText = Number.isInteger(keepPct) ? String(keepPct) : keepPct.toFixed(1);

  const cities = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      const city = (p.city || p.location.split(',')[0] || '').trim();
      if (city) set.add(city);
    });
    return ['All Cities', ...Array.from(set)];
  }, [products]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCity !== 'All Cities') params.set('city', selectedCity);
    const qs = params.toString();
    navigate(`/explore${qs ? `?${qs}` : ''}`);
  };

  const faqs = [
    {
      q: 'How do refundable security deposits work?',
      a: 'Security deposits are collected along with rental payment via Razorpay and tracked separately from rental revenue. After the owner confirms your 4-digit Return OTP with no damage issues, the deposit is released for refund back to your original payment method.',
    },
    {
      q: 'When and how do owners get paid?',
      a: `Owners keep ${keepPctText}% of every rental subtotal (Usrexo charges a ${commissionPct}% platform fee). After completion and a 24-hour cooling window, payouts are transferred to the owner's linked UPI ID or Bank Account with a trackable UTR reference.`,
    },
    {
      q: 'Can I rent and list items using the same account?',
      a: 'Yes! One unified Usrexo account supports both Renter and Owner modes. Switch anytime inside the app.',
    },
    {
      q: 'What is the cancellation policy?',
      a: `Renters may cancel free of charge up to ${settings.freeCancellationHours} hours before the rental start date. Owner cancellations trigger a 100% refund of both rental fee and security deposit.`,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ivory via-white to-amberbrand-soft/45 border-b border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-ivory-border shadow-sm text-xs font-bold text-navy">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Peer-to-Peer Rental Marketplace • India
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-navy tracking-tight leading-[1.08]">
              Access what you need.
              <span className="block text-amberbrand-deep mt-1">Earn from what you own.</span>
            </h1>
            <p className="text-base sm:text-lg text-navy/70 max-w-2xl leading-relaxed">
              Rent verified cameras, laptops, power tools, camping gear, and home essentials from people near you — protected by 4-digit OTP handovers and refundable security deposits.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="bg-white rounded-2xl border border-ivory-border shadow-elevated p-2 flex flex-col sm:flex-row gap-2 max-w-2xl"
            >
              <div className="flex items-center gap-2.5 px-3 py-2 flex-1">
                <Search className="w-4 h-4 text-navy/40 shrink-0" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search DSLR, laptop, drill, tent..."
                  className="w-full text-sm text-navy placeholder:text-navy/40 outline-none bg-transparent"
                />
              </div>
              <div className="hidden sm:block w-px bg-ivory-border my-1.5" />
              <div className="flex items-center gap-2 px-3 py-2 sm:w-44">
                <MapPin className="w-4 h-4 text-amberbrand shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full text-sm font-semibold text-navy bg-transparent outline-none"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-navy hover:bg-navy-deep text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 transition shrink-0"
              >
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onDownload('android')}
                className="px-5 py-3 rounded-xl bg-navy hover:bg-navy-deep text-white flex items-center gap-2.5 shadow-sm transition"
              >
                <Smartphone className="w-5 h-5 text-amberbrand" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] uppercase tracking-wider text-white/70">Get it on</div>
                  <div className="text-xs font-extrabold">Google Play</div>
                </div>
              </button>
              <button
                onClick={() => onDownload('ios')}
                className="px-5 py-3 rounded-xl bg-white hover:bg-ivory border border-ivory-border text-navy flex items-center gap-2.5 shadow-sm transition"
              >
                <Sparkles className="w-5 h-5 text-navy" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] uppercase tracking-wider text-navy/55">
                    Download on the
                  </div>
                  <div className="text-xs font-extrabold">App Store</div>
                </div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-phone border-4 border-white aspect-[4/3.6] bg-navy">
              <img
                src="/images/banner-hero.jpg"
                alt="Rent cameras, laptops, tools and outdoor gear on Usrexo"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/10" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="inline-block px-2 py-0.5 rounded-full bg-amberbrand text-white text-[9px] font-extrabold tracking-wider uppercase mb-1.5">
                  Rent • Share • Earn
                </span>
                <div className="text-lg font-extrabold leading-tight">
                  Trusted by local creators &amp; makers
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-6 bg-white rounded-2xl border border-ivory-border shadow-elevated px-4 py-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-navy">OTP-Protected Handover</div>
                <div className="text-[10.5px] text-navy/60">Condition photos &amp; safe deposits</div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-5 bg-white rounded-2xl border border-ivory-border shadow-elevated px-4 py-3">
              <div className="w-10 h-10 rounded-xl bg-amberbrand-soft text-amberbrand-deep flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-navy">Owners Keep {keepPctText}%</div>
                <div className="text-[10.5px] text-navy/60">Direct UPI &amp; bank payouts</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-extrabold text-amberbrand">{keepPctText}%</div>
            <div className="text-xs text-white/75 mt-1 font-medium">Owner Earnings Kept</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">₹0</div>
            <div className="text-xs text-white/75 mt-1 font-medium">Fee to List Your Items</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-amberbrand">4-Digit</div>
            <div className="text-xs text-white/75 mt-1 font-medium">Handover &amp; Return OTPs</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">100%</div>
            <div className="text-xs text-white/75 mt-1 font-medium">Refundable Security Deposits</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
              Browse Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mt-1">
              Everything you need, without buying it
            </h2>
          </div>
          <button
            onClick={() => navigate('/explore')}
            className="text-xs font-bold text-amberbrand-deep hover:underline inline-flex items-center gap-1"
          >
            View all rentals <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const img = CATEGORY_IMAGES[cat.slug] || '/images/camera-canon-r50.jpg';
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!cat.active) {
                    onToast(cat.launchNote || `${cat.name} unlocks after verification rollout.`);
                    return;
                  }
                  navigate(`/explore?cat=${encodeURIComponent(cat.id)}`);
                }}
                className="group relative rounded-2xl overflow-hidden text-left border-2 border-white hover:border-navy/30 transition shadow-card aspect-[4/4.2]"
              >
                <img
                  src={img}
                  alt={cat.name}
                  loading="lazy"
                  className={`w-full h-full object-cover transition duration-300 ${
                    cat.active ? 'group-hover:scale-105' : 'grayscale opacity-70'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent" />
                {!cat.active && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-navy/85 text-amberbrand text-[9px] font-extrabold inline-flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> Coming Soon
                  </span>
                )}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-sm font-extrabold leading-tight">{cat.name}</div>
                  <div className="text-[10px] text-white/75 mt-0.5">
                    {cat.active ? 'Tap to browse' : 'Verification gated'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Rentals */}
      <section className="bg-white border-y border-ivory-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
                  {isLiveCatalog ? 'Live from Usrexo' : 'Featured Rentals'}
                </span>
                {isLiveCatalog && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500" title="Live catalog" />
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mt-1">
                Popular items you can rent on the app
              </h2>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="px-4 py-2 rounded-xl bg-ivory hover:bg-ivory-deep border border-ivory-border text-xs font-bold text-navy inline-flex items-center gap-1.5"
            >
              Browse full catalog <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.slice(0, 4).map((p) => (
              <article
                key={p.id}
                onClick={() => onDownload(undefined, `Book "${p.name}" on the App`)}
                className="group cursor-pointer rounded-2xl bg-white border border-ivory-border overflow-hidden shadow-card hover:shadow-elevated transition flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-ivory overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white/95 text-navy text-[10px] font-bold shadow-sm">
                    {p.condition}
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-navy/90 text-white text-[10px] font-bold inline-flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 fill-amberbrand text-amberbrand" />
                    {p.rating.toFixed(1)}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-extrabold text-navy line-clamp-1">{p.name}</h3>
                    <div className="text-[11px] text-navy/55 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-amberbrand shrink-0" />
                      <span className="truncate">{p.location}</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-ivory-border flex items-end justify-between gap-2">
                    <div>
                      <div className="text-base font-extrabold text-navy leading-none">
                        {formatINR(p.dailyPrice)}
                        <span className="text-[11px] font-semibold text-navy/50">/day</span>
                      </div>
                      <div className="text-[10px] text-navy/50 mt-1">
                        Deposit {formatINR(p.securityDeposit)}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-amberbrand-deep inline-flex items-center gap-0.5">
                      Book in App <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Value Split Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-ivory-border p-8 shadow-card flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-navy-soft text-navy text-[10px] font-extrabold uppercase tracking-wider">
              For Renters
            </span>
            <h3 className="text-2xl font-extrabold text-navy">
              Need it for a weekend? Don&apos;t buy it.
            </h3>
            <p className="text-sm text-navy/65 leading-relaxed">
              See exact date availability, pay securely via Razorpay, verify with a 4-digit Handover OTP, and get your security deposit refunded after return.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/how-it-works')}
              className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-deep text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              See How It Works <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => navigate('/trust')}
              className="px-5 py-2.5 rounded-xl bg-ivory hover:bg-ivory-deep border border-ivory-border text-navy text-xs font-bold"
            >
              Trust &amp; Safety
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-navy text-white p-8 shadow-elevated flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-amberbrand text-white text-[10px] font-extrabold uppercase tracking-wider">
              For Owners
            </span>
            <h3 className="text-2xl font-extrabold">
              Keep {keepPctText}% from gear sitting idle at home.
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Estimate your monthly side income with our interactive calculator, block dates you need yourself, and get paid directly via UPI or Bank.
            </p>
          </div>
          <div>
            <button
              onClick={() => navigate('/earn')}
              className="px-5 py-2.5 rounded-xl bg-amberbrand hover:bg-amberbrand-deep text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              Open Earnings Calculator <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t border-ivory-border py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
              Quick Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mt-1">
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-ivory-border bg-ivory/60 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-extrabold text-navy"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-navy/50 shrink-0 transition ${
                        open ? 'rotate-180 text-amberbrand-deep' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-xs sm:text-[13px] text-navy/70 leading-relaxed border-t border-ivory-border/60 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/refund-policy')}
              className="text-xs font-bold text-navy hover:text-amberbrand-deep underline underline-offset-4"
            >
              Read full Cancellation, Refund &amp; Deposit Policy
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Download Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-gradient-to-br from-navy-deep via-navy to-navy-mid text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-elevated">
          <div className="space-y-3 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-amberbrand text-white text-[10px] font-extrabold uppercase tracking-wider">
              Own less. Experience more.
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Ready to rent smarter or earn from idle gear?
            </h2>
            <p className="text-sm text-white/75">
              Download Usrexo for Android &amp; iOS — one account unlocks both Renter and Owner modes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onDownload('android')}
              className="px-5 py-3.5 rounded-xl bg-amberbrand hover:bg-amberbrand-deep text-white text-sm font-bold shadow-sm transition inline-flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4" /> Google Play
            </button>
            <button
              onClick={() => onDownload('ios')}
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold transition inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> App Store
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
