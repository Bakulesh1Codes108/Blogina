import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Share2,
  ChevronUp,
  ChevronDown,
  Pause,
  Play,
  Music2,
  ShoppingBag,
  Plus,
  BellRing,
  Check,
  Eye,
  MessageCircle,
  Hash,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { VIRAL_REEL_HASHTAGS } from '../data/communityData';
import { useBlog } from '../context/BlogContext';
import { buildWhatsAppLink } from '../utils/storeBridge';
import { trackEvent } from '../utils/analytics';

const SCENE_GRADIENTS = {
  emerald: 'from-[#042f2e] via-[#065f46] to-[#0284c7]',
  ocean: 'from-[#082f49] via-[#0369a1] to-[#0d9488]',
  lotus: 'from-[#500724] via-[#be185d] to-[#065f46]',
  ruby: 'from-[#450a0a] via-[#991b1b] to-[#0f766e]',
};

export default function ReelsPage({ onOpenCompose }) {
  const { reels, personas, toggleReelLike, toggleSubscribe, showToast } = useBlog();
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [activeHashtag, setActiveHashtag] = useState('All');

  const filteredReels = useMemo(() => {
    if (activeHashtag === 'All') return reels;
    return reels.filter((r) => (r.fbInstaHashtags || []).includes(activeHashtag));
  }, [reels, activeHashtag]);

  const safeIdx = Math.min(activeIndex, Math.max(0, filteredReels.length - 1));
  const reel = filteredReels[safeIdx] || filteredReels[0] || reels[0];
  const creator = personas.find((p) => p.handle === reel?.authorHandle) || personas[0];

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % Math.max(1, filteredReels.length));
    trackEvent('reel', 'next_reel', reel?.id || '');
  };
  const handlePrev = () => {
    setActiveIndex((i) => (i - 1 + Math.max(1, filteredReels.length)) % Math.max(1, filteredReels.length));
    trackEvent('reel', 'prev_reel', reel?.id || '');
  };

  const handleCopyCaptionAndTags = async () => {
    if (!reel) return;
    const tags = (reel.fbInstaHashtags || VIRAL_REEL_HASHTAGS.slice(0, 4)).join(' ');
    const payload = `${reel.title}\n\n${reel.caption}\n\n${tags}\n🌿 Via MoonStar Cart Aqua · Blogina`;
    try {
      await navigator.clipboard.writeText(payload);
      trackEvent('social', 'copy_ig_fb_tags', reel.title);
      showToast('Copied Caption + FB/IG Reels Tags! Paste directly on Instagram or Facebook.');
    } catch {
      showToast('Copy tags directly from the tag pills below!');
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    trackEvent('reel', 'share_reel', reel?.title || '');
    try {
      if (navigator.share) {
        await navigator.share({ title: reel.title, text: reel.caption, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast('Reel link copied!');
    } catch {
      showToast('Share this Reel with fellow aquascapers!');
    }
  };

  if (!reel) return null;

  const fbShareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    window.location.href
  )}&quote=${encodeURIComponent(`${reel.title} ${(reel.fbInstaHashtags || []).join(' ')}`)}`;

  const waShop = buildWhatsAppLink(
    `Hi ${creator?.name || 'MoonStar Cart Aqua'}, I saw your Aquarium Reel "${reel.title}" on Blogina and want to order ${
      reel.linkedProductTitle || 'this setup'
    }!`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0B3B2E] sm:text-3xl">
            Single Aquarium Reels &amp; Free FB / Insta Tag Sync
          </h1>
          <p className="text-xs text-[#587266]">
            Filter by viral Facebook &amp; Instagram Reels hashtags, copy ready-to-post captions, or embed/cross-link your reels for free.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenCompose('reel')}
          className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
        >
          <Plus className="h-4 w-4" /> Post Reel / Link FB &amp; IG
        </button>
      </div>

      {/* Free FB & Insta Reels Hashtag Filter Bar */}
      <div className="rounded-2xl neu-surface p-3.5 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0D5C46]">
          <Hash className="h-3.5 w-3.5" /> FB &amp; IG Reel Tags:
        </span>
        <button
          type="button"
          onClick={() => {
            setActiveHashtag('All');
            setActiveIndex(0);
          }}
          className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
            activeHashtag === 'All' ? 'neu-btn-primary text-white' : 'neu-btn border text-[#355246]'
          }`}
        >
          All Reels ({reels.length})
        </button>
        {VIRAL_REEL_HASHTAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setActiveHashtag(tag);
              setActiveIndex(0);
              trackEvent('social', 'filter_reel_hashtag', tag);
            }}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
              activeHashtag === tag ? 'neu-btn-primary text-white' : 'neu-btn border text-[#0284C7]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr] lg:items-start">
        {/* Vertical 9:16 Single Reel Stage */}
        <div className="mx-auto w-full max-w-[380px]">
          <div
            onClick={() => setPlaying((p) => !p)}
            className={`relative aspect-[9/15] w-full cursor-pointer overflow-hidden rounded-[32px] bg-gradient-to-br ${
              SCENE_GRADIENTS[reel.sceneTheme] || SCENE_GRADIENTS.emerald
            } text-white shadow-2xl ring-4 ring-white/70`}
          >
            {reel.posterImage && (
              <img
                src={reel.posterImage}
                alt={reel.title}
                className={`absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-[8000ms] ${
                  playing ? 'scale-110' : 'scale-100'
                }`}
              />
            )}

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {[14, 28, 46, 68, 82].map((leftPct, idx) => (
                <span
                  key={leftPct}
                  style={{
                    left: `${leftPct}%`,
                    bottom: '-18px',
                    animationDelay: `${idx * 0.9}s`,
                    animationPlayState: playing ? 'running' : 'paused',
                  }}
                  className="animate-bubble absolute h-2.5 w-2.5 rounded-full border border-white/60 bg-white/25"
                />
              ))}
              <div
                style={{ animationPlayState: playing ? 'running' : 'paused' }}
                className="animate-sway absolute -bottom-2 left-6 text-5xl opacity-80"
              >
                🌿
              </div>
              <div
                style={{ animationPlayState: playing ? 'running' : 'paused', animationDelay: '1.1s' }}
                className="animate-sway absolute -bottom-2 right-8 text-5xl opacity-80"
              >
                🪴
              </div>
              <div
                style={{ animationPlayState: playing ? 'running' : 'paused' }}
                className="animate-swim absolute left-1/3 top-1/3 text-3xl drop-shadow-md"
              >
                {reel.sceneTheme === 'ruby' ? '🦐' : reel.sceneTheme === 'lotus' ? '🪷' : '🐠'}
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/40" />

            <div className="relative z-10 flex items-center justify-between p-4 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 backdrop-blur-md">
                <Eye className="h-3 w-3 text-[#4ADE80]" /> {reel.views} · {reel.duration}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPlaying((p) => !p);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur-md"
                aria-label={playing ? 'Pause reel' : 'Play reel'}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
            </div>

            <div className="absolute bottom-28 right-3 z-20 flex flex-col items-center gap-3 text-center text-[11px] font-bold">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleReelLike(reel.id);
                }}
                className="flex flex-col items-center gap-1"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur-md hover:scale-105 transition">
                  <Heart className={`h-5 w-5 ${reel.isLiked ? 'fill-rose-500 text-rose-500' : 'text-white'}`} />
                </span>
                <span>{reel.likeCount}</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShare();
                }}
                className="flex flex-col items-center gap-1"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur-md hover:scale-105 transition">
                  <Share2 className="h-5 w-5" />
                </span>
                <span>Share</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous reel"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next reel"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-14 z-10 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Link
                  to={`/creator/${creator.handle}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 font-extrabold text-xs hover:underline"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                    {creator.avatarEmoji}
                  </span>
                  @{creator.handle}
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSubscribe(creator.handle);
                  }}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                    creator.isSubscribed ? 'bg-white/25 text-white' : 'bg-[#16A34A] text-white'
                  }`}
                >
                  {creator.isSubscribed ? 'Subscribed' : 'Follow'}
                </button>
              </div>

              <h2 className="font-display text-base font-bold leading-snug">{reel.title}</h2>
              <p className="text-[11px] text-white/85 line-clamp-2">{reel.caption}</p>

              <div className="flex flex-wrap gap-1 text-[10px] font-bold text-[#7DD3FC]">
                {(reel.fbInstaHashtags || []).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold text-[#A7F3D0]">
                <Music2 className="h-3 w-3" /> {reel.audioTag}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Free FB & IG Cross-Post Tools + Shoppable Setup + Playlist */}
        <div className="space-y-5">
          {/* Free Facebook & Instagram Reels Bridge */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-extrabold text-sky-900">
                <Hash className="h-3.5 w-3.5" /> Free Facebook &amp; Instagram Reels Integration
              </span>
              <button
                type="button"
                onClick={handleCopyCaptionAndTags}
                className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-extrabold text-[#0B3B2E]"
              >
                <Copy className="h-3.5 w-3.5 text-[#0284C7]" /> Copy Caption + IG/FB Tags
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(reel.fbInstaHashtags || []).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setActiveHashtag(tag);
                    setActiveIndex(0);
                    trackEvent('social', 'click_reel_hashtag', tag);
                  }}
                  className="rounded-full bg-[#EFF7F3] px-3 py-1 text-[11px] font-bold text-[#0D5C46] hover:bg-[#D1FAE5]"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={fbShareHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('social', 'share_facebook', reel.title)}
                className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
              >
                Share to Facebook <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={reel.igReelUrl || 'https://www.instagram.com/reels/'}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  handleCopyCaptionAndTags();
                  trackEvent('social', 'open_instagram_reels', reel.title);
                }}
                className="neu-btn-amber inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
              >
                Open Instagram Reels (Tags Copied) <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {reel.fbReelUrl && (
                <a
                  href={reel.fbReelUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('social', 'open_fb_reel_link', reel.fbReelUrl)}
                  className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold text-[#0B3B2E]"
                >
                  View Linked FB Reel <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {reel.linkedProductTitle && (
            <div className="rounded-3xl neu-surface p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold text-[#0D5C46]">
                  <ShoppingBag className="h-3.5 w-3.5" /> Featured in This Reel
                </span>
                <span className="text-base font-extrabold text-[#0B3B2E]">₹{reel.linkedPrice}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B3B2E]">{reel.linkedProductTitle}</h3>
              <div className="flex flex-wrap gap-1.5">
                {reel.speciesTags.map((tag) => (
                  <span key={tag} className="rounded-full neu-inset px-2.5 py-1 text-[10px] font-bold text-[#355246]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={waShop}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('market', 'reel_whatsapp_buy', reel.linkedProductTitle)}
                  className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Order Setup via WhatsApp
                </a>
                <Link
                  to="/marketplace"
                  className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold text-[#0B3B2E]"
                >
                  View in Marketplace
                </Link>
              </div>
            </div>
          )}

          {/* Creator Persona Mini Card */}
          <div className="rounded-3xl neu-surface p-5 flex flex-wrap items-center justify-between gap-3">
            <Link to={`/creator/${creator.handle}`} className="flex items-center gap-3 min-w-0">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F2EC] text-2xl">
                {creator.avatarEmoji}
              </span>
              <div className="min-w-0">
                <p className="font-extrabold text-sm text-[#0B3B2E]">{creator.name}</p>
                <p className="text-xs text-[#587266]">
                  ★ {creator.rating} · {creator.salesCount} sold · {creator.followerCount} followers
                </p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => toggleSubscribe(creator.handle)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${
                creator.isSubscribed ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn-primary text-white'
              }`}
            >
              {creator.isSubscribed ? <Check className="h-3.5 w-3.5" /> : <BellRing className="h-3.5 w-3.5" />}
              {creator.isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          {/* Reel Queue Strip */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#0B3B2E]">
              Up Next — Single Aquarium Reels ({filteredReels.length})
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredReels.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPlaying(true);
                    trackEvent('reel', 'select_reel', r.title);
                  }}
                  className={`flex items-center gap-3 rounded-2xl p-3 text-left transition ${
                    idx === safeIdx
                      ? 'neu-btn-primary text-white'
                      : 'bg-white/80 hover:bg-white text-[#0B3B2E]'
                  }`}
                >
                  <div
                    className={`flex h-14 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${
                      SCENE_GRADIENTS[r.sceneTheme] || SCENE_GRADIENTS.emerald
                    } text-lg text-white`}
                  >
                    {idx === safeIdx ? '▶' : '🎬'}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold">{r.title}</p>
                    <p className={`text-[10px] ${idx === safeIdx ? 'text-white/85' : 'text-[#587266]'}`}>
                      @{r.authorHandle} · {r.views} views
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
