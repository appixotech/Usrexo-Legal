import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  type WebCategory,
  type WebProduct,
  type WebSettings,
} from '../data/fallback';

const CONDITION_LABELS: Record<string, string> = {
  BRAND_NEW: 'Brand New',
  LIKE_NEW: 'Like New',
  GOOD: 'Good',
  FAIR: 'Fair',
};

function mapCondition(raw?: string): string {
  if (!raw) return 'Verified';
  return CONDITION_LABELS[raw] || raw.replace(/_/g, ' ');
}

export interface CatalogData {
  categories: WebCategory[];
  products: WebProduct[];
  settings: WebSettings;
  isLiveCatalog: boolean;
}

export function useCatalog(): CatalogData {
  const [categories, setCategories] = useState<WebCategory[]>(FALLBACK_CATEGORIES);
  const [products, setProducts] = useState<WebProduct[]>(FALLBACK_PRODUCTS);
  const [settings, setSettings] = useState<WebSettings>({
    commissionPercent: 10,
    freeCancellationHours: 24,
    supportEmail: SITE_CONFIG.supportEmail,
    supportPhone: SITE_CONFIG.supportPhone,
  });
  const [isLiveCatalog, setIsLiveCatalog] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch(`${SITE_CONFIG.apiBaseUrl}/home`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(
            data.categories.map((c: any) => ({
              id: String(c.id),
              name: String(c.name || ''),
              slug: String(c.slug || '').toLowerCase(),
              active: c.active === true,
              launchNote: c.launchNote || null,
            })),
          );
        }
        const rawProducts = [
          ...(Array.isArray(data.featuredProducts) ? data.featuredProducts : []),
          ...(Array.isArray(data.recentProducts) ? data.recentProducts : []),
        ];
        if (rawProducts.length > 0) {
          const seen = new Set<string>();
          const mapped: WebProduct[] = [];
          for (const p of rawProducts) {
            const id = String(p.id || '');
            if (!id || seen.has(id)) continue;
            seen.add(id);
            const img =
              (Array.isArray(p.images) && p.images[0]?.url) ||
              p.imageUrl ||
              '/images/camera-canon-r50.jpg';
            mapped.push({
              id,
              name: String(p.name || 'Rental Item'),
              description: p.description ? String(p.description) : '',
              categoryId: p.categoryId ? String(p.categoryId) : undefined,
              dailyPrice: Number(p.dailyPrice || 0),
              securityDeposit: Number(p.securityDeposit || 0),
              location: String(p.location || p.city || 'India'),
              city: p.city ? String(p.city) : undefined,
              condition: mapCondition(p.condition),
              rating: Number(p.rating ?? 5),
              imageUrl: String(img),
            });
          }
          if (mapped.length > 0) {
            setProducts(mapped);
            setIsLiveCatalog(true);
          }
        }
        if (data.settings) {
          setSettings((prev) => ({
            commissionPercent:
              typeof data.settings.commissionPercent === 'number'
                ? data.settings.commissionPercent
                : prev.commissionPercent,
            freeCancellationHours:
              typeof data.settings.freeCancellationHours === 'number'
                ? data.settings.freeCancellationHours
                : prev.freeCancellationHours,
            supportEmail:
              (data.settings.supportEmail || '').trim() || prev.supportEmail,
            supportPhone:
              (data.settings.supportPhone || '').trim() || prev.supportPhone,
          }));
        }
      })
      .catch(() => {
        // Keep curated fallback data cleanly if backend is sleeping/offline
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return { categories, products, settings, isLiveCatalog };
}
