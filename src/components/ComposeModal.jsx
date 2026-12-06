import React, { useEffect, useState } from 'react';
import { X, ImagePlus, Sparkles, Newspaper, Film, LayoutGrid, ShoppingBag } from 'lucide-react';
import { BLOG_CATEGORIES, MARKET_CATEGORIES, PIN_BOARDS, VIRAL_REEL_HASHTAGS } from '../data/communityData';
import { useBlog } from '../context/BlogContext';

const EMOJI_OPTIONS = ['🌿', '🪷', '🦐', '🪵', '💎', '🌱', '🐟', '🧪'];

export default function ComposeModal({ open, initialMode = 'post', onClose, onCreated }) {
  const { myPersona, createPost, createReel, createPin, createListing } = useBlog();
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    if (open) setMode(initialMode || 'post');
  }, [open, initialMode]);

  const [postForm, setPostForm] = useState({
    title: '',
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

  const [reelForm, setReelForm] = useState({
    title: '',
    caption: '',
    sceneTheme: 'emerald',
    speciesTags: 'Anubias Nana, Red Cherry Shrimp',
    fbInstaHashtags: '#AquascapingIndia #PlantedTank #MoonStarAqua',
    fbReelUrl: '',
    igReelUrl: '',
    linkedProductTitle: '',
    linkedPrice: '499',
    audioTag: 'Ambient Tank Bubbles',
    posterImage: '',
  });

  const [pinForm, setPinForm] = useState({
    title: '',
    board: 'Nature Scape',
    specs: '',
    emoji: '🌿',
    image: '',
  });

  const [mktForm, setMktForm] = useState({
    title: '',
    category: 'Live Plant Bundles',
    price: '499',
    originalPrice: '699',
    city: myPersona.city,
    badge: 'Creator Direct',
    investmentNote: '',
    description: '',
    emoji: '🌿',
    image: '',
  });

  if (!open) return null;

  const pickImage = (onDataUrl) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      alert('Please choose an image smaller than 1.8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'post') {
      const created = createPost({ ...postForm, author: myPersona.name, authorCity: myPersona.city });
      onClose();
      onCreated?.('post', created);
    } else if (mode === 'reel') {
      const created = createReel(reelForm);
      onClose();
      onCreated?.('reel', created);
    } else if (mode === 'pin') {
      const created = createPin(pinForm);
      onClose();
      onCreated?.('pin', created);
    } else if (mode === 'market') {
      const created = createListing(mktForm);
      onClose();
      onCreated?.('market', created);
    }
  };

  const modes = [
    { id: 'post', label: 'Blog / Substack', icon: Newspaper },
    { id: 'reel', label: 'Aquarium Reel', icon: Film },
    { id: 'pin', label: 'Pin Scape', icon: LayoutGrid },
    { id: 'market', label: 'Sell / Investment', icon: ShoppingBag },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl neu-surface p-5 sm:p-7 shadow-2xl space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-[#DDE7E1] pb-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
              <Sparkles className="h-3 w-3" /> Publishing as {myPersona.avatarEmoji} {myPersona.name}
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0B3B2E]">
              Create &amp; Compete on Blogina
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close composer"
            className="neu-btn rounded-xl p-2 text-[#4F6B5E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 neu-inset rounded-2xl p-1.5">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-extrabold transition ${
                  mode === m.id ? 'neu-btn-primary text-white' : 'text-[#355246] hover:bg-white/60'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'post' && (
            <>
              <input
                required
                type="text"
                placeholder="Headline (e.g. How I Stopped Hair Algae in My 60cm Mumbai Tank)"
                value={postForm.title}
                onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 font-bold"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={postForm.category}
                  onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-semibold"
                >
                  {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <div className="flex flex-wrap items-center gap-1">
                  {EMOJI_OPTIONS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setPostForm({ ...postForm, coverEmoji: em })}
                      className={`rounded-lg border px-2 py-1 text-sm ${
                        postForm.coverEmoji === em ? 'border-[#0284C7] bg-sky-50' : 'bg-white'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-4">
                <input
                  type="text"
                  placeholder="Tank Size"
                  value={postForm.tankSize}
                  onChange={(e) => setPostForm({ ...postForm, tankSize: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Lighting"
                  value={postForm.lighting}
                  onChange={(e) => setPostForm({ ...postForm, lighting: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="CO₂"
                  value={postForm.co2}
                  onChange={(e) => setPostForm({ ...postForm, co2: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Substrate"
                  value={postForm.substrate}
                  onChange={(e) => setPostForm({ ...postForm, substrate: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <input
                type="text"
                placeholder="Short summary for Substack/Medium feed cards..."
                value={postForm.excerpt}
                onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                className="w-full rounded-xl border px-3 py-2"
              />
              <textarea
                required
                rows={5}
                placeholder="Write your aquascape story, Q&A fix, or newsletter dispatch..."
                value={postForm.content}
                onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                className="w-full rounded-xl border px-3 py-2 leading-relaxed"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Tags (e.g. low-tech, algae, shrimp)"
                  value={postForm.tags}
                  onChange={(e) => setPostForm({ ...postForm, tags: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#0D5C46]/40 bg-[#FAFDFB] px-3 py-2 font-semibold text-[#0D5C46]">
                  <ImagePlus className="h-4 w-4" />
                  <span>{postForm.coverImage ? 'Cover attached ✓' : 'Attach tank photo'}</span>
                  <input type="file" accept="image/*" onChange={pickImage((img) => setPostForm({ ...postForm, coverImage: img }))} className="hidden" />
                </label>
              </div>
            </>
          )}

          {mode === 'reel' && (
            <>
              <input
                required
                type="text"
                placeholder="Reel Hook Title (e.g. Morning CO₂ Pearling in My 2ft Jungle!)"
                value={reelForm.title}
                onChange={(e) => setReelForm({ ...reelForm, title: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 font-bold"
              />
              <textarea
                required
                rows={3}
                placeholder="Short engaging caption describing your single aquarium reel..."
                value={reelForm.caption}
                onChange={(e) => setReelForm({ ...reelForm, caption: e.target.value })}
                className="w-full rounded-xl border px-3 py-2"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={reelForm.sceneTheme}
                  onChange={(e) => setReelForm({ ...reelForm, sceneTheme: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-semibold"
                >
                  <option value="emerald">Emerald Nature Tank Scene</option>
                  <option value="ocean">Ocean Blue Driftwood Scene</option>
                  <option value="lotus">Ruby Lotus Pond Scene</option>
                  <option value="ruby">Red Shrimp Botanical Scene</option>
                </select>
                <input
                  type="text"
                  placeholder="Species Tags (comma separated)"
                  value={reelForm.speciesTags}
                  onChange={(e) => setReelForm({ ...reelForm, speciesTags: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="url"
                  placeholder="Facebook Reel URL (optional, free link/embed)"
                  value={reelForm.fbReelUrl}
                  onChange={(e) => setReelForm({ ...reelForm, fbReelUrl: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="url"
                  placeholder="Instagram Reel URL (optional, free cross-link)"
                  value={reelForm.igReelUrl}
                  onChange={(e) => setReelForm({ ...reelForm, igReelUrl: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <div className="space-y-1.5">
                <input
                  type="text"
                  placeholder="FB & Instagram Viral Hashtags (e.g. #AquascapingIndia #BowlLotus)"
                  value={reelForm.fbInstaHashtags}
                  onChange={(e) => setReelForm({ ...reelForm, fbInstaHashtags: e.target.value })}
                  className="w-full rounded-xl border px-3 py-2 font-semibold text-[#0284C7]"
                />
                <div className="flex flex-wrap gap-1">
                  {VIRAL_REEL_HASHTAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (!reelForm.fbInstaHashtags.includes(tag)) {
                          setReelForm({ ...reelForm, fbInstaHashtags: `${reelForm.fbInstaHashtags} ${tag}`.trim() });
                        }
                      }}
                      className="rounded-full bg-[#EFF7F3] px-2.5 py-0.5 text-[10px] font-bold text-[#0D5C46] hover:bg-[#D1FAE5]"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Shoppable Product Linked to Reel (optional)"
                  value={reelForm.linkedProductTitle}
                  onChange={(e) => setReelForm({ ...reelForm, linkedProductTitle: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="number"
                  placeholder="Price ₹ (optional)"
                  value={reelForm.linkedPrice}
                  onChange={(e) => setReelForm({ ...reelForm, linkedPrice: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#0284C7]/40 bg-[#FAFDFB] px-3 py-2.5 font-semibold text-[#0284C7]">
                <ImagePlus className="h-4 w-4" />
                <span>{reelForm.posterImage ? 'Reel background photo attached ✓' : 'Optional: Upload tank snapshot for Reel backdrop'}</span>
                <input type="file" accept="image/*" onChange={pickImage((img) => setReelForm({ ...reelForm, posterImage: img }))} className="hidden" />
              </label>
            </>
          )}

          {mode === 'pin' && (
            <>
              <input
                required
                type="text"
                placeholder="Pin Title (e.g. Basalt Rock Island + Anubias Layout)"
                value={pinForm.title}
                onChange={(e) => setPinForm({ ...pinForm, title: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 font-bold"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={pinForm.board}
                  onChange={(e) => setPinForm({ ...pinForm, board: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-semibold"
                >
                  {PIN_BOARDS.filter((b) => b !== 'All Pins').map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Tank Specs (e.g. 60cm · River Sand)"
                  value={pinForm.specs}
                  onChange={(e) => setPinForm({ ...pinForm, specs: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#0D5C46]/40 bg-[#FAFDFB] px-3 py-2.5 font-semibold text-[#0D5C46]">
                <ImagePlus className="h-4 w-4" />
                <span>{pinForm.image ? 'Pin image attached ✓' : 'Upload aquascape photo for Pinterest board'}</span>
                <input type="file" accept="image/*" onChange={pickImage((img) => setPinForm({ ...pinForm, image: img }))} className="hidden" />
              </label>
            </>
          )}

          {mode === 'market' && (
            <>
              <input
                required
                type="text"
                placeholder="Listing Title (e.g. Cycled 45cm Driftwood Scape or 10 Anubias Cuttings)"
                value={mktForm.title}
                onChange={(e) => setMktForm({ ...mktForm, title: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 font-bold"
              />
              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={mktForm.category}
                  onChange={(e) => setMktForm({ ...mktForm, category: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-semibold"
                >
                  {MARKET_CATEGORIES.filter((c) => c !== 'All Listings').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  placeholder="Price (₹)"
                  value={mktForm.price}
                  onChange={(e) => setMktForm({ ...mktForm, price: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-bold"
                />
                <input
                  type="text"
                  placeholder="City & Shipping"
                  value={mktForm.city}
                  onChange={(e) => setMktForm({ ...mktForm, city: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <input
                type="text"
                placeholder="Personal Investment Value Note (e.g. Self-breeding colony / 30-day care support)"
                value={mktForm.investmentNote}
                onChange={(e) => setMktForm({ ...mktForm, investmentNote: e.target.value })}
                className="w-full rounded-xl border px-3 py-2"
              />
              <textarea
                required
                rows={3}
                placeholder="Describe plants, livestock, or custom build details..."
                value={mktForm.description}
                onChange={(e) => setMktForm({ ...mktForm, description: e.target.value })}
                className="w-full rounded-xl border px-3 py-2"
              />
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#0D5C46]/40 bg-[#FAFDFB] px-3 py-2.5 font-semibold text-[#0D5C46]">
                <ImagePlus className="h-4 w-4" />
                <span>{mktForm.image ? 'Listing photo attached ✓' : 'Attach product / tank photo'}</span>
                <input type="file" accept="image/*" onChange={pickImage((img) => setMktForm({ ...mktForm, image: img }))} className="hidden" />
              </label>
            </>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="neu-btn rounded-xl border px-4 py-2 font-extrabold text-[#355246]">
              Cancel
            </button>
            <button type="submit" className="neu-btn-primary rounded-xl px-5 py-2 font-extrabold text-white">
              Publish Live →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
