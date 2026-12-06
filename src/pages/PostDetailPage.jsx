import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Bookmark,
  Share2,
  MapPin,
  Clock,
  Globe2,
  MessageCircle,
  Send,
  ShoppingBag,
  Trash2,
  Star,
  BellRing,
  Check,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { buildStoreSearchUrl, buildWhatsAppLink } from '../utils/storeBridge';

export default function PostDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    posts,
    personas,
    listings,
    storeUrl,
    toggleLike,
    toggleBookmark,
    toggleSubscribe,
    addComment,
    deletePost,
    showToast,
  } = useBlog();

  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentCity, setCommentCity] = useState('');
  const [commentText, setCommentText] = useState('');

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">Article not found</h1>
        <Link to="/" className="neu-btn-primary inline-flex rounded-xl px-5 py-2.5 text-xs font-extrabold text-white">
          Back to Blogina Feed
        </Link>
      </div>
    );
  }

  const creator = personas.find((p) => p.handle === post.authorHandle) || personas[0];
  const creatorListings = listings.filter((l) => l.sellerHandle === creator?.handle);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast('Link copied to clipboard!');
    } catch {
      showToast('Copy URL from address bar to share');
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, { author: commentAuthor, city: commentCity, text: commentText });
    setCommentText('');
  };

  const waHref = buildWhatsAppLink(
    `Hi ${creator?.name || 'MoonStar Cart Aqua'}, I read "${post.title}" on Blogina and have a question!`
  );

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D5C46] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Feed
        </Link>

        {post.isUserPost && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Delete your community post?')) {
                deletePost(post.id);
                navigate('/');
              }
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-bold text-red-700"
          >
            <Trash2 className="h-3 w-3" /> Delete Post
          </button>
        )}
      </div>

      <div className="rounded-3xl neu-surface p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="rounded-full bg-[#E6F2EC] px-3 py-1 text-[#0D5C46]">
            {post.coverEmoji} {post.format || post.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-sky-900">
            <Globe2 className="h-3 w-3" /> {post.regionFocus}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full neu-inset px-3 py-1 text-[#355246]">
            <Clock className="h-3 w-3" /> {post.readTime}
          </span>
        </div>

        <h1 className="font-display text-2xl font-bold leading-snug text-[#0B3B2E] sm:text-4xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E5ECE8] py-3 text-xs">
          <Link to={`/creator/${creator.handle}`} className="flex items-center gap-2.5 hover:opacity-85">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F2EC] text-lg">
              {creator.avatarEmoji}
            </div>
            <div>
              <p className="font-extrabold text-[#0B3B2E]">{creator.name}</p>
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[#587266]">
                <MapPin className="h-3 w-3" /> {creator.city} · ★ {creator.rating} ({creator.salesCount} sales)
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSubscribe(creator.handle)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold ${
                creator.isSubscribed ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn-primary text-white'
              }`}
            >
              {creator.isSubscribed ? <Check className="h-3.5 w-3.5" /> : <BellRing className="h-3.5 w-3.5" />}
              {creator.isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold ${
                post.isLiked ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200' : 'neu-btn border text-[#355246]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              {post.likeCount}
            </button>
            <button
              type="button"
              onClick={() => toggleBookmark(post.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold ${
                post.isBookmarked ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn border text-[#355246]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${post.isBookmarked ? 'fill-[#0D5C46]' : ''}`} />
              {post.isBookmarked ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-extrabold text-[#355246]"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>
        </div>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="max-h-[420px] w-full rounded-2xl object-cover shadow-sm"
          />
        )}

        {post.tankSpecs && (
          <div className="grid gap-2 sm:grid-cols-4 rounded-2xl neu-inset p-4 text-xs">
            <div>
              <p className="text-[10px] font-bold uppercase text-[#587266]">Tank Size</p>
              <p className="font-extrabold text-[#0B3B2E]">{post.tankSpecs.size}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-[#587266]">Lighting</p>
              <p className="font-extrabold text-[#0B3B2E]">{post.tankSpecs.lighting}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-[#587266]">CO₂</p>
              <p className="font-extrabold text-[#0B3B2E]">{post.tankSpecs.co2}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-[#587266]">Substrate</p>
              <p className="font-extrabold text-[#0B3B2E]">{post.tankSpecs.substrate}</p>
            </div>
          </div>
        )}

        <div className="space-y-3 text-sm leading-relaxed text-[#1F3A2F] sm:text-base">
          {post.content.split('\n\n').map((block, idx) => {
            if (block.startsWith('### ')) {
              return (
                <h2 key={idx} className="font-display pt-2 text-lg font-bold text-[#0B3B2E] sm:text-xl">
                  {block.replace(/^###\s+/, '')}
                </h2>
              );
            }
            return (
              <p key={idx} className="whitespace-pre-line">
                {block}
              </p>
            );
          })}
        </div>

        {/* Connect to Real Rated Seller + Storefront */}
        <div className="rounded-2xl border border-[#BBF7D0] bg-[#ECFDF5] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#065F46]">
                <ShoppingBag className="h-4 w-4" /> Reach {creator.name} or Shop Plants Mentioned
              </p>
              <p className="text-[11px] text-[#1E3A2F]">
                Verified rating: <span className="font-bold">★ {creator.rating}</span> across {creator.salesCount} completed orders.
              </p>
            </div>
            <Link
              to={`/creator/${creator.handle}`}
              className="neu-btn rounded-xl border px-3 py-1.5 text-[11px] font-extrabold text-[#0B3B2E]"
            >
              View Seller Profile &amp; Ratings →
            </Link>
          </div>

          {creatorListings.length > 0 && (
            <div className="grid gap-2 sm:grid-cols-2">
              {creatorListings.slice(0, 2).map((item) => (
                <Link
                  key={item.id}
                  to="/marketplace"
                  className="flex items-center justify-between rounded-xl bg-white p-3 text-xs shadow-xs hover:ring-1 hover:ring-[#0D5C46]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-extrabold text-[#0B3B2E]">{item.emoji} {item.title}</p>
                    <p className="text-[10px] text-[#587266]">
                      <Star className="inline h-3 w-3 fill-amber-400 text-amber-500" /> {item.liveRating} · {item.liveSales} sold
                    </p>
                  </div>
                  <span className="shrink-0 font-extrabold text-[#0D5C46]">₹{item.price}</span>
                </Link>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {post.recommendedPlants?.map((plant) => (
              <a
                key={plant}
                href={buildStoreSearchUrl(storeUrl, plant)}
                target={storeUrl ? '_self' : '_blank'}
                rel="noreferrer"
                className="rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#0D5C46] shadow-xs ring-1 ring-[#A7F3D0] hover:bg-[#D1FAE5]"
              >
                Find {plant} on Store →
              </a>
            ))}
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#15803D]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Ask Author on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Community Discussion */}
      <section className="rounded-3xl neu-surface p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#0B3B2E]">
          Community Q&amp;A &amp; Replies ({post.allComments.length})
        </h2>

        <form onSubmit={handleCommentSubmit} className="space-y-3 rounded-2xl neu-inset p-4 text-xs">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your name"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              className="rounded-xl border px-3 py-2"
            />
            <input
              type="text"
              placeholder="Your city (optional)"
              value={commentCity}
              onChange={(e) => setCommentCity(e.target.value)}
              className="rounded-xl border px-3 py-2"
            />
          </div>
          <div className="flex gap-2">
            <input
              required
              type="text"
              placeholder="Ask a query or share what worked in your tank..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 rounded-xl border px-3 py-2"
            />
            <button type="submit" className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-extrabold text-white">
              <Send className="h-3.5 w-3.5" /> Reply
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {post.allComments.length === 0 ? (
            <p className="text-xs text-[#587266]">Be the first hobbyist to reply or ask a question!</p>
          ) : (
            post.allComments.map((c) => (
              <div key={c.id} className="rounded-2xl bg-white/85 p-4 text-xs space-y-1 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-[#0B3B2E]">
                    {c.author} {c.city ? `· ${c.city}` : ''}
                  </span>
                  <span className="text-[10px] text-[#587266]">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="leading-relaxed text-[#355246]">{c.text}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </article>
  );
}
