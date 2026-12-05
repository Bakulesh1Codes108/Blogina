import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageSquare, Bookmark, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export default function PostCard({ post }) {
  const navigate = useNavigate();
  const { toggleLike, toggleBookmark } = useBlog();

  return (
    <article
      onClick={() => navigate(`/post/${post.slug}`)}
      className="group cursor-pointer overflow-hidden rounded-3xl glass-card flex flex-col justify-between transition hover:-translate-y-0.5 hover:shadow-xl"
    >
      <div>
        {post.coverImage ? (
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-md">
              {post.coverEmoji} {post.category}
            </span>
          </div>
        ) : (
          <div
            className={`relative flex h-36 items-end justify-between bg-gradient-to-br ${
              post.coverGradient || 'from-[#0B3B2E] via-[#0D5C46] to-[#0284C7]'
            } p-4 text-white`}
          >
            <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-extrabold backdrop-blur-md">
              {post.category}
            </span>
            <span className="text-4xl drop-shadow-md" aria-hidden="true">
              {post.coverEmoji || '🌿'}
            </span>
          </div>
        )}

        <div className="p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#4F6B5E]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-[#0D5C46]" />
              {post.author} · {post.authorCity}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readTime}
            </span>
          </div>

          <h2 className="font-display text-lg font-bold leading-snug text-[#0B3B2E] group-hover:text-[#0284C7] transition-colors">
            {post.title}
          </h2>

          <p className="text-xs leading-relaxed text-[#436053] line-clamp-3">{post.excerpt}</p>

          {post.tankSpecs && (
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F4FAF7] p-2.5 text-[10px] font-semibold text-[#355246]">
              <span className="truncate">📏 {post.tankSpecs.size}</span>
              <span className="truncate">💡 {post.tankSpecs.lighting}</span>
              <span className="truncate">🫧 {post.tankSpecs.co2}</span>
              <span className="truncate">🪨 {post.tankSpecs.substrate}</span>
            </div>
          )}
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
                : 'bg-[#F4FAF7] text-[#355246] hover:bg-[#E6F2EC]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            {post.likeCount}
          </button>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4FAF7] px-2.5 py-1 font-bold text-[#355246]">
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
              post.isBookmarked
                ? 'bg-[#E6F2EC] text-[#0D5C46]'
                : 'text-[#587266] hover:bg-[#F4FAF7]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${post.isBookmarked ? 'fill-[#0D5C46]' : ''}`} />
          </button>
        </div>

        <span className="inline-flex items-center gap-1 font-extrabold text-[#0D5C46]">
          Read <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );
}
