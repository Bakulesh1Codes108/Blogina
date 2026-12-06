import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  MessageSquare,
  Bookmark,
  Share2,
  BellRing,
  Check,
  Play,
  Pause,
  Star,
  ShoppingBag,
  MessageCircle,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import RichCommentSection from './RichCommentSection';
import { buildWhatsAppLink } from '../utils/storeBridge';
import { trackEvent } from '../utils/analytics';

const SCENE_GRADIENTS = {
  emerald: 'from-[#042f2e] via-[#065f46] to-[#0284c7]',
  ocean: 'from-[#082f49] via-[#0369a1] to-[#0d9488]',
  lotus: 'from-[#500724] via-[#be185d] to-[#065f46]',
  ruby: 'from-[#450a0a] via-[#991b1b] to-[#0f766e]',
};

export default function RiverFeedCard({ item, defaultCommentsOpen = false }) {
  const { kind, data } = item;
  const navigate = useNavigate();
  const {
    personas,
    toggleLike,
    toggleReelLike,
    toggleBookmark,
    toggleSavePin,
    toggleSubscribe,
    showToast,
  } = useBlog();

  const [commentsOpen, setCommentsOpen] = useState(defaultCommentsOpen);
  const [reelPlaying, setReelPlaying] = useState(true);

  const authorHandle =
    kind === 'market' ? data.sellerHandle : data.authorHandle || 'moonstaraqua';
  const creator = personas.find((p) => p.handle === authorHandle) || personas[0];
  const comments = data.allComments || [];

  const handleShare = async () => {
    trackEvent(kind, 'river_share', data.title);
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to share!');
    } catch {
      showToast('Share this post with fellow aquascapers!');
    }
  };

  const badgeLabel =
    kind === 'post'
      ? data.format || data.category
      : kind === 'reel'
      ? 'Single Aquarium Reel'
      : kind === 'pin'
      ? `Scape Pin · ${data.board}`
      : `Marketplace · ${data.badge || data.category}`;

  return (
    <article className="rounded-3xl neu-surface overflow-hidden transition">
      {/* Unified FB + Twitter Header */}
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-5">
        <Link to={`/creator/${creator.handle}`} className="flex items-center gap-2.5 min-w-0 hover:opacity-85">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E6F2EC] text-xl shadow-xs">
            {creator.avatarEmoji}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="truncate text-sm font-extrabold text-[#0B3B2E]">{creator.name}</p>
              <span className="rounded-full bg-[#EFF7F3] px-2 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                {badgeLabel}
              </span>
            </div>
            <p className="text-[11px] text-[#587266] truncate">
              @{creator.handle} · {creator.city} · ★ {creator.rating} ({creator.salesCount} sold)
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => toggleSubscribe(creator.handle)}
          className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition ${
            creator.isSubscribed ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn-primary text-white'
          }`}
        >
          {creator.isSubscribed ? <Check className="h-3 w-3" /> : <BellRing className="h-3 w-3" />}
          {creator.isSubscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>

      {/* Body By Format */}
      {kind === 'post' && (
        <div className="space-y-3">
          <div className="px-4 sm:px-5 space-y-2">
            <h2
              onClick={() => navigate(`/post/${data.slug}`)}
              className="cursor-pointer font-display text-lg sm:text-xl font-bold leading-snug text-[#0B3B2E] hover:text-[#0284C7] transition-colors"
            >
              {data.coverEmoji} {data.title}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#355246]">{data.excerpt}</p>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#587266]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {data.readTime}
              </span>
              {data.tags?.slice(0, 4).map((t) => (
                <span key={t} className="rounded-full bg-[#EFF7F3] px-2 py-0.5 text-[10px] text-[#0D5C46]">
                  #{t.replace(/^#/, '')}
                </span>
              ))}
            </div>
          </div>

          {data.coverImage && (
            <div
              onClick={() => navigate(`/post/${data.slug}`)}
              className="cursor-pointer max-h-80 w-full overflow-hidden bg-black/5"
            >
              <img src={data.coverImage} alt={data.title} className="h-full max-h-80 w-full object-cover" />
            </div>
          )}
        </div>
      )}

      {kind === 'reel' && (
        <div className="space-y-3">
          <div className="px-4 sm:px-5 space-y-1.5">
            <h2 className="font-display text-lg font-bold text-[#0B3B2E]">{data.title}</h2>
            <p className="text-xs sm:text-sm text-[#355246]">{data.caption}</p>
            <div className="flex flex-wrap gap-1.5">
              {(data.fbInstaHashtags || []).map((tag) => (
                <Link
                  key={tag}
                  to="/reels"
                  className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-extrabold text-sky-900 hover:bg-sky-100"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Inline Playable Living Aquarium Reel inside River */}
          <div
            onClick={() => setReelPlaying((p) => !p)}
            className={`relative mx-4 sm:mx-5 h-72 sm:h-80 cursor-pointer overflow-hidden rounded-3xl bg-gradient-to-br ${
              SCENE_GRADIENTS[data.sceneTheme] || SCENE_GRADIENTS.emerald
            } text-white shadow-lg`}
          >
            {data.posterImage && (
              <img
                src={data.posterImage}
                alt={data.title}
                className={`absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-[7000ms] ${
                  reelPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
            )}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {[16, 36, 58, 78].map((leftPct, idx) => (
                <span
                  key={leftPct}
                  style={{
                    left: `${leftPct}%`,
                    bottom: '-18px',
                    animationDelay: `${idx * 0.9}s`,
                    animationPlayState: reelPlaying ? 'running' : 'paused',
                  }}
                  className="animate-bubble absolute h-2.5 w-2.5 rounded-full border border-white/60 bg-white/25"
                />
              ))}
              <div
                style={{ animationPlayState: reelPlaying ? 'running' : 'paused' }}
                className="animate-swim absolute left-1/3 top-1/3 text-4xl drop-shadow-md"
              >
                {data.sceneTheme === 'ruby' ? '🦐' : data.sceneTheme === 'lotus' ? '🪷' : '🐠'}
              </div>
              <div
                style={{ animationPlayState: reelPlaying ? 'running' : 'paused' }}
                className="animate-sway absolute -bottom-2 left-6 text-5xl opacity-80"
              >
                🌿
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

            <div className="relative z-10 flex items-center justify-between p-4 text-[11px] font-bold">
              <span className="rounded-full bg-black/45 px-3 py-1 backdrop-blur-md">
                ▶ Reel · {data.views} views · {data.duration}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur-md">
                {reelPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </span>
            </div>

            {data.linkedProductTitle && (
              <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-black/55 px-3.5 py-2 text-xs backdrop-blur-md">
                <span className="truncate font-bold">
                  <ShoppingBag className="inline h-3.5 w-3.5 mr-1 text-[#7EE2B8]" />
                  {data.linkedProductTitle}
                </span>
                <Link
                  to="/reels"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 rounded-full bg-[#16A34A] px-3 py-1 text-[10px] font-extrabold text-white"
                >
                  Shop ₹{data.linkedPrice} →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {kind === 'pin' && (
        <div className="space-y-3">
          <div className="px-4 sm:px-5 space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0B3B2E]">{data.title}</h2>
            <p className="text-xs text-[#587266]">{data.specs}</p>
          </div>
          <div
            className={`relative mx-4 sm:mx-5 h-64 overflow-hidden rounded-3xl bg-gradient-to-br ${
              data.gradient || 'from-[#064E3B] to-[#0284C7]'
            } flex items-center justify-center`}
          >
            {data.image ? (
              <img src={data.image} alt={data.title} className="h-full w-full object-cover" />
            ) : (
              <span className="text-7xl">{data.emoji}</span>
            )}
            <button
              type="button"
              onClick={() => toggleSavePin(data.id)}
              className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-md ${
                data.isSaved ? 'bg-[#0D5C46] text-white' : 'bg-white/95 text-[#0B3B2E]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${data.isSaved ? 'fill-white' : ''}`} />
              {data.isSaved ? 'Pinned' : 'Pin Scape'} ({data.saveCount})
            </button>
          </div>
        </div>
      )}

      {kind === 'market' && (
        <div className="mx-4 sm:mx-5 rounded-2xl neu-inset p-4 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 flex-1 min-w-[200px]">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#0B3B2E]">
                {data.emoji} {data.title}
              </h2>
              <p className="text-xs text-[#436053]">{data.description}</p>
              <p className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                {data.liveRating} Verified Rating · {data.liveSales} sold
              </p>
            </div>
            <div className="text-right shrink-0">
              {data.originalPrice > data.price && (
                <p className="text-[11px] line-through text-[#587266]">₹{data.originalPrice}</p>
              )}
              <p className="text-xl font-extrabold text-[#0D5C46]">₹{data.price}</p>
              <a
                href={buildWhatsAppLink(`Hi ${data.sellerName}, I want to buy "${data.title}" (₹${data.price}) from Blogina!`)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('market', 'river_whatsapp_buy', data.title)}
                className="mt-1.5 inline-flex items-center gap-1 rounded-xl bg-[#16A34A] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3 w-3" /> Buy Now
              </a>
            </div>
          </div>
          {data.investmentNote && (
            <p className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7]">
              <Sparkles className="h-3.5 w-3.5" /> {data.investmentNote}
            </p>
          )}
        </div>
      )}

      {/* Twitter + Facebook Action Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5ECE8] px-4 py-2.5 text-xs sm:px-5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (kind === 'reel') toggleReelLike(data.id);
              else if (kind === 'post') toggleLike(data.id);
              else showToast('Liked!');
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-extrabold transition ${
              data.isLiked ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200' : 'neu-inset text-[#355246]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${data.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{data.likeCount ?? data.saveCount ?? data.liveSales ?? 12}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCommentsOpen((v) => !v);
              trackEvent('social', 'toggle_inline_comments', data.title);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-extrabold transition ${
              commentsOpen ? 'neu-btn-primary text-white' : 'neu-inset text-[#355246]'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Reply / Comments ({comments.length})</span>
          </button>

          {kind === 'post' && (
            <button
              type="button"
              onClick={() => toggleBookmark(data.id)}
              aria-label="Save post"
              className={`rounded-full p-2 transition ${
                data.isBookmarked ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'text-[#587266] hover:bg-[#F4FAF7]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${data.isBookmarked ? 'fill-[#0D5C46]' : ''}`} />
            </button>
          )}

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 font-bold text-[#587266] hover:bg-[#F4FAF7]"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {kind === 'post' ? (
          <Link to={`/post/${data.slug}`} className="inline-flex items-center gap-1 font-extrabold text-[#0284C7] hover:underline">
            Read Full <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : kind === 'market' ? (
          <Link to="/marketplace" className="inline-flex items-center gap-1 font-extrabold text-[#0D5C46] hover:underline">
            Reviews &amp; Rate <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : null}
      </div>

      {/* Inline Twitter + FB Rich Comments (Emojis, GIFs, Photos) */}
      {commentsOpen && (
        <div className="border-t border-[#E5ECE8] bg-[#F7FBFA]/70 px-4 py-3.5 sm:px-5">
          <RichCommentSection itemId={data.id} comments={comments} compact />
        </div>
      )}
    </article>
  );
}
