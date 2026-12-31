# Usrexo-Web — Official Website, Landing Page & Legal Hub

Single unified repo (merged from `Usrexo-Legal` preserving full git history) serving:
- `/` — Marketing landing page (drives **Android `in.usrexo.app`** & **iOS** downloads, live read-only catalog preview, Owner Earnings Calculator, FAQ)
- `/privacy` — Privacy Policy (`public/privacy.html`)
- `/terms` — Terms of Service (`public/terms.html`)
- `/refund-policy` — Refund & Deposit Policy (`public/refund-policy.html`)
- `/delete-account` — Account Deletion Instructions (`public/delete-account.html`)
- `/contact` — Support & Grievance Officer (`public/contact.html`)
- `/legal` — Legal Hub Overview (`public/legal.html`)

## Local Development
```bash
cd Usrexo-Web
npm install
npm run dev
# Opens at http://localhost:5175 (legal pages at /privacy.html, etc. in dev; clean /privacy URLs on Vercel)
```

## Production Build
```bash
npm run build
```

## Vercel Settings (Important After Merging From `Usrexo-Legal`)
Because the existing Vercel project (`https://usrexo-legal.vercel.app`) previously hosted plain static HTML with no build step, open **Vercel → Project Settings → Build & Development Settings** once after pushing:
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

All existing legal URLs (`/privacy`, `/terms`, `/refund-policy`, `/delete-account`, `/contact`) continue working seamlessly with zero downtime!

## Optional Environment Variables (see `.env.example`)
- `VITE_API_BASE_URL` — defaults to `https://usrexo-backend.onrender.com/api/v1`
- `VITE_PLAY_STORE_URL` — set once Play Store listing is live
- `VITE_APP_STORE_URL` — set once App Store listing is live
- `VITE_LEGAL_BASE_URL` — leave blank for same-origin `/privacy`, `/terms`, etc.
