import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEED_MARKET_LISTINGS,
  SEED_PERSONAS,
  SEED_PINS,
  SEED_POSTS,
  SEED_REELS,
  SEED_SUGGESTIONS,
} from '../data/communityData';
import { resolveStoreUrl } from '../utils/storeBridge';
import { trackEvent } from '../utils/analytics';

const BlogContext = createContext(null);

const KEY_POSTS = 'blogina_community_posts_v2';
const KEY_REELS = 'blogina_community_reels_v2';
const KEY_PINS = 'blogina_community_pins_v2';
const KEY_MARKET = 'blogina_community_market_v2';
const KEY_SUGGESTIONS = 'blogina_community_suggestions_v1';
const KEY_SUGGESTION_VOTES = 'blogina_suggestion_votes_v1';
const KEY_PERSONA = 'blogina_my_persona_v2';
const KEY_SUBS = 'blogina_subscriptions_v2';
const KEY_LIKES = 'blogina_likes_v2';
const KEY_REEL_LIKES = 'blogina_reel_likes_v2';
const KEY_BOOKMARKS = 'blogina_bookmarks_v2';
const KEY_SAVED_PINS = 'blogina_saved_pins_v2';
const KEY_COMMENTS = 'blogina_comments_v2';
const KEY_COMMENT_LIKES = 'blogina_comment_likes_v1';
const KEY_MARKET_REVIEWS = 'blogina_market_reviews_v2';
const KEY_THEME = 'blogina_theme_v1';

