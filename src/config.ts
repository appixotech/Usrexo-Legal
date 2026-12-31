export const SITE_CONFIG = {
  apiBaseUrl: (
    import.meta.env.VITE_API_BASE_URL || 'https://usrexo-backend.onrender.com/api/v1'
  ).replace(/\/+$/, ''),
  playStoreUrl: (import.meta.env.VITE_PLAY_STORE_URL || '').trim(),
  appStoreUrl: (import.meta.env.VITE_APP_STORE_URL || '').trim(),
  legalBaseUrl: (import.meta.env.VITE_LEGAL_BASE_URL || '').trim().replace(/\/+$/, ''),
  supportEmail: (import.meta.env.VITE_SUPPORT_EMAIL || 'hello@appixotech.com').trim(),
  supportPhone: (import.meta.env.VITE_SUPPORT_PHONE || '+91 8092107854').trim(),
  packageId: 'in.usrexo.app',
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount || 0));
}
