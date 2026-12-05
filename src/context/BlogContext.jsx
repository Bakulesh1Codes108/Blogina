import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_POSTS } from '../data/seedPosts';
import { resolveStoreUrl } from '../utils/storeBridge';

const BlogContext = createContext(null);

const KEY_POSTS = 'blogina_community_posts_v1';
const KEY_LIKES = 'blogina_likes_v1';
const KEY_BOOKMARKS = 'blogina_bookmarks_v1';
const KEY_COMMENTS = 'blogina_comments_v1';
const KEY_THEME = 'blogina_theme_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

export function BlogProvider({ children }) {
  const [storeUrl] = useState(() => resolveStoreUrl());
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(KEY_THEME) || localStorage.getItem('moonstar_theme_v1') || 'light';
    } catch {
      return 'light';
    }
  });
  const [customPosts, setCustomPosts] = useState(() => readJson(KEY_POSTS, []));
  const [remoteStorePosts, setRemoteStorePosts] = useState([]);
  const [likedIds, setLikedIds] = useState(() => readJson(KEY_LIKES, {}));
  const [bookmarkedIds, setBookmarkedIds] = useState(() => readJson(KEY_BOOKMARKS, {}));
  const [commentsByPost, setCommentsByPost] = useState(() => readJson(KEY_COMMENTS, {}));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(KEY_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Optionally sync articles from the linked MoonStar store API if reachable
  useEffect(() => {
    if (!storeUrl) return;
    let active = true;
    fetch(`${storeUrl}/api/blog`)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (!active || !Array.isArray(rows)) return;
        const seedSlugs = new Set(SEED_POSTS.map((s) => s.slug));
        const mapped = rows
          .filter((r) => r && r.slug && !seedSlugs.has(r.slug))
          .map((r) => ({
            id: `store-${r.id || r.slug}`,
            slug: r.slug,
            title: r.title,
            excerpt: r.excerpt || '',
            content: r.content || '',
            category: r.category || 'Plant Care Guides',
            tags: String(r.tags || '')
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean),
            regionFocus: r.region_focus || 'PAN India',
            author: r.author_name || 'MoonStar Nursery Team',
            authorCity: 'Mumbai Store Hub',
            authorBadge: 'Store Article',
            tankSpecs: null,
            coverGradient: 'from-[#0B3B2E] via-[#0D5C46] to-[#0284C7]',
            coverEmoji: '🌱',
            coverImage: r.cover_image
              ? r.cover_image.startsWith('http')
                ? r.cover_image
                : `${storeUrl}${r.cover_image}`
              : '',
            readTime: `${Math.max(2, Math.ceil(String(r.content || '').split(/\s+/).length / 180))} min read`,
            likes: 18,
            featured: false,
            createdAt: r.created_at || new Date().toISOString(),
            recommendedPlants: ['Lotus', 'Anubias'],
            comments: [],
          }));
        setRemoteStorePosts(mapped);
      })
      .catch(() => {
        // Store API unreachable or CORS-blocked; standalone Blogina continues smoothly
      });
    return () => {
      active = false;
    };
  }, [storeUrl]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const posts = useMemo(() => {
    const merged = [...customPosts, ...remoteStorePosts, ...SEED_POSTS];
    return merged.map((p) => {
      const extraLikes = likedIds[p.id] ? 1 : 0;
      const baseComments = Array.isArray(p.comments) ? p.comments : [];
      const userComments = Array.isArray(commentsByPost[p.id]) ? commentsByPost[p.id] : [];
      return {
        ...p,
        likeCount: (p.likes || 0) + extraLikes,
        isLiked: Boolean(likedIds[p.id]),
        isBookmarked: Boolean(bookmarkedIds[p.id]),
        allComments: [...baseComments, ...userComments],
      };
    });
  }, [customPosts, remoteStorePosts, likedIds, bookmarkedIds, commentsByPost]);

  const toggleLike = (postId) => {
    setLikedIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      if (!next[postId]) delete next[postId];
      localStorage.setItem(KEY_LIKES, JSON.stringify(next));
      return next;
    });
  };

  const toggleBookmark = (postId) => {
    setBookmarkedIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      if (!next[postId]) delete next[postId];
      localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(next));
      showToast(next[postId] ? 'Saved to your Reading List' : 'Removed from Saved Guides');
      return next;
    });
  };

  const addComment = (postId, { author, city, text }) => {
    const cleanText = String(text || '').trim();
    const cleanAuthor = String(author || '').trim() || 'Aquascaper Guest';
    if (!cleanText) return;
    const entry = {
      id: `c-${Date.now()}`,
      author: cleanAuthor,
      city: String(city || '').trim() || 'India',
      text: cleanText,
      createdAt: new Date().toISOString(),
    };
    setCommentsByPost((prev) => {
      const existing = Array.isArray(prev[postId]) ? prev[postId] : [];
      const next = { ...prev, [postId]: [...existing, entry] };
      localStorage.setItem(KEY_COMMENTS, JSON.stringify(next));
      return next;
    });
    showToast('Comment posted to community thread!');
  };

  const createPost = (payload) => {
    const id = `community-${Date.now()}`;
    const baseSlug = slugify(payload.title) || id;
    const slug = `${baseSlug}-${String(Date.now()).slice(-4)}`;
    const words = String(payload.content || '').trim().split(/\s+/).filter(Boolean).length;
    const newPost = {
      id,
      slug,
      isUserPost: true,
      title: payload.title.trim(),
      excerpt: payload.excerpt.trim() || String(payload.content).trim().slice(0, 145) + '...',
      content: payload.content.trim(),
      category: payload.category || 'Tank Journals',
      tags: String(payload.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      regionFocus: payload.authorCity?.trim() || 'India Community',
      author: payload.author?.trim() || 'Community Aquascaper',
      authorCity: payload.authorCity?.trim() || 'India',
      authorBadge: 'Community Member',
      tankSpecs:
        payload.tankSize || payload.lighting || payload.co2
          ? {
              size: payload.tankSize || 'Custom Tank',
              lighting: payload.lighting || 'LED',
              co2: payload.co2 || 'No CO₂',
              substrate: payload.substrate || 'Planted Substrate',
            }
          : null,
      coverGradient: 'from-[#065F46] via-[#0D9488] to-[#0284C7]',
      coverEmoji: payload.coverEmoji || '🌿',
      coverImage: payload.coverImage || '',
      readTime: `${Math.max(1, Math.ceil(words / 180))} min read`,
      likes: 1,
      featured: false,
      createdAt: new Date().toISOString(),
      recommendedPlants: payload.recommendedPlants
        ? String(payload.recommendedPlants)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Anubias', 'Lotus'],
      comments: [],
    };
    setCustomPosts((prev) => {
      const next = [newPost, ...prev];
      localStorage.setItem(KEY_POSTS, JSON.stringify(next));
      return next;
    });
    showToast('Your aquascaping post is live on Blogina!');
    return newPost;
  };

  const deletePost = (postId) => {
    setCustomPosts((prev) => {
      const next = prev.filter((p) => p.id !== postId);
      localStorage.setItem(KEY_POSTS, JSON.stringify(next));
      return next;
    });
    showToast('Community post removed');
  };

  return (
    <BlogContext.Provider
      value={{
        storeUrl,
        theme,
        toggleTheme,
        posts,
        toggleLike,
        toggleBookmark,
        addComment,
        createPost,
        deletePost,
        toast,
        showToast,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error('useBlog must be used within BlogProvider');
  return ctx;
}
