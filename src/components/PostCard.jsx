import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MessageSquare, Bookmark, Clock, ArrowUpRight, Star, BellRing, Check } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export default function PostCard({ post }) {
  const navigate = useNavigate();
  const { personas, toggleLike, toggleBookmark, toggleSubscribe } = useBlog();
  const creator = personas.find((p) => p.handle === post.authorHandle);

  return (
    <article
      onClick={() => navigate(`/post/${post.slug}`)}
      className="group cursor-pointer overflow-hidden rounded-3xl neu-surface flex flex-col justify-between transition duration-200 hover:-translate-y-1"
    >
      <div>
        {post.coverImage ? (
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold text-[#0B3B2E] shadow-xs">
              {post.format || post.category}
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
              {post.coverEmoji} {post.category}
            </span>
          </div>
        ) : (
          <div
            className={`relative flex h-36 items-end justify-between bg-gradient-to-br ${
              post.coverGradient || 'from-[#0B3B2E] via-[#0D5C46] to-[#0284C7]'
            } p-4 text-white`}
          >
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold backdrop-blur-md">
                {post.format || post.category}
              </span>
              <p className="text-[11px] font-bold text-white/90">{post.category}</p>
            </div>
            <span className="text-4xl drop-shadow-md" aria-hidden="true">
              {post.coverEmoji || '🌿'}
            </span>
          </div>
        )}

        <div className="p-5 space-y-3">
          {/* Creator Persona Header (FB + Substack style) */}
          <div className="flex items-center justify-between gap-2">
            <Link
              to={`/creator/${post.authorHandle || 'moonstaraqua'}`}
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 min-w-0 hover:opacity-85"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F2EC] text-sm">
                {creator?.avatarEmoji || post.coverEmoji || '🌿'}
              </span>
              <div className="min-w-0 text-[11px]">
                <p className="truncate font-extrabold text-[#0B3B2E]">{post.author}</p>
                <p className="truncate text-[10px] text-[#587266]">
                  {post.authorCity}
                  {creator?.rating ? ` · ★ ${creator.rating}` : ''}
                </p>
              </div>
            </Link>

            {creator && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSubscribe(creator.handle);
                }}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
                  creator.isSubscribed
                    ? 'bg-[#E6F2EC] text-[#0D5C46]'
                    : 'neu-btn-primary text-white'
                }`}
              >
                {creator.isSubscribed ? <Check className="h-2.5 w-2.5" /> : <BellRing className="h-2.5 w-2.5" />}
                {creator.isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            )}
          </div>

          <h2 className="font-display text-lg font-bold leading-snug text-[#0B3B2E] group-hover:text-[#0284C7] transition-colors">
            {post.title}
          </h2>

          <p className="text-xs leading-relaxed text-[#436053] line-clamp-3">{post.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold text-[#587266]">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readTime}
            </span>
            {creator && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-900">
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                {creator.salesCount} sold · {creator.rating}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#E5ECE8] px-5 py-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(post.id);
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-extrabold transition ${
              post.isLiked
                ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                : 'neu-inset text-[#355246]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            {post.likeCount}
          </button>

          <span className="inline-flex items-center gap-1 rounded-full neu-inset px-2.5 py-1 font-bold text-[#355246]">
            <MessageSquare className="h-3.5 w-3.5" />
            {post.allComments.length}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(post.id);
            }}
            aria-label="Save guide"
            className={`rounded-full p-1.5 transition ${
              post.isBookmarked ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'text-[#587266] hover:bg-[#F4FAF7]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${post.isBookmarked ? 'fill-[#0D5C46]' : ''}`} />
          </button>
        </div>

        <span className="inline-flex items-center gap-1 font-extrabold text-[#0284C7]">
          Read <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
