import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  PenSquare,
  Store,
  Trophy,
  HelpCircle,
  Film,
  LayoutGrid,
  ShoppingBag,
  Star,
  BellRing,
  Check,
  ImagePlus,
  Smile,
  Send,
  Newspaper,
  GitBranch,
  Hash,
  X,
} from 'lucide-react';
import { COMMENT_EMOJIS, VIRAL_REEL_HASHTAGS } from '../data/communityData';
import { useBlog } from '../context/BlogContext';
import RiverFeedCard from '../components/RiverFeedCard';

const RIVER_FILTERS = [
  { id: 'all', label: 'All River' },
  { id: 'post', label: 'Blogs & Posts' },
  { id: 'reel', label: 'Reels' },
  { id: 'pin', label: 'Pins' },
  { id: 'market', label: 'Marketplace' },
];

export default function HomePage({ onOpenCompose, onOpenSuggestions }) {
  const {
    myPersona,
    posts,
    reels,
    pins,
    listings,
    personas,
    storeUrl,
    toggleSubscribe,
    createQuickPost,
    findQueryMatches,
    showToast,
  } = useBlog();
  const navigate = useNavigate();

  const [riverFilter, setRiverFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [quickText, setQuickText] = useState('');
  const [quickImage, setQuickImage] = useState('');
  const [quickEmojiOpen, setQuickEmojiOpen] = useState(false);

  const [solverInput, setSolverInput] = useState('');
  const [solverResult, setSolverResult] = useState(null);

  // Build mixed Facebook-style river stream combining blogs, quick posts, reels, pins & marketplace
  const riverItems = useMemo(() => {
    const postItems = posts.map((p) => ({ kind: 'post', id: `river-${p.id}`, data: p }));
    const reelItems = reels.map((r) => ({ kind: 'reel', id: `river-${r.id}`, data: r }));
    const pinItems = pins.map((pin) => ({ kind: 'pin', id: `river-${pin.id}`, data: pin }));
    const marketItems = listings.map((m) => ({ kind: 'market', id: `river-${m.id}`, data: m }));

    let mixed = [];
    if (riverFilter === 'post') mixed = postItems;
    else if (riverFilter === 'reel') mixed = reelItems;
    else if (riverFilter === 'pin') mixed = pinItems;
    else if (riverFilter === 'market') mixed = marketItems;
    else {
      // Interleave naturally: user-created posts first, then vibrant mix of posts, reels, pins & marketplace
      const maxLen = Math.max(postItems.length, reelItems.length, pinItems.length, marketItems.length);
      for (let i = 0; i < maxLen; i++) {
        if (postItems[i]) mixed.push(postItems[i]);
        if (reelItems[i]) mixed.push(reelItems[i]);
        if (pinItems[i]) mixed.push(pinItems[i]);
        if (marketItems[i]) mixed.push(marketItems[i]);
      }
    }

    const q = query.trim().toLowerCase();
    if (!q) return mixed;
    return mixed.filter(({ data }) => {
      const hay = `${data.title || ''} ${data.excerpt || ''} ${data.caption || ''} ${data.description || ''} ${
        data.author || data.sellerName || ''
      }`.toLowerCase();
      return hay.includes(q);
    });
  }, [posts, reels, pins, listings, riverFilter, query]);

  const leaderboard = useMemo(
    () =>
      [...personas].sort(
        (a, b) =>
          (b.attentionScore || 0) + (b.salesCount || 0) * 0.2 -
          ((a.attentionScore || 0) + (a.salesCount || 0) * 0.2)
      ),
    [personas]
  );

  const handleQuickImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      showToast('Please select a photo smaller than 1.8 MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setQuickImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickText.trim() && !quickImage) return;
    createQuickPost({ text: quickText, image: quickImage, emoji: myPersona.avatarEmoji });
    setQuickText('');
    setQuickImage('');
    setQuickEmojiOpen(false);
    setRiverFilter('all');
  };

  const handleSolveQuery = (e) => {
    e.preventDefault();
    if (!solverInput.trim()) return;
    setSolverResult(findQueryMatches(solverInput));
  };

  return (
    <div className="mx-auto max-w-[1380px] px-3 py-5 sm:px-5">
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,680px)_310px] xl:justify-between items-start">
        {/* LEFT RAIL: Facebook-style Account, Shortcuts & Subscriptions */}
        <aside className="hidden lg:block sticky top-24 space-y-4">
          <Link to="/account" className="block rounded-3xl neu-surface p-4 space-y-2 hover:-translate-y-0.5 transition">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F2EC] text-2xl">
                {myPersona.avatarEmoji}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-[#0B3B2E]">{myPersona.name}</p>
                <p className="truncate text-[11px] text-[#587266]">@{myPersona.handle}</p>
              </div>
            </div>
            <p className="text-[11px] text-[#436053] line-clamp-2">{myPersona.specialty}</p>
          </Link>

          <div className="rounded-3xl neu-surface p-3 space-y-1 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setRiverFilter('all')}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[#0B3B2E] hover:bg-white/70"
            >
              <Newspaper className="h-4 w-4 text-[#0284C7]" /> Center River Feed
            </button>
            <Link to="/reels" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#0B3B2E] hover:bg-white/70">
              <Film className="h-4 w-4 text-[#0D5C46]" /> Aquarium Reels ({reels.length})
            </Link>
            <Link to="/pins" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#0B3B2E] hover:bg-white/70">
              <LayoutGrid className="h-4 w-4 text-amber-600" /> Scapes &amp; Pins ({pins.length})
            </Link>
            <Link to="/marketplace" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#0B3B2E] hover:bg-white/70">
              <ShoppingBag className="h-4 w-4 text-[#16A34A]" /> Marketplace ({listings.length})
            </Link>
            {onOpenSuggestions && (
              <button
                type="button"
                onClick={onOpenSuggestions}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[#0284C7] hover:bg-white/70"
              >
                <GitBranch className="h-4 w-4" /> Repo &amp; Suggestions
              </button>
            )}
            {storeUrl && (
              <a href={storeUrl} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#0D5C46] hover:bg-white/70">
                <Store className="h-4 w-4" /> Back to Storefront
              </a>
            )}
          </div>
        </aside>

        {/* CENTER RIVER: Immediate Facebook/Twitter Continuous Mixed Feed */}
        <section className="space-y-4 min-w-0">
          {/* 1. FB/Twitter Quick Status + Photo Composer Right at Top */}
          <form onSubmit={handleQuickSubmit} className="rounded-3xl neu-surface p-4 sm:p-5 space-y-3">
            <div className="flex items-start gap-3">
              <Link
                to="/account"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E6F2EC] text-xl"
              >
                {myPersona.avatarEmoji}
              </Link>
              <textarea
                rows={2}
                value={quickText}
                onChange={(e) => setQuickText(e.target.value)}
                placeholder={`What's growing in your tank today, ${myPersona.name}? Share a plant update, question, or tank photo...`}
                className="w-full rounded-2xl border px-3.5 py-2 text-xs sm:text-sm font-medium leading-relaxed"
              />
            </div>

            {quickImage && (
              <div className="relative inline-block ml-12">
                <img src={quickImage} alt="Tank upload preview" className="max-h-48 rounded-2xl object-cover shadow-xs" />
                <button
                  type="button"
                  onClick={() => setQuickImage('')}
                  className="absolute -right-2 -top-2 rounded-full bg-black/75 p-1 text-white"
                  aria-label="Remove image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {quickEmojiOpen && (
              <div className="flex flex-wrap gap-1 rounded-2xl neu-inset p-2">
                {COMMENT_EMOJIS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setQuickText((t) => `${t}${em}`)}
                    className="rounded-lg p-1 text-base hover:bg-white/70"
                  >
                    {em}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E5ECE8]">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <label className="neu-btn inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold text-[#0D5C46]">
                  <ImagePlus className="h-3.5 w-3.5" /> Photo
                  <input type="file" accept="image/*" onChange={handleQuickImage} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => setQuickEmojiOpen((v) => !v)}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold text-[#355246]"
                >
                  <Smile className="h-3.5 w-3.5" /> Emoji
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCompose('reel')}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold text-[#0284C7]"
                >
                  <Film className="h-3.5 w-3.5" /> Reel
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCompose('post')}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold text-[#0B3B2E]"
                >
                  <PenSquare className="h-3.5 w-3.5" /> Long Blog
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCompose('market')}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold text-amber-700"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Sell
                </button>
              </div>

              <button
                type="submit"
                className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-extrabold text-white"
              >
                <Send className="h-3.5 w-3.5" /> Post to Feed
              </button>
            </div>
          </form>

          {/* 2. Facebook Stories / Single Aquarium Reels Horizontal Strip */}
          <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">
            {reels.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => navigate('/reels')}
                className="relative h-36 w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#06392c] via-[#0D5C46] to-[#0284C7] p-2.5 text-left text-white shadow-md transition hover:-translate-y-0.5"
              >
                {r.posterImage && (
                  <img src={r.posterImage} alt={r.title} className="absolute inset-0 h-full w-full object-cover opacity-55" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[9px] font-extrabold">
                    ▶ {r.views}
                  </span>
                  <p className="text-[11px] font-extrabold leading-tight line-clamp-2">{r.title}</p>
                </div>
              </button>
            ))}
          </div>

          {/* 3. River Format Filter Chips + Search */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {RIVER_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setRiverFilter(f.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    riverFilter === f.id ? 'neu-btn-primary text-white' : 'neu-btn border text-[#2E4A3E]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#587266]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter river feed..."
                className="w-full rounded-xl border py-1.5 pl-8 pr-3 text-xs font-semibold"
              />
            </div>
          </div>

          {/* 4. Continuous Mixed River Stream */}
          <div className="space-y-5">
            {riverItems.map((item, idx) => (
              <RiverFeedCard
                key={item.id}
                item={item}
                defaultCommentsOpen={idx === 0}
              />
            ))}
          </div>
        </section>

        {/* RIGHT RAIL: Query Solver, Sales & Attention Race, Trending IG/FB Tags */}
        <aside className="space-y-4 lg:col-span-2 xl:col-span-1 xl:sticky xl:top-24">
          {/* Query Solver Widget */}
          <div className="rounded-3xl neu-surface p-4 space-y-3">
            <h3 className="font-display flex items-center gap-1.5 text-base font-bold text-[#0B3B2E]">
              <HelpCircle className="h-4 w-4 text-[#0284C7]" /> Solve Tank Query
            </h3>
            <p className="text-[11px] text-[#587266]">
              Match algae or plant questions directly to guides &amp; rated sellers.
            </p>
            <form onSubmit={handleSolveQuery} className="flex gap-1.5">
              <input
                type="text"
                value={solverInput}
                onChange={(e) => setSolverInput(e.target.value)}
                placeholder="e.g. hair algae, lotus..."
                className="flex-1 rounded-xl border px-3 py-1.5 text-xs"
              />
              <button type="submit" className="neu-btn-primary rounded-xl px-3 py-1.5 text-xs font-extrabold text-white">
                Ask
              </button>
            </form>
            <div className="flex flex-wrap gap-1">
              {['Hair algae', 'Yellow leaves', 'Bowl lotus'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSolverInput(chip);
                    setSolverResult(findQueryMatches(chip));
                  }}
                  className="rounded-full bg-[#EFF7F3] px-2.5 py-0.5 text-[10px] font-bold text-[#0D5C46]"
                >
                  {chip}
                </button>
              ))}
            </div>
            {solverResult && (
              <div className="space-y-2 pt-2 border-t border-[#E5ECE8] text-xs">
                {solverResult.matchedPosts.slice(0, 2).map((p) => (
                  <Link key={p.id} to={`/post/${p.slug}`} className="block rounded-xl bg-white/85 p-2.5 font-bold text-[#0B3B2E] hover:ring-1 hover:ring-[#0284C7]">
                    {p.coverEmoji} {p.title}
                  </Link>
                ))}
                {solverResult.matchedExperts.slice(0, 2).map((ex) => (
                  <Link key={ex.handle} to={`/creator/${ex.handle}`} className="flex items-center justify-between rounded-xl bg-[#ECFDF5] p-2.5 text-[11px]">
                    <span className="font-extrabold text-[#0B3B2E]">{ex.avatarEmoji} {ex.name}</span>
                    <span className="font-extrabold text-amber-700">★ {ex.rating}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Creator Competition Leaderboard */}
          <div className="rounded-3xl neu-surface p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display flex items-center gap-1.5 text-base font-bold text-[#0B3B2E]">
                <Trophy className="h-4 w-4 text-amber-500" /> Sales &amp; Attention Race
              </h3>
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7]" />
            </div>
            <div className="space-y-2">
              {leaderboard.slice(0, 4).map((creator, idx) => (
                <div key={creator.handle} className="flex items-center justify-between gap-2 rounded-2xl bg-white/85 p-2.5 text-xs shadow-xs">
                  <Link to={`/creator/${creator.handle}`} className="flex items-center gap-2 min-w-0">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B3B2E] text-[9px] font-extrabold text-white">
                      #{idx + 1}
                    </span>
                    <span className="text-base">{creator.avatarEmoji}</span>
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[#0B3B2E]">{creator.name}</p>
                      <p className="text-[10px] text-[#587266]">
                        <Star className="inline h-2.5 w-2.5 fill-amber-400 text-amber-500" /> {creator.rating} · {creator.salesCount} sold
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSubscribe(creator.handle)}
                    className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-extrabold ${
                      creator.isSubscribed ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn-primary text-white'
                    }`}
                  >
                    {creator.isSubscribed ? <Check className="h-3 w-3" /> : <BellRing className="h-3 w-3" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Trending FB & IG Reels Tags */}
          <div className="rounded-3xl neu-surface p-4 space-y-2.5">
            <h3 className="font-display flex items-center gap-1.5 text-sm font-bold text-[#0B3B2E]">
              <Hash className="h-4 w-4 text-[#0284C7]" /> Trending FB &amp; IG Reel Tags
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {VIRAL_REEL_HASHTAGS.map((tag) => (
                <Link
                  key={tag}
                  to="/reels"
                  className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-bold text-[#0284C7] hover:bg-sky-50"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
