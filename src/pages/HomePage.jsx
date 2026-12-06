import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  PenSquare,
  Store,
  Flame,
  Clock,
  Trophy,
  HelpCircle,
  Film,
  LayoutGrid,
  ShoppingBag,
  Star,
  BellRing,
  Check,
  ArrowRight,
  Play,
} from 'lucide-react';
import { BLOG_CATEGORIES } from '../data/communityData';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/PostCard';

export default function HomePage({ onOpenCompose }) {
  const {
    posts,
    reels,
    pins,
    listings,
    personas,
    storeUrl,
    toggleSubscribe,
    findQueryMatches,
  } = useBlog();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [solverInput, setSolverInput] = useState('');
  const [solverResult, setSolverResult] = useState(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = posts.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.authorCity.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'popular') {
      list = [...list].sort((a, b) => b.likeCount - a.likeCount);
    } else {
      list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return list;
  }, [posts, category, query, sortBy]);

  const leaderboard = useMemo(
    () =>
      [...personas].sort(
        (a, b) => (b.attentionScore || 0) + (b.salesCount || 0) * 0.2 - ((a.attentionScore || 0) + (a.salesCount || 0) * 0.2)
      ),
    [personas]
  );

  const handleSolveQuery = (e) => {
    e.preventDefault();
    if (!solverInput.trim()) return;
    setSolverResult(findQueryMatches(solverInput));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-7">
      {/* Liquid Neumorphic Hero + Single Reel Spotlight */}
      <section className="rounded-3xl neu-surface p-5 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5C46]">
                <Sparkles className="h-3.5 w-3.5" /> Medium · Substack · Pins · Reels · Marketplace
              </span>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-sky-900">
                Creator &amp; Seller Arena
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-[#0B3B2E] sm:text-5xl">
              Aquascape Stories, Living Reels &amp; Rated Marketplace
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#436053]">
              Subscribe to Substack-style plant newsletters, pin inspiring layouts, watch single aquarium reels,
              solve tank problems with real rated sellers, and compete for top creator attention &amp; sales.
            </p>

            {/* Quick Format Jump Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenCompose('post')}
                className="neu-btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <PenSquare className="h-4 w-4" /> Write / Post Reel / Sell
              </button>

              <Link
                to="/reels"
                className="neu-btn-emerald inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <Film className="h-4 w-4" /> Watch Aquarium Reels ({reels.length})
              </Link>

              <Link
                to="/pins"
                className="neu-btn inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E]"
              >
                <LayoutGrid className="h-4 w-4 text-[#0284C7]" /> Pinboard ({pins.length})
              </Link>

              <Link
                to="/marketplace"
                className="neu-btn inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E]"
              >
                <ShoppingBag className="h-4 w-4 text-[#0D5C46]" /> Marketplace ({listings.length})
              </Link>

              {storeUrl && (
                <a
                  href={storeUrl}
                  className="neu-btn inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E]"
                >
                  <Store className="h-4 w-4 text-[#0D5C46]" /> Storefront
                </a>
              )}
            </div>
          </div>

          {/* Attention-Seeking Single Reel Preview Card */}
          {reels[0] && (
            <div
              onClick={() => navigate('/reels')}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br from-[#06392c] via-[#0B3B2E] to-[#0284C7] p-5 text-white shadow-xl transition hover:-translate-y-0.5"
            >
              {reels[0].posterImage && (
                <img
                  src={reels[0].posterImage}
                  alt={reels[0].title}
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-500 group-hover:scale-105"
                />
              )}
              <div className="relative z-10 flex h-full min-h-[210px] flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-[10px] font-extrabold backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse" />
                    Trending Aquarium Reel · {reels[0].views} views
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/25 backdrop-blur-md group-hover:scale-110 transition">
                    <Play className="h-4 w-4 fill-white text-white ml-0.5" />
                  </span>
                </div>

                <div className="space-y-1.5 rounded-2xl bg-black/40 p-3.5 backdrop-blur-md">
                  <p className="text-[11px] font-bold text-[#A7F3D0]">
                    @{reels[0].authorHandle} · {reels[0].duration}
                  </p>
                  <h2 className="font-display text-lg font-bold leading-snug">{reels[0].title}</h2>
                  <p className="text-[11px] text-white/85 line-clamp-2">{reels[0].caption}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Ask a Query → Solve with Blogs + Actual Rated Sellers */}
      <section className="rounded-3xl neu-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#0B3B2E]">
              <HelpCircle className="h-5 w-5 text-[#0284C7]" />
              Solve Your Tank Query &amp; Reach Top-Rated Sellers
            </h2>
            <p className="text-xs text-[#587266]">
              Type any aquarium issue (e.g. <em>hair algae, yellow leaves, lotus soil, shrimp molting</em>) to match
              step-by-step blogs and real people with verified buyer ratings.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {['Hair algae', 'Yellow leaves', 'Bowl lotus', 'Shrimp molting'].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setSolverInput(chip);
                  setSolverResult(findQueryMatches(chip));
                }}
                className="neu-btn rounded-full border px-3 py-1 font-bold text-[#0D5C46]"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSolveQuery} className="flex flex-wrap gap-2">
          <input
            type="text"
            value={solverInput}
            onChange={(e) => setSolverInput(e.target.value)}
            placeholder="Describe your aquarium question or plant problem..."
            className="flex-1 min-w-[220px] rounded-2xl border px-4 py-2.5 text-xs font-semibold"
          />
          <button type="submit" className="neu-btn-primary rounded-2xl px-5 py-2.5 text-xs font-extrabold text-white">
            Find Solution + Expert Sellers
          </button>
        </form>

        {solverResult && (
          <div className="grid gap-4 pt-2 md:grid-cols-2">
            <div className="rounded-2xl neu-inset p-4 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0D5C46]">
                Matched Solution Blogs
              </p>
              {solverResult.matchedPosts.map((p) => (
                <Link
                  key={p.id}
                  to={`/post/${p.slug}`}
                  className="block rounded-xl bg-white p-3 text-xs shadow-xs hover:ring-1 hover:ring-[#0284C7]"
                >
                  <p className="font-extrabold text-[#0B3B2E]">{p.coverEmoji} {p.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#587266] line-clamp-1">{p.excerpt}</p>
                </Link>
              ))}
            </div>

            <div className="rounded-2xl neu-inset p-4 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7]">
                Verified Experts &amp; Rated Sellers Who Solve This
              </p>
              {solverResult.matchedExperts.map((ex) => (
                <Link
                  key={ex.handle}
                  to={`/creator/${ex.handle}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 text-xs shadow-xs hover:ring-1 hover:ring-[#0D5C46]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6F2EC] text-lg">
                      {ex.avatarEmoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[#0B3B2E]">{ex.name}</p>
                      <p className="truncate text-[10px] text-[#587266]">{ex.specialty}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="inline-flex items-center gap-1 font-extrabold text-amber-600">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-500" /> {ex.rating}
                    </p>
                    <p className="text-[10px] text-[#587266]">{ex.salesCount} sold</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Main 2-Column Social Feed + Creator Competition Sidebar */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
        {/* Left: Medium & Substack Style Feed */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    category === cat
                      ? 'neu-btn-primary text-white'
                      : 'neu-btn border text-[#2E4A3E]'
                  }`}
                >
                  {cat}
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
                  placeholder="Search stories, creators, tanks..."
                  className="w-56 rounded-xl border py-2 pl-8 pr-3 text-xs font-semibold"
                />
              </div>
              <div className="inline-flex rounded-xl neu-inset p-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setSortBy('latest')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 ${
                    sortBy === 'latest' ? 'bg-[#0B3B2E] text-white' : 'text-[#355246]'
                  }`}
                >
                  <Clock className="h-3 w-3" /> Latest
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('popular')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 ${
                    sortBy === 'popular' ? 'bg-[#0B3B2E] text-white' : 'text-[#355246]'
                  }`}
                >
                  <Flame className="h-3 w-3" /> Top
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>

        {/* Right Sidebar: Creator Competition Leaderboard & Substack Newsletters */}
        <aside className="space-y-5">
          <div className="rounded-3xl neu-surface p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display flex items-center gap-2 text-base font-bold text-[#0B3B2E]">
                <Trophy className="h-4 w-4 text-amber-500" /> Sales &amp; Attention Race
              </h3>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                Live Rank
              </span>
            </div>
            <p className="text-[11px] text-[#587266]">
              Creators &amp; nurseries compete with helpful blogs, viral single reels, and verified buyer ratings.
            </p>

            <div className="space-y-2.5">
              {leaderboard.map((creator, idx) => (
                <div
                  key={creator.handle}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-white/80 p-3 text-xs shadow-xs"
                >
                  <Link to={`/creator/${creator.handle}`} className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3B2E] text-[10px] font-extrabold text-white">
                      #{idx + 1}
                    </span>
                    <span className="text-lg">{creator.avatarEmoji}</span>
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[#0B3B2E]">{creator.name}</p>
                      <p className="text-[10px] text-[#587266]">
                        ★ {creator.rating} · {creator.salesCount} sold · {creator.attentionScore} pts
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSubscribe(creator.handle)}
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                      creator.isSubscribed
                        ? 'bg-[#E6F2EC] text-[#0D5C46]'
                        : 'neu-btn-primary text-white'
                    }`}
                  >
                    {creator.isSubscribed ? <Check className="h-3 w-3" /> : <BellRing className="h-3 w-3" />}
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenCompose('market')}
              className="neu-btn-emerald w-full rounded-xl py-2.5 text-xs font-extrabold text-white"
            >
              + List Your Scape or Plants to Compete
            </button>
          </div>

          {/* Substack Newsletter Digest Card */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0284C7]">
              Substack-Style Creator Dispatches
            </p>
            <h3 className="font-display text-base font-bold text-[#0B3B2E]">
              Subscribe to Weekly Plant &amp; Lotus Drops
            </h3>
            <p className="text-xs leading-relaxed text-[#436053]">
              Follow top creators to get Sunday tank journals, algae playbooks, and early-bird rare plant bundles.
            </p>
            <Link
              to="/marketplace"
              className="neu-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-extrabold text-[#0B3B2E]"
            >
              Explore Rated Marketplace <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
