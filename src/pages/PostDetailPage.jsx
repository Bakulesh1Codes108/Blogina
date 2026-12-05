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
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { buildStoreSearchUrl, buildWhatsAppLink } from '../utils/storeBridge';

export default function PostDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { posts, storeUrl, toggleLike, toggleBookmark, addComment, deletePost, showToast } = useBlog();
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentCity, setCommentCity] = useState('');
  const [commentText, setCommentText] = useState('');

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">Article not found</h1>
        <Link to="/" className="neu-btn-primary inline-flex rounded-xl px-5 py-2.5 text-xs font-extrabold text-white">
          Back to Blogina Community
        </Link>
      </div>
    );
  }

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast('Post link copied to clipboard!');
    } catch {
      showToast('Copy URL from your browser bar to share');
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, { author: commentAuthor, city: commentCity, text: commentText });
    setCommentText('');
  };

  const waHref = buildWhatsAppLink(
    `Hi MoonStar Cart Aqua, I was reading "${post.title}" on Blogina and want advice on plants!`
  );

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D5C46] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Blogina Feed
        </Link>

        {post.isUserPost && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Delete your local community post?')) {
                deletePost(post.id);
                navigate('/');
              }
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-bold text-red-700 hover:bg-red-100"
          >
            <Trash2 className="h-3 w-3" /> Delete Post
          </button>
        )}
      </div>

      <div className="rounded-3xl glass-card p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
          <span className="rounded-full bg-[#E6F2EC] px-3 py-1 text-[#0D5C46]">
            {post.coverEmoji} {post.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-sky-900">
            <Globe2 className="h-3 w-3" /> {post.regionFocus}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4FAF7] px-3 py-1 text-[#355246]">
            <Clock className="h-3 w-3" /> {post.readTime}
          </span>
        </div>

        <h1 className="font-display text-2xl font-bold leading-snug text-[#0B3B2E] sm:text-4xl">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E5ECE8] py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B3B2E] font-bold text-white">
              {post.author.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="font-extrabold text-[#0B3B2E]">{post.author}</p>
              <p className="inline-flex items-center gap-1 text-[11px] text-[#587266]">
                <MapPin className="h-3 w-3" /> {post.authorCity} · {post.authorBadge}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold transition ${
                post.isLiked
                  ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                  : 'border border-[#D4E2DA] bg-white text-[#355246]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              {post.likeCount}
            </button>
            <button
              type="button"
              onClick={() => toggleBookmark(post.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold transition ${
                post.isBookmarked
                  ? 'bg-[#E6F2EC] text-[#0D5C46]'
                  : 'border border-[#D4E2DA] bg-white text-[#355246]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${post.isBookmarked ? 'fill-[#0D5C46]' : ''}`} />
              {post.isBookmarked ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E2DA] bg-white px-3 py-1.5 font-extrabold text-[#355246] hover:bg-[#EFF7F3]"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
          </div>
        </div>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="max-h-[440px] w-full rounded-2xl object-cover shadow-sm"
          />
        )}

        {post.tankSpecs && (
          <div className="grid gap-2 sm:grid-cols-4 rounded-2xl border border-[#CBE0D5] bg-[#FAFDFB] p-4 text-xs">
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

        {post.recommendedPlants && post.recommendedPlants.length > 0 && (
          <div className="rounded-2xl border border-[#BBF7D0] bg-[#ECFDF5] p-4 space-y-2.5">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#065F46]">
              <ShoppingBag className="h-4 w-4" /> Shop Plants &amp; Gear Mentioned on MoonStar Cart Aqua
            </p>
            <div className="flex flex-wrap gap-2">
              {post.recommendedPlants.map((plant) => (
                <a
                  key={plant}
                  href={buildStoreSearchUrl(storeUrl, plant)}
                  target={storeUrl ? '_self' : '_blank'}
                  rel="noreferrer"
                  className="rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#0D5C46] shadow-xs ring-1 ring-[#A7F3D0] hover:bg-[#D1FAE5]"
                >
                  Find {plant} →
                </a>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Ask Nursery on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Community Discussion / Comments */}
      <section className="rounded-3xl glass-card p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#0B3B2E]">
          Community Replies &amp; Tank Tips ({post.allComments.length})
        </h2>

        <form onSubmit={handleCommentSubmit} className="space-y-3 rounded-2xl border border-[#DCE7E1] bg-[#FAFDFB] p-4 text-xs">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your name (e.g. Priya)"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
            <input
              type="text"
              placeholder="Your city (optional)"
              value={commentCity}
              onChange={(e) => setCommentCity(e.target.value)}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
          </div>
          <div className="flex gap-2">
            <input
              required
              type="text"
              placeholder="Ask a question or share what worked in your tank..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
            <button
              type="submit"
              className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-extrabold text-white"
            >
              <Send className="h-3.5 w-3.5" /> Reply
            </button>
          </div>
        </form>

        {post.allComments.length === 0 ? (
          <p className="text-xs text-[#587266]">
            No replies yet—be the first aquascaper to leave a tip or question!
          </p>
        ) : (
          <div className="space-y-3">
            {post.allComments.map((c) => (
              <div key={c.id} className="rounded-2xl border border-[#E5ECE8] bg-white p-4 text-xs space-y-1">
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
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
