import React from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  Mail,
  Phone,
  RefreshCcw,
  Scale,
  Shield,
  Trash2,
} from 'lucide-react';
import type { WebSettings } from '../data/fallback';

interface LegalPageProps {
  pathname: string;
  embed?: boolean;
  settings: WebSettings;
  navigate: (to: string) => void;
  onToast: (msg: string) => void;
}

const LEGAL_NAV = [
  { to: '/legal', label: 'Legal Hub', icon: Scale },
  { to: '/privacy', label: 'Privacy Policy', icon: Shield },
  { to: '/terms', label: 'Terms & Conditions', icon: FileText },
  { to: '/refund-policy', label: 'Refund & Deposit Policy', icon: RefreshCcw },
  { to: '/delete-account', label: 'Delete Account', icon: Trash2 },
  { to: '/contact', label: 'Contact & Grievance', icon: Mail },
];

export const LegalPage: React.FC<LegalPageProps> = ({ pathname, embed = false, settings, navigate, onToast }) => {
  const copyValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onToast(`Copied ${label}: ${value}`);
    } catch {
      onToast(`Could not copy ${label}`);
    }
  };
  const linkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(embed ? `${to}${to.includes('?') ? '&' : '?'}embed=1` : to);
  };

  return (
    <div className={embed ? 'px-4 sm:px-6 py-4 max-w-3xl mx-auto' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14'}>
      <div className={embed ? '' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'}>
        {/* Sidebar Navigation (hidden inside Mobile App WebView ?embed=1) */}
        {!embed && (
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white rounded-2xl border border-ivory-border p-3 shadow-card space-y-1">
          <div className="px-3 pt-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-widest text-navy/45">
            Trust &amp; Legal Center
          </div>
          {LEGAL_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => linkClick(e, item.to)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-navy/75 hover:bg-ivory hover:text-navy'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-amberbrand' : 'text-navy/45'}`} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </aside>
        )}

        {/* Main Legal Document Card */}
        <div className={embed ? '' : 'lg:col-span-9'}>
          {pathname === '/legal' && (
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
                  Usrexo Policies
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
                  Trust, Legal &amp; Policies Hub
                </h1>
                <p className="text-sm text-navy/65 mt-2 max-w-2xl">
                  Official policies for the Usrexo peer-to-peer rental marketplace operated by Appixo Tech in India.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    to: '/privacy',
                    icon: Shield,
                    title: 'Privacy Policy',
                    desc: 'How we collect, use, store, and protect your data under India’s DPDP Act, 2023.',
                  },
                  {
                    to: '/terms',
                    icon: FileText,
                    title: 'Terms & Conditions',
                    desc: 'Eligibility, owner/renter responsibilities, OTP handovers, fees, and dispute rules.',
                  },
                  {
                    to: '/refund-policy',
                    icon: RefreshCcw,
                    title: 'Refund & Deposit Policy',
                    desc: 'Free cancellation window, refundable security deposits, timelines, and payout settlement.',
                  },
                  {
                    to: '/delete-account',
                    icon: Trash2,
                    title: 'Delete Account',
                    desc: 'Delete your account instantly in-app or submit an email deletion request.',
                  },
                  {
                    to: '/contact',
                    icon: Mail,
                    title: 'Contact & Grievance Desk',
                    desc: 'Direct email, phone, in-app ticket guidance, and Grievance Officer contact.',
                  },
                ].map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <a
                      key={tile.to}
                      href={tile.to}
                      onClick={(e) => linkClick(e, tile.to)}
                      className="group bg-white rounded-2xl border border-ivory-border p-5 shadow-card hover:shadow-elevated hover:border-navy/25 transition space-y-2.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-navy-soft text-navy flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-base font-extrabold text-navy flex items-center justify-between">
                        <span>{tile.title}</span>
                        <ArrowRight className="w-4 h-4 text-amberbrand-deep group-hover:translate-x-0.5 transition" />
                      </h2>
                      <p className="text-xs text-navy/65 leading-relaxed">{tile.desc}</p>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {pathname === '/privacy' && (
            <article className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-10 shadow-card legal-prose space-y-4">
              <div className="border-b border-ivory-border pb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">Privacy Policy</h1>
                <p className="text-xs text-navy/55 mt-1">
                  Effective &amp; Last Updated: December 25, 2026 • Appixo Tech (Usrexo)
                </p>
              </div>
              <p>
                Usrexo (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy. This Privacy Policy explains how we collect, use, store, and protect information when you use the Usrexo mobile app and related services in India, in alignment with the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian IT rules.
              </p>
              <h2>1. Information We Collect</h2>
              <ul>
                <li><strong>Account &amp; Identity:</strong> Name, email address, profile photo, and mobile number (via Google Sign-In, Apple Sign-In, or OTP login).</li>
                <li><strong>Location &amp; Addresses:</strong> Saved pickup/delivery addresses and optional GPS coordinates when you choose &quot;Use Current Location&quot; or pick a location via Google Maps to show nearby rentals. Exact owner addresses are not shown publicly before a booking is confirmed and paid.</li>
                <li><strong>Listings, Bookings &amp; Chat:</strong> Product photos, descriptions, handover/return condition photos, booking dates, OTP verification timestamps, reviews, and in-app chat messages.</li>
                <li><strong>Payment References:</strong> Transaction amounts, payment status, method, and Razorpay reference IDs. <strong>We do not store raw debit/credit card numbers, CVVs, or UPI PINs.</strong></li>
                <li><strong>Device &amp; Push Notifications:</strong> Firebase Cloud Messaging (FCM) tokens so we can deliver booking, payment, and chat alerts.</li>
              </ul>
              <h2>2. How We Use Your Information</h2>
              <ul>
                <li>To operate the marketplace, match renters with nearby owners, and process bookings and payouts.</li>
                <li>To prevent fraud using 4-digit handover/return OTPs, condition photos, and moderation reviews.</li>
                <li>To send essential transactional alerts, chat notifications, and respond to support tickets.</li>
                <li>To comply with Indian tax, accounting, and legal obligations.</li>
              </ul>
              <h2>3. Service Providers We Share With</h2>
              <ul>
                <li><strong>Firebase (Google):</strong> Authentication &amp; push notification delivery (FCM).</li>
                <li><strong>Razorpay:</strong> Payment processing, verification, and refunds.</li>
                <li><strong>Cloudinary:</strong> Secure storage of product, avatar, and condition photos.</li>
                <li><strong>Google Maps Platform:</strong> Address autocomplete and reverse geocoding (proxied via our backend server).</li>
              </ul>
              <p>We never sell your personal data to third-party advertisers.</p>
              <h2>4. Data Retention &amp; Account Deletion</h2>
              <p>
                We keep your account data while your account is active. You may permanently delete your account inside the app at <strong>Profile → Delete Account</strong> or by visiting{' '}
                <a href="/delete-account" onClick={(e) => linkClick(e, '/delete-account')} className="text-amberbrand-deep font-bold underline">
                  /delete-account
                </a>
                . Personal identifiers (name, phone, email, Google/Apple IDs, photo, saved addresses, and push tokens) are anonymized or removed, while immutable transaction records required by law are retained.
              </p>
              <h2>5. Security</h2>
              <p>
                All app traffic uses encrypted HTTPS/TLS. Authentication tokens are stored securely on your device, and server-side API keys (including Razorpay, Cloudinary, and Google Maps) are never embedded in the mobile app.
              </p>
              <h2>6. Contact &amp; Grievance Officer</h2>
              <p>
                For privacy requests, data corrections, or grievances, contact us at:<br />
                Email: <a href={`mailto:${settings.supportEmail}`} className="text-amberbrand-deep font-bold underline">{settings.supportEmail}</a><br />
                Phone: {settings.supportPhone}
              </p>
            </article>
          )}

          {pathname === '/terms' && (
            <article className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-10 shadow-card legal-prose space-y-4">
              <div className="border-b border-ivory-border pb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">Terms &amp; Conditions</h1>
                <p className="text-xs text-navy/55 mt-1">
                  Effective &amp; Last Updated: December 25, 2026 • Appixo Tech (Usrexo)
                </p>
              </div>
              <p>
                By creating an account or using Usrexo, you agree to these Terms &amp; Conditions. Usrexo operates as a peer-to-peer online rental marketplace intermediary connecting independent product owners (&quot;Owners&quot;) with renters (&quot;Renters&quot;).
              </p>
              <h2>1. Unified Account &amp; Eligibility</h2>
              <ul>
                <li>Users must be at least 18 years old and legally capable of entering contracts in India.</li>
                <li>One Usrexo account supports both Renting and Listing items. You are responsible for keeping your account details accurate and secure.</li>
              </ul>
              <h2>2. Owner Responsibilities</h2>
              <ul>
                <li>You must legally own or have explicit authority to rent every item you list (Ownership Declaration).</li>
                <li>Listings must include accurate descriptions, clear real photos, fair pricing, and any minimum rental duration.</li>
                <li>Prohibited items include weapons, illegal goods, stolen property, hazardous chemicals, or unverified regulated vehicles.</li>
              </ul>
              <h2>3. Renter Responsibilities</h2>
              <ul>
                <li>Treat rented items with care, follow owner instructions, and return items on time with all included accessories.</li>
                <li>Do not sub-rent, pawn, tamper with, or illegally use any rented item.</li>
              </ul>
              <h2>4. Bookings, Pricing &amp; OTP Verification</h2>
              <ul>
                <li>Prices are computed server-side using the owner&apos;s configured daily rate (plus optional weekly discount or same-day hourly rate) and refundable security deposit.</li>
                <li><strong>Handover &amp; Return:</strong> Both parties must verify pickup and return using the 4-digit OTP and condition photos inside the app. These serve as primary evidence in case of damage or late-return disputes.</li>
              </ul>
              <h2>5. Platform Fees &amp; Payouts</h2>
              <p>
                Usrexo charges a platform commission (displayed transparently to owners when listing) on rental charges. Security deposits are never subject to commission and are tracked separately for refund. Completed owner payouts undergo a 24-hour cooling window prior to settlement.
              </p>
              <h2>6. Disputes, Suspension &amp; Liability</h2>
              <p>
                Usrexo may pause listings, hold payouts/deposits during active disputes, or suspend accounts that violate these Terms. While we facilitate mediation using booking timelines, OTP logs, and condition photos, Owners and Renters remain responsible for the physical condition and lawful use of rented items.
              </p>
              <h2>7. Governing Law</h2>
              <p>
                These Terms are governed by the laws of India. Any disputes are subject to the jurisdiction of competent courts in India. Contact:{' '}
                <a href={`mailto:${settings.supportEmail}`} className="text-amberbrand-deep font-bold underline">
                  {settings.supportEmail}
                </a>
                .
              </p>
            </article>
          )}

          {pathname === '/refund-policy' && (
            <article className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-10 shadow-card legal-prose space-y-4">
              <div className="border-b border-ivory-border pb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
                  Cancellation, Refund &amp; Security Deposit Policy
                </h1>
                <p className="text-xs text-navy/55 mt-1">
                  Effective &amp; Last Updated: December 25, 2026 • Appixo Tech (Usrexo)
                </p>
              </div>
              <h2>1. Before Owner Acceptance</h2>
              <p>
                Sending a booking request charges <strong>₹0</strong>. You only pay after the owner accepts your request.
              </p>
              <h2>2. Cancellation &amp; Rental Refunds</h2>
              <ul>
                <li><strong>Free Cancellation Window:</strong> Renters may cancel free of charge up to <strong>24 hours</strong> before the rental start date (unless modified in live app terms).</li>
                <li><strong>Owner Cancellation / Rejection:</strong> If an owner rejects or cancels a confirmed booking, the renter receives a <strong>100% refund</strong> of the rental fee and security deposit.</li>
                <li><strong>Late Cancellation:</strong> Cancellations inside the 24-hour window or after handover may incur partial or no rental refund depending on booking status.</li>
              </ul>
              <h2 id="deposit">3. Security Deposit Policy</h2>
              <ul>
                <li>Security deposits are collected along with rental payment via Razorpay and tracked separately from rental revenue.</li>
                <li>After the owner verifies the 4-digit <strong>Return OTP</strong> and confirms item condition, the full deposit is released for refund.</li>
                <li>If damage, missing accessories, or late return is reported with condition-photo evidence, the deposit may be held temporarily until Usrexo Admin resolves the dispute.</li>
              </ul>
              <h2>4. Refund Timelines</h2>
              <p>
                Approved refunds are initiated back to the original payment method (UPI, Card, Net Banking, or Wallet) and typically reflect within <strong>5–7 business days</strong> depending on your bank or payment provider.
              </p>
              <h2>5. Owner Payout Settlement</h2>
              <p>
                Net rental earnings (after platform commission) remain in <strong>Pending</strong> status for a 24-hour cooling/dispute window after rental completion before being eligible for settlement.
              </p>
              <div className="rounded-2xl bg-amberbrand-soft border border-amberbrand/30 p-4 text-xs sm:text-[13px] text-navy">
                Need help with a refund or deposit? Submit a ticket inside <strong>App → Profile → Help &amp; Support</strong> or email{' '}
                <a href={`mailto:${settings.supportEmail}`} className="text-amberbrand-deep font-bold underline">
                  {settings.supportEmail}
                </a>{' '}
                with your booking code (e.g., <code className="font-mono font-bold">USX-1234</code>).
              </div>
            </article>
          )}

          {pathname === '/delete-account' && (
            <article className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-10 shadow-card legal-prose space-y-4">
              <div className="border-b border-ivory-border pb-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
                  Request Account Deletion
                </h1>
                <p className="text-xs text-navy/55 mt-1">
                  Effective &amp; Last Updated: December 25, 2026 • Appixo Tech (Usrexo)
                </p>
              </div>
              <p>
                You can permanently delete your Usrexo account and associated personal data at any time.
              </p>
              <h2>Option 1: Delete Directly Inside the App (Instant)</h2>
              <ol>
                <li>Open the <strong>Usrexo</strong> app and sign in to your account.</li>
                <li>Go to the <strong>Profile</strong> tab.</li>
                <li>Scroll to the bottom and tap <strong>Delete Account</strong>.</li>
                <li>Confirm deletion in the prompt.</li>
              </ol>
              <h2>Option 2: Request Deletion via Email</h2>
              <p>
                If you no longer have access to the app, send an email from your registered email address to{' '}
                <a href={`mailto:${settings.supportEmail}`} className="text-amberbrand-deep font-bold underline">
                  {settings.supportEmail}
                </a>{' '}
                with the subject <strong>&quot;Delete My Usrexo Account&quot;</strong>. We will process your request within 7 business days.
              </p>
              <h2>What Happens When Your Account Is Deleted</h2>
              <ul>
                <li><strong>Removed / Anonymized Immediately:</strong> Name (replaced with &quot;Deleted User&quot;), phone number, email address, Google/Apple/Firebase identifiers, profile photo, saved addresses, and push notification tokens (FCM).</li>
                <li><strong>Listings:</strong> Active or pending listings owned by you are paused and removed from public search.</li>
                <li><strong>Retained for Legal Compliance:</strong> Historical booking invoices, payment references, and audit logs required for Indian accounting/tax law are kept in anonymized form.</li>
              </ul>
              <div className="rounded-2xl bg-amberbrand-soft border border-amberbrand/30 p-4 text-xs sm:text-[13px] text-navy">
                <strong>Note:</strong> Accounts with <strong>active bookings</strong> or <strong>pending payouts</strong> cannot be deleted until all ongoing rentals and settlements are completed.
              </div>
            </article>
          )}

          {pathname === '/contact' && (
            <div className="space-y-5">
              <div className="bg-white rounded-3xl border border-ivory-border p-6 sm:p-10 shadow-card legal-prose space-y-5">
                <div className="border-b border-ivory-border pb-4">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
                    Contact Us &amp; Grievance Officer
                  </h1>
                  <p className="text-xs text-navy/55 mt-1">
                    Usrexo Care Desk • Operated by Appixo Tech
                  </p>
                </div>
                <p>
                  Have a question about a booking, security deposit, payout, refund, or your privacy rights? Reach out using any channel below:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
                  <div className="rounded-2xl bg-ivory border border-ivory-border p-5 flex items-start justify-between gap-3">
                    <a
                      href={`mailto:${settings.supportEmail}`}
                      className="flex items-start gap-3 min-w-0"
                    >
                      <div className="w-10 h-10 rounded-xl bg-navy text-amberbrand flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-navy/50">
                          Support Email
                        </div>
                        <div className="text-sm font-extrabold text-navy mt-0.5 break-all">
                          {settings.supportEmail}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyValue(settings.supportEmail, 'email')}
                      title="Copy email"
                      className="p-2 rounded-lg bg-white border border-ivory-border text-navy/60 hover:text-navy shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="rounded-2xl bg-ivory border border-ivory-border p-5 flex items-start justify-between gap-3">
                    <a
                      href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                      className="flex items-start gap-3 min-w-0"
                    >
                      <div className="w-10 h-10 rounded-xl bg-amberbrand-soft text-amberbrand-deep flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-navy/50">
                          Support Phone
                        </div>
                        <div className="text-sm font-extrabold text-navy mt-0.5">
                          {settings.supportPhone}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyValue(settings.supportPhone, 'phone')}
                      title="Copy phone"
                      className="p-2 rounded-lg bg-white border border-ivory-border text-navy/60 hover:text-navy shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <ul>
                  <li><strong>In-App Tickets:</strong> Open <strong>Profile → Help &amp; Support</strong> to submit and track tickets directly.</li>
                  <li><strong>Response Time:</strong> Within 24–48 business hours (urgent handover/dispute issues prioritized).</li>
                </ul>

                <h2>Grievance Redressal (India)</h2>
                <p>
                  In accordance with applicable Indian IT and Consumer Protection rules, any privacy or platform grievance may be emailed to our Grievance Officer at{' '}
                  <a href={`mailto:${settings.supportEmail}`} className="text-amberbrand-deep font-bold underline">
                    {settings.supportEmail}
                  </a>{' '}
                  with your booking code or registered email address.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
