import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Star,
  MapPin,
  MessageCircle,
  Plus,
  TrendingUp,
  Search,
  Store,
  Award,
} from 'lucide-react';
import { MARKET_CATEGORIES } from '../data/communityData';
import { useBlog } from '../context/BlogContext';
import { buildWhatsAppLink } from '../utils/storeBridge';

export default function MarketplacePage({ onOpenCompose }) {
  const { listings, storeUrl, addListingReview } = useBlog();
  const [cat, setCat] = useState('All Listings');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('rated');
  const [reviewOpenId, setReviewOpenId] = useState(null);
  const [revForm, setRevForm] = useState({ buyer: '', rating: 5, text: '' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = listings.filter((item) => {
      if (cat !== 'All Listings' && item.category !== cat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q)
      );
    });
    if (sortBy === 'price_low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'sales') {
      list = [...list].sort((a, b) => b.liveSales - a.liveSales);
    } else {
      list = [...list].sort((a, b) => b.liveRating - a.liveRating || b.liveSales - a.liveSales);
    }
    return list;
  }, [listings, cat, query, sortBy]);

  const handleReviewSubmit = (e, listingId) => {
    e.preventDefault();
    if (!revForm.text.trim()) return;
    addListingReview(listingId, revForm);
    setRevForm({ buyer: '', rating: 5, text: '' });
    setReviewOpenId(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl neu-surface p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold text-[#0D5C46]">
            <Award className="h-3.5 w-3.5" /> Creator Marketplace &amp; Personal Aquascape Investments
          </span>
          <h1 className="font-display text-2xl font-bold text-[#0B3B2E] sm:text-3xl">
            Buy Directly from Top-Rated Aquascapers &amp; MoonStar Nursery
          </h1>
          <p className="text-xs leading-relaxed text-[#436053]">
            Creators compete on live buyer ratings, plant health, and custom scape investments. Every listing links
            directly to a real seller persona with verified sales reviews.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {storeUrl && (
            <a href={storeUrl} className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E]">
              <Store className="h-4 w-4 text-[#0D5C46]" /> Storefront Catalog
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpenCompose('market')}
            className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white"
          >
            <Plus className="h-4 w-4" /> Sell Plants / Scape Investment
          </button>
        </div>
      </section>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {MARKET_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                cat === c ? 'neu-btn-primary text-white' : 'neu-btn border text-[#2E4A3E]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#587266]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, scapes, seller..."
              className="w-56 rounded-xl border py-2 pl-8 pr-3 text-xs font-semibold"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border px-3 py-2 text-xs font-bold"
          >
            <option value="rated">Top Rated Sellers</option>
            <option value="sales">Most Sold</option>
            <option value="price_low">Price: Low to High</option>
          </select>
        </div>
      </div>

      {/* Marketplace Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const waBuy = buildWhatsAppLink(
            `Hi ${item.sellerName}, I want to buy "${item.title}" (₹${item.price}) listed on Blogina Marketplace!`
          );
          const isReviewing = reviewOpenId === item.id;

          return (
            <div key={item.id} className="rounded-3xl neu-surface overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-44 w-full bg-gradient-to-br from-[#0B3B2E] via-[#0D5C46] to-[#0284C7] flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-6xl drop-shadow-lg">{item.emoji}</span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0B3B2E]">
                    {item.badge}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-bold backdrop-blur-md">
                      <MapPin className="h-3 w-3 text-[#7EE2B8]" /> {item.city}
                    </span>
                    <div className="text-right">
                      {item.originalPrice > item.price && (
                        <span className="block text-[10px] line-through text-white/75">₹{item.originalPrice}</span>
                      )}
                      <span className="text-lg font-extrabold text-[#FDE68A]">₹{item.price}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <Link
                      to={`/creator/${item.sellerHandle}`}
                      className="font-extrabold text-[#0D5C46] hover:underline truncate"
                    >
                      Sold by {item.sellerName} →
                    </Link>
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                      {item.liveRating} ({item.liveSales} sold)
                    </span>
                  </div>

                  <h2 className="font-display text-base font-bold leading-snug text-[#0B3B2E]">
                    {item.title}
                  </h2>

                  <p className="text-xs leading-relaxed text-[#436053]">{item.description}</p>

                  {item.investmentNote && (
                    <div className="flex items-start gap-2 rounded-2xl neu-inset p-2.5 text-[11px] font-semibold text-[#0D5C46]">
                      <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{item.investmentNote}</span>
                    </div>
                  )}

                  {item.allReviews.length > 0 && (
                    <div className="rounded-2xl bg-white/80 p-3 text-[11px] space-y-1">
                      <p className="font-extrabold text-[#0B3B2E]">
                        Latest Buyer Rating ({item.allReviews[0].rating}★ · {item.allReviews[0].buyer}):
                      </p>
                      <p className="text-[#436053] italic">"{item.allReviews[0].text}"</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-[#E5ECE8] p-4 space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={waBuy}
                    target="_blank"
                    rel="noreferrer"
                    className="neu-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Buy / Inquire
                  </a>
                  <button
                    type="button"
                    onClick={() => setReviewOpenId(isReviewing ? null : item.id)}
                    className="neu-btn inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-extrabold text-[#0B3B2E]"
                  >
                    <Star className="h-3.5 w-3.5 text-amber-500" /> Rate Seller
                  </button>
                </div>

                {isReviewing && (
                  <form onSubmit={(e) => handleReviewSubmit(e, item.id)} className="rounded-2xl neu-inset p-3 space-y-2 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Your name"
                        value={revForm.buyer}
                        onChange={(e) => setRevForm({ ...revForm, buyer: e.target.value })}
                        className="rounded-xl border px-2.5 py-1.5"
                      />
                      <select
                        value={revForm.rating}
                        onChange={(e) => setRevForm({ ...revForm, rating: Number(e.target.value) })}
                        className="rounded-xl border px-2.5 py-1.5 font-bold"
                      >
                        <option value={5}>★★★★★ (5/5)</option>
                        <option value={4}>★★★★☆ (4/5)</option>
                        <option value={3}>★★★☆☆ (3/5)</option>
                      </select>
                    </div>
                    <input
                      required
                      type="text"
                      placeholder="Review on plant health, packing & delivery..."
                      value={revForm.text}
                      onChange={(e) => setRevForm({ ...revForm, text: e.target.value })}
                      className="w-full rounded-xl border px-2.5 py-1.5"
                    />
                    <button type="submit" className="neu-btn-primary w-full rounded-xl py-1.5 font-extrabold text-white">
                      Submit Verified Rating
                    </button>
                  </form>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
