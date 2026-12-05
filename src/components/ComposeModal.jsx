import React, { useState } from 'react';
import { X, ImagePlus, Sparkles } from 'lucide-react';
import { BLOG_CATEGORIES } from '../data/seedPosts';
import { useBlog } from '../context/BlogContext';

const EMOJI_OPTIONS = ['🌿', '🪷', '🦐', '🪵', '💎', '🌱', '🐟', '💧'];

export default function ComposeModal({ open, onClose, onCreated }) {
  const { createPost } = useBlog();
  const [form, setForm] = useState({
    title: '',
    author: '',
    authorCity: '',
    category: 'Tank Journals',
    tankSize: '',
    lighting: '',
    co2: 'No CO₂',
    substrate: '',
    tags: '',
    recommendedPlants: 'Anubias, Moss',
    excerpt: '',
    content: '',
    coverEmoji: '🌿',
    coverImage: '',
  });

  if (!open) return null;

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      alert('Please choose an image smaller than 1.8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, coverImage: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    const created = createPost(form);
    setForm({
      title: '',
      author: '',
      authorCity: '',
      category: 'Tank Journals',
      tankSize: '',
      lighting: '',
      co2: 'No CO₂',
      substrate: '',
      tags: '',
      recommendedPlants: 'Anubias, Moss',
      excerpt: '',
      content: '',
      coverEmoji: '🌿',
      coverImage: '',
    });
    onClose();
    if (onCreated) onCreated(created);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl glass-card p-5 sm:p-7 shadow-2xl space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-[#DDE7E1] pb-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
              <Sparkles className="h-3 w-3" /> Community Aquascape Composer
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0B3B2E]">
              Share Your Tank Journal or Plant Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close composer"
            className="rounded-xl p-2 text-[#4F6B5E] hover:bg-[#EFF7F3]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-[#355246]">Your Name *</label>
              <input
                required
                type="text"
                placeholder="e.g. Aarav Shah"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#355246]">City / Region</label>
              <input
                type="text"
                placeholder="e.g. Mumbai / Bengaluru / Dubai"
                value={form.authorCity}
                onChange={(e) => setForm({ ...form, authorCity: e.target.value })}
                className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-bold text-[#355246]">Headline *</label>
            <input
              required
              type="text"
              placeholder="e.g. My 45cm Low-Tech Driftwood & Anubias Setup — 60 Day Update"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2 font-bold"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-[#355246]">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2 font-semibold"
              >
                {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#355246]">Badge Icon</label>
              <div className="flex flex-wrap gap-1.5">
                {EMOJI_OPTIONS.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setForm({ ...form, coverEmoji: em })}
                    className={`rounded-lg border px-2 py-1 text-sm ${
                      form.coverEmoji === em
                        ? 'border-[#0D5C46] bg-[#E6F2EC]'
                        : 'border-[#D4E2DA] bg-white'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-4">
            <input
              type="text"
              placeholder="Tank Size (e.g. 60cm)"
              value={form.tankSize}
              onChange={(e) => setForm({ ...form, tankSize: e.target.value })}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
            <input
              type="text"
              placeholder="Lighting (e.g. 18W LED)"
              value={form.lighting}
              onChange={(e) => setForm({ ...form, lighting: e.target.value })}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
            <input
              type="text"
              placeholder="CO₂ (e.g. No CO₂)"
              value={form.co2}
              onChange={(e) => setForm({ ...form, co2: e.target.value })}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
            <input
              type="text"
              placeholder="Substrate (e.g. River Sand)"
              value={form.substrate}
              onChange={(e) => setForm({ ...form, substrate: e.target.value })}
              className="rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
          </div>

          <div>
            <label className="mb-1 block font-bold text-[#355246]">Short Summary</label>
            <input
              type="text"
              placeholder="1–2 lines shown on the community feed card..."
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
            />
          </div>

          <div>
            <label className="mb-1 block font-bold text-[#355246]">Your Aquascape Story / Care Notes *</label>
            <textarea
              required
              rows={5}
              placeholder="Share what worked, plant list, dosing schedule, algae tips, or questions for the community..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2 leading-relaxed"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-[#355246]">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="e.g. low-tech, shrimp, driftwood"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full rounded-xl border border-[#D4E2DA] bg-white px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#355246]">Optional Tank Photo</label>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#9EC5B2] bg-[#FAFDFB] px-3 py-2 font-semibold text-[#0D5C46] hover:bg-[#EFF7F3]">
                <ImagePlus className="h-4 w-4" />
                <span>{form.coverImage ? 'Photo attached ✓ (tap to change)' : 'Upload tank photo (<1.8MB)'}</span>
                <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="neu-btn rounded-xl border px-4 py-2 font-extrabold text-[#355246]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="neu-btn-primary rounded-xl px-5 py-2 font-extrabold text-white"
            >
              Publish to Blogina →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
