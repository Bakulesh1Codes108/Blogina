import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  PenSquare,
  Store,
  MessageCircle,
  Flame,
  Clock,
  Heart,
  Users,
} from 'lucide-react';
import { BLOG_CATEGORIES } from '../data/seedPosts';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/PostCard';
import { WHATSAPP_COMMUNITY_URL, buildWhatsAppLink } from '../utils/storeBridge';

export default function HomePage({ onOpenCompose, savedOnly, setSavedOnly }) {
  const { posts, storeUrl } = useBlog();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = posts.filter((p) => {
      if (savedOnly && !p.isBookmarked) return false;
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
  }, [posts, savedOnly, category, query, sortBy]);

  const featured = posts.find((p) => p.featured) || posts[0];
  const waAdvice = buildWhatsAppLink(
    'Hi MoonStar Cart Aqua, I joined Blogina and want plant suggestions for my tank!'
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-9">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5C46]">
                <Users className="h-3.5 w-3.5" /> MoonStar Aquascaping Community
              </span>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-sky-900">
                India · Dubai · Qatar Hobbyists
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight text-[#0B3B2E] sm:text-5xl">
              Blogina — Aquascaping Stories, Tank Journals &amp; Plant Guides
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#436053]">
              Welcome! You joined straight from MoonStar Cart Aqua. Explore real low-tech tank journals,
              balcony miniature bowl lotus builds, natural algae fixes, and share your own aquarium setup
              with fellow hobbyists.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenCompose}
                className="neu-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold text-white"
              >
                <PenSquare className="h-4 w-4" /> Share Your Aquascape
              </button>

              {storeUrl && (
                <a
                  href={storeUrl}
                  className="neu-btn inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E]"
                >
                  <Store className="h-4 w-4 text-[#0D5C46]" /> Shop Live Plants on Store
                </a>
              )}

              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Community
              </a>
            </div>
          </div>

          {featured && (
            <div
              onClick={() => navigate(`/post/${featured.slug}`)}
              className="cursor-pointer rounded-3xl border border-[#CBE0D5] bg-[#FAFDFB] p-5 space-y-3 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between text-[11px] font-extrabold text-[#0D5C46]">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Featured Community Pick
                </span>
                <span>{featured.coverEmoji}</span>
              </div>
              <h2 className="font-display text-lg font-bold leading-snug text-[#0B3B2E]">
                {featured.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#436053] line-clamp-3">{featured.excerpt}</p>
              <div className="flex items-center justify-between pt-1 text-[11px] font-bold text-[#4F6B5E]">
                <span>By {featured.author}</span>
                <span className="text-[#0D5C46] font-extrabold">Read Guide →</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filter, Search & Sort Controls */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSavedOnly(false);
                  setCategory(cat);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  !savedOnly && category === cat
                    ? 'bg-[#0B3B2E] text-white'
                    : 'border border-[#D4E2DA] bg-white text-[#2E4A3E] hover:bg-[#EFF7F3]'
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
                placeholder="Search lotus, shrimp, Pune, algae..."
                className="w-60 sm:w-72 rounded-xl border border-[#D4E2DA] bg-white py-2 pl-8 pr-3 text-xs font-semibold text-[#11221B] focus:border-[#0D5C46] focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-[#D4E2DA] bg-white p-1 text-[11px] font-bold">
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
                <Flame className="h-3 w-3" /> Popular
              </button>
            </div>
          </div>
        </div>

        {savedOnly && (
          <div className="flex items-center justify-between rounded-2xl border border-[#CBE0D5] bg-[#FAFDFB] px-4 py-2.5 text-xs font-bold text-[#0B3B2E]">
            <span>Showing your Saved Reading List ({filteredPosts.length})</span>
            <button
              type="button"
              onClick={() => setSavedOnly(false)}
              className="text-[#0D5C46] hover:underline"
            >
              View All Posts
            </button>
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl glass-card p-10 text-center space-y-3">
            <p className="font-display text-xl font-bold text-[#0B3B2E]">No aquascape posts found</p>
            <p className="text-xs text-[#587266]">
              Try clearing your filter or publish the very first story for this topic!
            </p>
            <button
              type="button"
              onClick={onOpenCompose}
              className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
            >
              <PenSquare className="h-3.5 w-3.5" /> Write New Post
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA Bar */}
      <section className="rounded-3xl border border-[#BBF7D0] bg-[#ECFDF5] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#065F46]">
            <Heart className="h-3.5 w-3.5 fill-[#16A34A] text-[#16A34A]" /> Need Personal Plant Picks for Your Tank?
          </p>
          <p className="text-xs text-[#1E3A2F]">
            Send your tank dimensions and lighting photo to MoonStar Cart Aqua on WhatsApp (+91 9619001470) for
            zero-markup nursery plant bundles shipped across India.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {storeUrl && (
            <a
              href={storeUrl}
              className="neu-btn rounded-xl border px-4 py-2 text-xs font-extrabold text-[#0B3B2E]"
            >
              Open Storefront →
            </a>
          )}
          <a
            href={waAdvice}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