const DEFAULT_PERSONA = {
  handle: 'you_aquascaper',
  name: 'Aquascaper Member',
  city: 'Mumbai, India',
  avatarEmoji: '🐠',
  badge: 'Community Creator & Seller',
  specialty: 'Low-Tech Nature Scapes & Plant Trimmings',
  bio: 'Sharing tank updates, solving beginner plant queries, and selling healthy home-grown cuttings.',
  whatsapp: '919619001470',
  newsletterTitle: 'My Tank Journal Notes',
  newsletterFreq: 'Weekly updates',
  followers: 24,
  attentionScore: 76,
  salesCount: 3,
  rating: 5.0,
  reviewCount: 2,
  verified: false,
  reviews: [],
};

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

  const [myPersona, setMyPersona] = useState(() => readJson(KEY_PERSONA, DEFAULT_PERSONA));
  const [customPosts, setCustomPosts] = useState(() => readJson(KEY_POSTS, []));
  const [customReels, setCustomReels] = useState(() => readJson(KEY_REELS, []));
  const [customPins, setCustomPins] = useState(() => readJson(KEY_PINS, []));
  const [customListings, setCustomListings] = useState(() => readJson(KEY_MARKET, []));
  const [customSuggestions, setCustomSuggestions] = useState(() => readJson(KEY_SUGGESTIONS, []));
  const [suggestionVotes, setSuggestionVotes] = useState(() => readJson(KEY_SUGGESTION_VOTES, {}));
  const [remoteStorePosts, setRemoteStorePosts] = useState([]);

  const [subscribedHandles, setSubscribedHandles] = useState(() => readJson(KEY_SUBS, { moonstaraqua: true }));
  const [likedIds, setLikedIds] = useState(() => readJson(KEY_LIKES, {}));
  const [reelLikedIds, setReelLikedIds] = useState(() => readJson(KEY_REEL_LIKES, {}));
  const [bookmarkedIds, setBookmarkedIds] = useState(() => readJson(KEY_BOOKMARKS, {}));
  const [savedPinIds, setSavedPinIds] = useState(() => readJson(KEY_SAVED_PINS, {}));
  const [commentsByPost, setCommentsByPost] = useState(() => readJson(KEY_COMMENTS, {}));
  const [commentLikes, setCommentLikes] = useState(() => readJson(KEY_COMMENT_LIKES, {}));
  const [marketReviewsById, setMarketReviewsById] = useState(() => readJson(KEY_MARKET_REVIEWS, {}));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(KEY_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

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
            format: 'Store Dispatch',
            title: r.title,
            excerpt: r.excerpt || '',
            content: r.content || '',
            category: r.category || 'Plant Care Guides',
            tags: String(r.tags || '')
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean),
            queryTopics: [],
            regionFocus: r.region_focus || 'PAN India',
            authorHandle: 'moonstaraqua',
            author: r.author_name || 'MoonStar Nursery Hub',
            authorCity: 'Mumbai Store Hub',
            authorBadge: 'Verified Nursery',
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
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [storeUrl]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const updateMyPersona = (patch) => {
    setMyPersona((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(KEY_PERSONA, JSON.stringify(next));
      return next;
    });
    showToast('Persona profile updated!');
  };

  const personas = useMemo(() => {
    const base = [...SEED_PERSONAS, { ...myPersona, isCurrentUser: true }];
    return base.map((p) => {
      const isSub = Boolean(subscribedHandles[p.handle]);
      return {
        ...p,
        isSubscribed: isSub,
        followerCount: (p.followers || 0) + (isSub ? 1 : 0),
      };
    });
  }, [myPersona, subscribedHandles]);

  const mapComments = (itemId, baseComments = []) => {
    const userComments = Array.isArray(commentsByPost[itemId]) ? commentsByPost[itemId] : [];
    return [...baseComments, ...userComments].map((c) => ({
      ...c,
      isLiked: Boolean(commentLikes[c.id]),
      likeCount: (c.likes || 0) + (commentLikes[c.id] ? 1 : 0),
    }));
  };

  const posts = useMemo(() => {
    const merged = [...customPosts, ...remoteStorePosts, ...SEED_POSTS];
    return merged.map((p) => {
      const extraLikes = likedIds[p.id] ? 1 : 0;
      return {
        ...p,
        likeCount: (p.likes || 0) + extraLikes,
        isLiked: Boolean(likedIds[p.id]),
        isBookmarked: Boolean(bookmarkedIds[p.id]),
        allComments: mapComments(p.id, Array.isArray(p.comments) ? p.comments : []),
      };
    });
  }, [customPosts, remoteStorePosts, likedIds, bookmarkedIds, commentsByPost, commentLikes]);

  const reels = useMemo(() => {
    return [...customReels, ...SEED_REELS].map((r) => ({
      ...r,
      likeCount: (r.likes || 0) + (reelLikedIds[r.id] ? 1 : 0),
      isLiked: Boolean(reelLikedIds[r.id]),
      allComments: mapComments(r.id, Array.isArray(r.comments) ? r.comments : []),
    }));
  }, [customReels, reelLikedIds, commentsByPost, commentLikes]);

  const pins = useMemo(() => {
    return [...customPins, ...SEED_PINS].map((pin) => ({
      ...pin,
      isSaved: Boolean(savedPinIds[pin.id]),
      saveCount: (pin.saves || 0) + (savedPinIds[pin.id] ? 1 : 0),
      allComments: mapComments(pin.id, Array.isArray(pin.comments) ? pin.comments : []),
    }));
  }, [customPins, savedPinIds, commentsByPost, commentLikes]);

  const listings = useMemo(() => {
    return [...customListings, ...SEED_MARKET_LISTINGS].map((item) => {
      const baseRevs = Array.isArray(item.reviews) ? item.reviews : [];
      const extraRevs = Array.isArray(marketReviewsById[item.id]) ? marketReviewsById[item.id] : [];
      const allReviews = [...extraRevs, ...baseRevs];
      const avgRating =
        allReviews.length > 0
          ? Number((allReviews.reduce((s, r) => s + Number(r.rating || 5), 0) / allReviews.length).toFixed(1))
          : item.sellerRating || 4.9;
      return {
        ...item,
        allReviews,
        liveRating: avgRating,
        liveSales: (item.sellerSales || 0) + extraRevs.length,
        allComments: mapComments(item.id, []),
      };
    });
  }, [customListings, marketReviewsById, commentsByPost, commentLikes]);

  const toggleSubscribe = (handle) => {
    setSubscribedHandles((prev) => {
      const next = { ...prev, [handle]: !prev[handle] };
      if (!next[handle]) delete next[handle];
      localStorage.setItem(KEY_SUBS, JSON.stringify(next));
      trackEvent('social', next[handle] ? 'subscribe' : 'unsubscribe', `@${handle}`);
      showToast(next[handle] ? `Subscribed to @${handle} newsletter & feed!` : `Unsubscribed from @${handle}`);
      return next;
    });
  };

  const toggleLike = (postId) => {
    setLikedIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      if (!next[postId]) delete next[postId];
      localStorage.setItem(KEY_LIKES, JSON.stringify(next));
      trackEvent('blog', next[postId] ? 'like_post' : 'unlike_post', postId);
      return next;
    });
  };

  const toggleReelLike = (reelId) => {
    setReelLikedIds((prev) => {
      const next = { ...prev, [reelId]: !prev[reelId] };
      if (!next[reelId]) delete next[reelId];
      localStorage.setItem(KEY_REEL_LIKES, JSON.stringify(next));
      trackEvent('reel', next[reelId] ? 'like_reel' : 'unlike_reel', reelId);
      return next;
    });
  };

  const toggleBookmark = (postId) => {
    setBookmarkedIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      if (!next[postId]) delete next[postId];
      localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(next));
      showToast(next[postId] ? 'Saved to Reading List' : 'Removed from Reading List');
      return next;
    });
  };

  const toggleSavePin = (pinId) => {
    setSavedPinIds((prev) => {
      const next = { ...prev, [pinId]: !prev[pinId] };
      if (!next[pinId]) delete next[pinId];
      localStorage.setItem(KEY_SAVED_PINS, JSON.stringify(next));
      showToast(next[pinId] ? 'Pinned to your Aquascape Moodboard!' : 'Unpinned from Moodboard');
      return next;
    });
  };

  const addComment = (itemId, { author, city, text, gifId, gifUrl, imageUrl }) => {
    const cleanText = String(text || '').trim();
    if (!cleanText && !gifId && !gifUrl && !imageUrl) return;
    const entry = {
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      author: String(author || '').trim() || myPersona.name,
      authorEmoji: myPersona.avatarEmoji || '🐠',
      city: String(city || '').trim() || myPersona.city,
      text: cleanText,
      gifId: gifId || '',
      gifUrl: String(gifUrl || '').trim(),
      imageUrl: imageUrl || '',
      likes: 0,
      createdAt: new Date().toISOString(),
    };
    setCommentsByPost((prev) => {
      const existing = Array.isArray(prev[itemId]) ? prev[itemId] : [];
      const next = { ...prev, [itemId]: [...existing, entry] };
      localStorage.setItem(KEY_COMMENTS, JSON.stringify(next));
      return next;
    });
    trackEvent('social', 'add_rich_comment', itemId, {
      hasGif: Boolean(gifId || gifUrl),
      hasImage: Boolean(imageUrl),
    });
    showToast('Reply posted!');
  };

  const toggleCommentLike = (commentId) => {
    setCommentLikes((prev) => {
      const next = { ...prev, [commentId]: !prev[commentId] };
      if (!next[commentId]) delete next[commentId];
      localStorage.setItem(KEY_COMMENT_LIKES, JSON.stringify(next));
      trackEvent('social', next[commentId] ? 'like_comment' : 'unlike_comment', commentId);
      return next;
    });
  };

  const createQuickPost = ({ text, image, emoji }) => {
    const cleanText = String(text || '').trim();
    if (!cleanText && !image) return null;
    const headline = cleanText ? cleanText.split('\n')[0].slice(0, 88) : 'Fresh Tank Snapshot';
    return createPost({
      title: headline,
      excerpt: cleanText,
      content: cleanText || 'Sharing a quick update from my planted aquarium!',
      category: 'Aquascaping Showcases',
      tags: 'community-feed, tank-update',
      coverEmoji: emoji || myPersona.avatarEmoji || '🌿',
      coverImage: image || '',
      author: myPersona.name,
      authorCity: myPersona.city,
      isQuickFeed: true,
    });
  };

  const addListingReview = (listingId, { buyer, rating, text }) => {
    const cleanText = String(text || '').trim();
    if (!cleanText) return;
    const rev = {
      id: `mr-${Date.now()}`,
      buyer: String(buyer || '').trim() || myPersona.name,
      rating: Number(rating || 5),
      text: cleanText,
      createdAt: new Date().toISOString(),
    };
    setMarketReviewsById((prev) => {
      const existing = Array.isArray(prev[listingId]) ? prev[listingId] : [];
      const next = { ...prev, [listingId]: [rev, ...existing] };
      localStorage.setItem(KEY_MARKET_REVIEWS, JSON.stringify(next));
      return next;
    });
    showToast('Verified buyer rating added!');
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
      format: payload.category === 'Newsletter' ? 'Substack Newsletter' : 'Community Story',
      title: payload.title.trim(),
      excerpt: payload.excerpt?.trim() || String(payload.content).trim().slice(0, 145) + '...',
      content: payload.content.trim(),
      category: payload.category || 'Tank Journals',
      tags: String(payload.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      queryTopics: String(payload.tags || '')
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      regionFocus: payload.authorCity?.trim() || myPersona.city,
      authorHandle: myPersona.handle,
      author: payload.author?.trim() || myPersona.name,
      authorCity: payload.authorCity?.trim() || myPersona.city,
      authorBadge: myPersona.badge,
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
      coverEmoji: payload.coverEmoji || myPersona.avatarEmoji || '🌿',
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
    trackEvent('blog', 'publish_post', newPost.title, { category: newPost.category });
    showToast('Published to Blogina Feed!');
    return newPost;
  };

  const createReel = (payload) => {
    const newReel = {
      id: `reel-u-${Date.now()}`,
      isUserReel: true,
      title: payload.title.trim(),
      caption: payload.caption?.trim() || 'Fresh aquascape reel shared on Blogina!',
      duration: '0:20',
      audioTag: payload.audioTag?.trim() || 'Ambient Tank Audio',
      sceneTheme: payload.sceneTheme || 'emerald',
      speciesTags: String(payload.speciesTags || 'Anubias, Moss')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      fbInstaHashtags: String(payload.fbInstaHashtags || '#AquascapingIndia #PlantedTank #MoonStarAqua')
        .split(/[\s,]+/)
        .map((t) => (t ? (t.startsWith('#') ? t : `#${t}`) : ''))
        .filter(Boolean),
      fbReelUrl: String(payload.fbReelUrl || '').trim(),
      igReelUrl: String(payload.igReelUrl || '').trim(),
      authorHandle: myPersona.handle,
      author: myPersona.name,
      city: myPersona.city,
      views: '1',
      likes: 1,
      linkedProductTitle: payload.linkedProductTitle?.trim() || '',
      linkedPrice: Number(payload.linkedPrice || 0),
      posterImage: payload.posterImage || '',
      videoUrl: payload.videoUrl || '',
    };
    setCustomReels((prev) => {
      const next = [newReel, ...prev];
      localStorage.setItem(KEY_REELS, JSON.stringify(next));
      return next;
    });
    showToast('Aquarium Reel is live!');
    return newReel;
  };

  const createPin = (payload) => {
    const newPin = {
      id: `pin-u-${Date.now()}`,
      title: payload.title.trim(),
      board: payload.board || 'Nature Scape',
      aspect: 'tall',
      gradient: 'from-[#064E3B] via-[#0D9488] to-[#0284C7]',
      emoji: payload.emoji || '🌿',
      image: payload.image || '',
      authorHandle: myPersona.handle,
      author: myPersona.name,
      saves: 1,
      specs: payload.specs?.trim() || 'Community Aquascape Inspiration',
    };
    setCustomPins((prev) => {
      const next = [newPin, ...prev];
      localStorage.setItem(KEY_PINS, JSON.stringify(next));
      return next;
    });
    showToast('Pin added to Moodboard!');
    return newPin;
  };

  const createListing = (payload) => {
    const newItem = {
      id: `mkt-u-${Date.now()}`,
      title: payload.title.trim(),
      category: payload.category || 'Live Plant Bundles',
      price: Number(payload.price || 499),
      originalPrice: Number(payload.originalPrice || 0),
      city: payload.city?.trim() || myPersona.city,
      badge: payload.badge?.trim() || 'Community Seller',
      description: payload.description.trim(),
      sellerHandle: myPersona.handle,
      sellerName: myPersona.name,
      sellerRating: myPersona.rating || 5.0,
      sellerSales: myPersona.salesCount || 1,
      emoji: payload.emoji || '🌿',
      image: payload.image || '',
      investmentNote: payload.investmentNote?.trim() || 'Direct creator sale on Blogina Marketplace',
      reviews: [],
    };
    setCustomListings((prev) => {
      const next = [newItem, ...prev];
      localStorage.setItem(KEY_MARKET, JSON.stringify(next));
      return next;
    });
    showToast('Marketplace listing published!');
    return newItem;
  };

  const deletePost = (postId) => {
    setCustomPosts((prev) => {
      const next = prev.filter((p) => p.id !== postId);
      localStorage.setItem(KEY_POSTS, JSON.stringify(next));
      return next;
    });
    showToast('Post deleted');
  };

  const findQueryMatches = (rawQuestion) => {
    const tokens = String(rawQuestion || '')
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);
    if (tokens.length === 0) {
      return { matchedPosts: posts.slice(0, 2), matchedExperts: personas.slice(0, 2) };
    }
    const matchedPosts = posts
      .map((p) => {
        const hay = `${p.title} ${p.excerpt} ${p.tags.join(' ')} ${(p.queryTopics || []).join(' ')}`.toLowerCase();
        const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
        return { post: p, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.post);

    const matchedExperts = personas
      .map((per) => {
        const hay = `${per.name} ${per.specialty} ${per.bio}`.toLowerCase();
        const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
        return { per, score: score + (per.rating || 4.5) * 0.1 };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.per);

    trackEvent('query_solver', 'solve_query', rawQuestion);
    return {
      matchedPosts: matchedPosts.length ? matchedPosts : posts.slice(0, 2),
      matchedExperts,
    };
  };

  const suggestions = useMemo(() => {
    const merged = [...customSuggestions, ...SEED_SUGGESTIONS];
    return merged.map((s) => ({
      ...s,
      isVoted: Boolean(suggestionVotes[s.id]),
      voteCount: (s.votes || 0) + (suggestionVotes[s.id] ? 1 : 0),
    }));
  }, [customSuggestions, suggestionVotes]);

  const submitSuggestion = (payload) => {
    const item = {
      id: `sug-${Date.now()}`,
      type: payload.type || 'Feature Idea',
      title: String(payload.title || '').trim(),
      details: String(payload.details || '').trim(),
      author: String(payload.author || '').trim() || myPersona.name,
      votes: 1,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    if (!item.title) return null;
    setCustomSuggestions((prev) => {
      const next = [item, ...prev];
      localStorage.setItem(KEY_SUGGESTIONS, JSON.stringify(next));
      return next;
    });
    trackEvent('repo_feedback', 'submit_suggestion', item.title, { type: item.type });
    if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      }).catch(() => {});
    }
    showToast('Suggestion saved! Thank you for helping grow Blogina.');
    return item;
  };

  const upvoteSuggestion = (id) => {
    setSuggestionVotes((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) delete next[id];
      localStorage.setItem(KEY_SUGGESTION_VOTES, JSON.stringify(next));
      trackEvent('repo_feedback', 'upvote_suggestion', id);
      return next;
    });
  };

  const updateSuggestionStatus = (id, status) => {
    setCustomSuggestions((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, status } : s));
      localStorage.setItem(KEY_SUGGESTIONS, JSON.stringify(next));
      return next;
    });
    showToast(`Suggestion marked ${status}`);
  };

  return (
    <BlogContext.Provider
      value={{
        storeUrl,
        theme,
        toggleTheme,
        myPersona,
        updateMyPersona,
        personas,
        posts,
        reels,
        pins,
        listings,
        suggestions,
        toggleSubscribe,
        toggleLike,
        toggleReelLike,
        toggleBookmark,
        toggleSavePin,
        addComment,
        toggleCommentLike,
        addListingReview,
        createPost,
        createQuickPost,
        createReel,
        createPin,
        createListing,
        deletePost,
        findQueryMatches,
        submitSuggestion,
        upvoteSuggestion,
        updateSuggestionStatus,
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
