import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, Menu, Smartphone, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import type { WebSettings } from '../data/fallback';

interface LayoutProps {
  pathname: string;
  embed?: boolean;
  navigate: (to: string) => void;
  settings: WebSettings;
  onDownload: (platform?: 'android' | 'ios', title?: string) => void;
  modalOpen: boolean;
  modalTitle: string;
  onCloseModal: () => void;
  toastMsg: string | null;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: 'Explore Gear', to: '/explore' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Earn as Owner', to: '/earn' },
  { label: 'Trust & Safety', to: '/trust' },
  { label: 'Contact', to: '/contact' },
];

export const Layout: React.FC<LayoutProps> = ({
  pathname,
  embed = false,
  navigate,
  settings,
  onDownload,
  modalOpen,
  modalTitle,
  onCloseModal,
  toastMsg,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (embed) {
    return (
      <div className="bg-white text-navy min-h-screen">
        <main>{children}</main>
        {toastMsg && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-navy text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-elevated">
            {toastMsg}
          </div>
        )}
      </div>
    );
  }

  const linkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(to);
  };

  return (
    <div className="bg-ivory text-navy min-h-screen flex flex-col">
      {/* Sticky Top Navbar */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b border-ivory-border transition ${
          scrolled ? 'bg-white/95 shadow-card' : 'bg-white/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => linkClick(e, '/')}
            className="flex items-center shrink-0"
            aria-label="Usrexo Home"
          >
            <img
              src="/images/usrexo-logo.png"
              alt="Usrexo — Rent • Share • Earn"
              className="h-7 sm:h-8 w-auto object-contain select-none"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-1.5 text-[13px] font-semibold">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={(e) => linkClick(e, item.to)}
                  className={`px-3.5 py-2 rounded-xl transition ${
                    active
                      ? 'bg-navy-soft text-navy font-bold'
                      : 'text-navy/70 hover:text-navy hover:bg-ivory'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="/earn"
              onClick={(e) => linkClick(e, '/earn')}
              className="px-4 py-2 rounded-xl border border-amberbrand/40 bg-amberbrand-soft text-amberbrand-deep hover:bg-amberbrand hover:text-white text-xs font-bold transition"
            >
              List an Item
            </a>
            <button
              onClick={() => onDownload()}
              className="px-4 py-2 rounded-xl bg-navy hover:bg-navy-deep text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition"
            >
              <Smartphone className="w-3.5 h-3.5" />
              Download App
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl bg-ivory border border-ivory-border text-navy"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-ivory-border px-4 py-3 space-y-1">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                pathname === '/' ? 'bg-navy-soft text-navy font-bold' : 'text-navy hover:bg-ivory'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => linkClick(e, item.to)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  pathname === item.to
                    ? 'bg-navy-soft text-navy font-bold'
                    : 'text-navy hover:bg-ivory'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href="/earn"
                onClick={(e) => linkClick(e, '/earn')}
                className="py-2.5 rounded-xl bg-amberbrand-soft text-amberbrand-deep text-xs font-bold text-center"
              >
                List an Item
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownload();
                }}
                className="py-2.5 rounded-xl bg-navy text-white text-xs font-bold"
              >
                Download App
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-navy-deep text-white/80 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="col-span-2 md:col-span-1 space-y-3">
              <a href="/" onClick={(e) => linkClick(e, '/')} className="inline-block">
                <img
                  src="/images/usrexo-logo-dark.png"
                  alt="Usrexo — Rent • Share • Earn"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <p className="text-xs text-white/60 leading-relaxed max-w-xs">
                Peer-to-peer rental &amp; sharing marketplace built for safe local access and extra income across India.
              </p>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="font-extrabold text-white uppercase tracking-wider text-[10.5px]">
                Marketplace
              </div>
              <a href="/explore" onClick={(e) => linkClick(e, '/explore')} className="block hover:text-amberbrand">
                Explore Gear
              </a>
              <a href="/how-it-works" onClick={(e) => linkClick(e, '/how-it-works')} className="block hover:text-amberbrand">
                How It Works
              </a>
              <a href="/earn" onClick={(e) => linkClick(e, '/earn')} className="block hover:text-amberbrand">
                Earn as Owner
              </a>
              <a href="/trust" onClick={(e) => linkClick(e, '/trust')} className="block hover:text-amberbrand">
                Trust &amp; Safety
              </a>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="font-extrabold text-white uppercase tracking-wider text-[10.5px]">
                Support
              </div>
              <a
                href={`mailto:${settings.supportEmail}`}
                className="block text-white/70 hover:text-amberbrand"
              >
                {settings.supportEmail}
              </a>
              <a
                href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                className="block text-white/70 hover:text-amberbrand"
              >
                {settings.supportPhone}
              </a>
              <a href="/contact" onClick={(e) => linkClick(e, '/contact')} className="block hover:text-amberbrand">
                Contact &amp; Grievance Desk
              </a>
              <a href="/legal" onClick={(e) => linkClick(e, '/legal')} className="block hover:text-amberbrand">
                Legal Hub
              </a>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="font-extrabold text-white uppercase tracking-wider text-[10.5px]">
                Legal &amp; Policies
              </div>
              <a href="/privacy" onClick={(e) => linkClick(e, '/privacy')} className="block hover:text-amberbrand">
                Privacy Policy
              </a>
              <a href="/terms" onClick={(e) => linkClick(e, '/terms')} className="block hover:text-amberbrand">
                Terms &amp; Conditions
              </a>
              <a href="/refund-policy" onClick={(e) => linkClick(e, '/refund-policy')} className="block hover:text-amberbrand">
                Refund &amp; Deposit Policy
              </a>
              <a href="/delete-account" onClick={(e) => linkClick(e, '/delete-account')} className="block hover:text-amberbrand">
                Delete Account
              </a>
            </div>
          </div>
          <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/50">
            <span>© {new Date().getFullYear()} Usrexo (Appixo Tech). All rights reserved.</span>
            <span>Android &amp; iOS • {SITE_CONFIG.packageId}</span>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      {scrolled && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-navy hover:bg-navy-deep text-white shadow-elevated border border-white/15 flex items-center justify-center transition"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-navy text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-elevated border border-white/10">
          {toastMsg}
        </div>
      )}

      {/* Download / Early Access Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-deep/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onCloseModal}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-phone space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-navy">{modalTitle}</h3>
                <p className="text-xs text-navy/60 mt-0.5">
                  All bookings, OTP handovers &amp; owner payouts happen securely in the mobile app.
                </p>
              </div>
              <button
                onClick={onCloseModal}
                className="p-2 rounded-xl bg-ivory hover:bg-ivory-deep text-navy"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {SITE_CONFIG.playStoreUrl ? (
                <a
                  href={SITE_CONFIG.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-navy text-white text-xs font-bold text-center hover:bg-navy-deep transition"
                >
                  Google Play
                </a>
              ) : (
                <div className="py-3 px-4 rounded-xl bg-ivory border border-ivory-border text-navy/60 text-xs font-bold text-center">
                  Google Play • Soon
                </div>
              )}
              {SITE_CONFIG.appStoreUrl ? (
                <a
                  href={SITE_CONFIG.appStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-navy text-white text-xs font-bold text-center hover:bg-navy-deep transition"
                >
                  App Store
                </a>
              ) : (
                <div className="py-3 px-4 rounded-xl bg-ivory border border-ivory-border text-navy/60 text-xs font-bold text-center">
                  App Store • Soon
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-ivory-border space-y-2.5 text-center">
              <p className="text-[11.5px] text-navy/65">
                Want early beta access before the public store release?
              </p>
              <a
                href={`mailto:${settings.supportEmail}?subject=${encodeURIComponent(
                  'Usrexo Beta Early Access Request',
                )}&body=${encodeURIComponent(
                  'Hi Usrexo team,\n\nPlease share the Android / iOS beta download link.\n\nDevice (Android / iPhone):\nCity:\n',
                )}`}
                className="w-full py-3 rounded-xl bg-amberbrand hover:bg-amberbrand-deep text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition"
              >
                <Mail className="w-4 h-4" />
                Request Beta Access Link
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
