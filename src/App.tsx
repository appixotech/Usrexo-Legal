import { useEffect, useState } from 'react';
import { SITE_CONFIG } from './config';
import { Layout } from './components/Layout';
import { useCatalog } from './hooks/useCatalog';
import { useRouter } from './router';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { EarnPage } from './pages/EarnPage';
import { TrustPage } from './pages/TrustPage';
import { LegalPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

const LEGAL_PATHS = new Set([
  '/legal',
  '/privacy',
  '/terms',
  '/refund-policy',
  '/delete-account',
  '/contact',
]);

const PAGE_META: Record<string, { title: string; desc: string }> = {
  '/': {
    title: 'Usrexo — Rent, Share & Earn | Peer-to-Peer Rental Marketplace',
    desc: 'Rent verified cameras, laptops, power tools, camping gear, and home essentials nearby — or earn by listing unused items.',
  },
  '/explore': {
    title: 'Explore Rentals — Usrexo',
    desc: 'Browse available cameras, electronics, power tools, outdoor gear & home essentials on Usrexo.',
  },
  '/how-it-works': {
    title: 'How It Works — Usrexo',
    desc: 'Learn how OTP-protected handovers, refundable deposits, and direct UPI payouts work for Renters and Owners.',
  },
  '/earn': {
    title: 'Earn as Owner — Usrexo',
    desc: 'Estimate your monthly income from idle cameras, laptops, drills & outdoor gear using the Usrexo Earnings Calculator.',
  },
  '/trust': {
    title: 'Trust & Safety — Usrexo',
    desc: 'Explore 4-digit OTP verification, condition proof photos, refundable deposits, and dispute protection on Usrexo.',
  },
  '/legal': {
    title: 'Legal Hub — Usrexo',
    desc: 'Official Privacy Policy, Terms & Conditions, Refund & Deposit Policy, Account Deletion, and Grievance Desk.',
  },
  '/privacy': {
    title: 'Privacy Policy — Usrexo',
    desc: 'How Usrexo (Appixo Tech) collects, uses, stores, and protects personal data in India.',
  },
  '/terms': {
    title: 'Terms & Conditions — Usrexo',
    desc: 'Terms governing Usrexo peer-to-peer rental bookings, fees, OTP handovers, and disputes.',
  },
  '/refund-policy': {
    title: 'Refund & Deposit Policy — Usrexo',
    desc: 'Free cancellation window, refund timelines, refundable security deposits, and owner payout cooling rules.',
  },
  '/delete-account': {
    title: 'Delete Account — Usrexo',
    desc: 'Instructions to permanently delete your Usrexo account directly in-app or via email.',
  },
  '/contact': {
    title: 'Contact & Grievance Desk — Usrexo',
    desc: 'Reach Usrexo Care Desk and Grievance Officer at hello@appixotech.com or +91 8092107854.',
  },
};

export default function App() {
  const { route, navigate } = useRouter();
  const { categories, products, settings, isLiveCatalog } = useCatalog();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Get the Usrexo App');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const meta = PAGE_META[route.pathname] || {
      title: 'Page Not Found — Usrexo',
      desc: 'This page could not be found on Usrexo.',
    };
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.desc);
  }, [route.pathname]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((cur) => (cur === msg ? null : cur)), 3200);
  };

  const handleDownload = (platform?: 'android' | 'ios', title?: string) => {
    if (platform === 'android' && SITE_CONFIG.playStoreUrl) {
      window.open(SITE_CONFIG.playStoreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (platform === 'ios' && SITE_CONFIG.appStoreUrl) {
      window.open(SITE_CONFIG.appStoreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalTitle(title || 'Get the Usrexo App');
    setModalOpen(true);
  };

  const isEmbed = new URLSearchParams(route.search).get('embed') === '1';

  const renderPage = () => {
    if (route.pathname === '/') {
      return (
        <HomePage
          categories={categories}
          products={products}
          settings={settings}
          isLiveCatalog={isLiveCatalog}
          navigate={navigate}
          onDownload={handleDownload}
          onToast={showToast}
        />
      );
    }
    if (route.pathname === '/explore') {
      return (
        <ExplorePage
          categories={categories}
          products={products}
          isLiveCatalog={isLiveCatalog}
          search={route.search}
          onDownload={handleDownload}
          onToast={showToast}
        />
      );
    }
    if (route.pathname === '/how-it-works') {
      return (
        <HowItWorksPage
          settings={settings}
          navigate={navigate}
          onDownload={handleDownload}
        />
      );
    }
    if (route.pathname === '/earn') {
      return <EarnPage settings={settings} onDownload={handleDownload} />;
    }
    if (route.pathname === '/trust') {
      return <TrustPage navigate={navigate} />;
    }
    if (LEGAL_PATHS.has(route.pathname)) {
      return (
        <LegalPage
          pathname={route.pathname}
          embed={isEmbed}
          settings={settings}
          navigate={navigate}
          onToast={showToast}
        />
      );
    }
    return <NotFoundPage navigate={navigate} />;
  };

  return (
    <Layout
      pathname={route.pathname}
      embed={isEmbed}
      navigate={navigate}
      settings={settings}
      onDownload={handleDownload}
      modalOpen={modalOpen}
      modalTitle={modalTitle}
      onCloseModal={() => setModalOpen(false)}
      toastMsg={toastMsg}
    >
      {renderPage()}
    </Layout>
  );
}
