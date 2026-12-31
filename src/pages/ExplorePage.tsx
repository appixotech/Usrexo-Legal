import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Lock, MapPin, Search, Star } from 'lucide-react';
import { formatINR } from '../config';
import type { WebCategory, WebProduct } from '../data/fallback';

interface ExplorePageProps {
  categories: WebCategory[];
  products: WebProduct[];
  isLiveCatalog: boolean;
  search: string;
  onDownload: (platform?: 'android' | 'ios', title?: string) => void;
  onToast: (msg: string) => void;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({
  categories,
  products,
  isLiveCatalog,
  search,
  onDownload,
  onToast,
}) => {
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const [query, setQuery] = useState(params.get('q') || '');
  const [city, setCity] = useState(params.get('city') || 'All Cities');
  const [catId, setCatId] = useState(params.get('cat') || 'all');
  const [sort, setSort] = useState<'featured' | 'low' | 'high' | 'rating'>('featured');

  useEffect(() => {
    setQuery(params.get('q') || '');
    setCity(params.get('city') || 'All Cities');
    setCatId(params.get('cat') || 'all');
  }, [params]);

  const cities = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      const c = (p.city || p.location.split(',')[0] || '').trim();
      if (c) set.add(c);
    });
    return ['All Cities', ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (catId !== 'all' && p.categoryId !== catId) return false;
      if (
        city !== 'All Cities' &&
        !`${p.city || ''} ${p.location}`.toLowerCase().includes(city.toLowerCase())
      ) {
        return false;
      }
      if (q && !`${p.name} ${p.description || ''} ${p.location}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    if (sort === 'low') return [...list].sort((a, b) => a.dailyPrice - b.dailyPrice);
    if (sort === 'high') return [...list].sort((a, b) => b.dailyPrice - a.dailyPrice);
    if (sort === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, city, catId, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-amberbrand-deep">
            {isLiveCatalog ? 'Live Catalog Preview' : 'Featured Catalog Preview'}
            {isLiveCatalog && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
            Explore rentals near you
          </h1>
          <p className="text-sm text-navy/65 mt-1">
            Browse available items here — tap any listing to book securely inside the Usrexo app.
          </p>
        </div>
        <button
          onClick={() => onDownload()}
          className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-deep text-white text-xs font-bold"
        >
          Open in Mobile App
        </button>
      </div>

      {/* Filters bar */}
      <div className="bg-white rounded-2xl border border-ivory-border p-4 shadow-card space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-navy/40 absolute left-3.5 top-3" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cameras, laptops, drills, tents..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ivory border border-ivory-border text-sm outline-none focus:border-navy"
            />
          </div>
          <div className="md:col-span-3 relative">
            <MapPin className="w-4 h-4 text-amberbrand absolute left-3.5 top-3" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-ivory border border-ivory-border text-sm font-semibold text-navy outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-ivory-border text-sm font-semibold text-navy outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCatId('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
              catId === 'all'
                ? 'bg-navy text-white'
                : 'bg-ivory text-navy/70 hover:bg-ivory-deep'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                if (!c.active) {
                  onToast(c.launchNote || `${c.name} unlocks after verification rollout.`);
                  return;
                }
                setCatId(c.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 transition ${
                catId === c.id
                  ? 'bg-navy text-white'
                  : !c.active
                  ? 'bg-ivory/60 text-navy/45 border border-dashed border-ivory-border'
                  : 'bg-ivory text-navy/70 hover:bg-ivory-deep'
              }`}
            >
              {!c.active && <Lock className="w-3 h-3" />}
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="text-xs font-bold text-navy/55">
        Showing {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-ivory-border p-12 text-center space-y-3">
          <div className="text-base font-extrabold text-navy">No rentals match your search</div>
          <p className="text-xs text-navy/60">Try clearing filters or browsing all cities.</p>
          <button
            onClick={() => {
              setQuery('');
              setCity('All Cities');
              setCatId('all');
            }}
            className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((p) => (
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
      )}
    </div>
  );
};
