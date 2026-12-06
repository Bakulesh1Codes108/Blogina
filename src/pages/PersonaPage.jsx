import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BellRing,
  Check,
  MapPin,
  Star,
  ShoppingBag,
  Newspaper,
  Film,
  LayoutGrid,
  Pencil,
  Save,
  MessageCircle,
  Trophy,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import PostCard from '../components/PostCard';
import { buildWhatsAppLink } from '../utils/storeBridge';

const AVATAR_CHOICES = ['🐠', '🪷', '🌿', '🦐', '🪵', '💎', '🧪', '🌊'];

export default function PersonaPage({ onOpenCompose }) {
  const { handle } = useParams();
  const {
    personas,
    myPersona,
    updateMyPersona,
    posts,
    reels,
    pins,
    listings,
    toggleSubscribe,
  } = useBlog();

  const targetHandle = handle || myPersona.handle;
  const persona = personas.find((p) => p.handle === targetHandle) || personas[0];
  const isOwnAccount = persona.handle === myPersona.handle;

  const [tab, setTab] = useState('posts');
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(myPersona);

  const creatorPosts = posts.filter((p) => p.authorHandle === persona.handle);
  const creatorReels = reels.filter((r) => r.authorHandle === persona.handle);
  const creatorPins = pins.filter((pin) => pin.authorHandle === persona.handle);
  const creatorListings = listings.filter((l) => l.sellerHandle === persona.handle);

  const handleSavePersona = (e) => {
    e.preventDefault();
    updateMyPersona(editForm);
    setEditing(false);
  };

  const waHref = buildWhatsAppLink(`Hi ${persona.name}, I found your aquascaping persona on Blogina!`);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Creator Switcher Strip (Explore Personas) */}
      <div className="flex flex-wrap items-center gap-2 pb-1">
        <span className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-[#587266]">
          Switch Persona:
        </span>
        {personas.map((per) => (
          <Link
            key={per.handle}
            to={per.isCurrentUser ? '/account' : `/creator/${per.handle}`}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
              per.handle === persona.handle
                ? 'neu-btn-primary text-white'
                : 'neu-btn border text-[#0B3B2E]'
            }`}
          >
            <span>{per.avatarEmoji}</span>
            <span>{per.isCurrentUser ? `${per.name} (You)` : per.name}</span>
          </Link>
        ))}
      </div>

      {/* Facebook-style Cover + Persona Card */}
      <section className="overflow-hidden rounded-3xl neu-surface">
        <div className="relative z-0 h-28 sm:h-40 bg-gradient-to-r from-[#0B3B2E] via-[#0D9488] to-[#0284C7] p-4 sm:p-5 flex items-start justify-between gap-2 text-white">
          <span className="rounded-full bg-black/35 px-3 py-1 text-[11px] font-extrabold backdrop-blur-md">
            @{persona.handle} · {persona.badge}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold backdrop-blur-md">
            <Trophy className="h-3.5 w-3.5 text-[#FDE047]" /> Attention Score: {persona.attentionScore}
          </span>
        </div>

        <div className="relative z-10 px-5 pb-6 sm:px-8 space-y-4">
          <div className="-mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white text-4xl shadow-lg ring-4 ring-white">
                {persona.avatarEmoji}
              </div>
              <div className="pt-12 sm:pt-11">
                <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">{persona.name}</h1>
                <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#587266]">
                  <MapPin className="h-3.5 w-3.5 text-[#0D5C46]" /> {persona.city} · {persona.specialty}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {isOwnAccount ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditForm(myPersona);
                    setEditing((v) => !v);
                  }}
                  className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold text-[#0B3B2E]"
                >
                  <Pencil className="h-3.5 w-3.5" /> {editing ? 'Close Editor' : 'Edit My Persona'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSubscribe(persona.handle)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${
                    persona.isSubscribed ? 'bg-[#E6F2EC] text-[#0D5C46]' : 'neu-btn-primary text-white'
                  }`}
                >
                  {persona.isSubscribed ? <Check className="h-3.5 w-3.5" /> : <BellRing className="h-3.5 w-3.5" />}
                  {persona.isSubscribed ? 'Subscribed' : 'Subscribe to Feed & Newsletter'}
                </button>
              )}

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Direct WhatsApp
              </a>
            </div>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-[#355246]">{persona.bio}</p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl neu-inset p-3 text-center">
              <p className="text-lg font-extrabold text-[#0B3B2E]">{persona.followerCount}</p>
              <p className="text-[11px] font-bold text-[#587266]">Subscribers / Followers</p>
            </div>
            <div className="rounded-2xl neu-inset p-3 text-center">
              <p className="text-lg font-extrabold text-amber-600 inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" /> {persona.rating}
              </p>
              <p className="text-[11px] font-bold text-[#587266]">Verified Seller Rating</p>
            </div>
            <div className="rounded-2xl neu-inset p-3 text-center">
              <p className="text-lg font-extrabold text-[#0D5C46]">{persona.salesCount}</p>
              <p className="text-[11px] font-bold text-[#587266]">Sold Products &amp; Scapes</p>
            </div>
            <div className="rounded-2xl neu-inset p-3 text-center">
              <p className="text-lg font-extrabold text-[#0284C7]">
                {creatorPosts.length + creatorReels.length + creatorPins.length}
              </p>
              <p className="text-[11px] font-bold text-[#587266]">Published Works</p>
            </div>
          </div>

          {/* Edit Own Persona Form */}
          {isOwnAccount && editing && (
            <form onSubmit={handleSavePersona} className="rounded-2xl neu-inset p-4 space-y-3 text-xs">
              <p className="font-extrabold text-[#0B3B2E]">Customize Your Creator &amp; Seller Persona</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  required
                  type="text"
                  placeholder="Display Name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="rounded-xl border px-3 py-2 font-bold"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Specialty (e.g. Low-Tech Plants)"
                  value={editForm.specialty}
                  onChange={(e) => setEditForm({ ...editForm, specialty: e.target.value })}
                  className="rounded-xl border px-3 py-2"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[#355246]">Avatar:</span>
                {AVATAR_CHOICES.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setEditForm({ ...editForm, avatarEmoji: av })}
                    className={`rounded-lg border px-2.5 py-1 text-base ${
                      editForm.avatarEmoji === av ? 'border-[#0284C7] bg-sky-50' : 'bg-white'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <textarea
                rows={2}
                placeholder="Your aquascaping bio..."
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                className="w-full rounded-xl border px-3 py-2"
              />
              <button type="submit" className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-extrabold text-white">
                <Save className="h-3.5 w-3.5" /> Save Persona
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Tabs: Blogs | Reels | Pins | Marketplace & Ratings */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 rounded-2xl neu-inset p-1.5">
          {[
            { id: 'posts', label: `Blogs (${creatorPosts.length})`, icon: Newspaper },
            { id: 'reels', label: `Reels (${creatorReels.length})`, icon: Film },
            { id: 'pins', label: `Pins (${creatorPins.length})`, icon: LayoutGrid },
            { id: 'market', label: `Marketplace & Ratings (${creatorListings.length})`, icon: ShoppingBag },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  tab === t.id ? 'neu-btn-primary text-white' : 'text-[#355246] hover:bg-white/60'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {isOwnAccount && (
          <button
            type="button"
            onClick={() => onOpenCompose('post')}
            className="neu-btn-emerald rounded-xl px-4 py-2 text-xs font-extrabold text-white"
          >
            + Publish New Work
          </button>
        )}
      </div>

      {tab === 'posts' && (
        <div className="grid gap-5 sm:grid-cols-2">
          {creatorPosts.length === 0 ? (
            <p className="text-xs text-[#587266]">No articles published yet.</p>
          ) : (
            creatorPosts.map((p) => <PostCard key={p.id} post={p} />)
          )}
        </div>
      )}

      {tab === 'reels' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {creatorReels.length === 0 ? (
            <p className="text-xs text-[#587266]">No single aquarium reels posted yet.</p>
          ) : (
            creatorReels.map((r) => (
              <Link key={r.id} to="/reels" className="rounded-3xl neu-surface p-4 space-y-2 hover:-translate-y-0.5 transition">
                <p className="text-[11px] font-bold text-[#0284C7]">{r.duration} · {r.views} views</p>
                <h3 className="font-display text-base font-bold text-[#0B3B2E]">{r.title}</h3>
                <p className="text-xs text-[#436053] line-clamp-2">{r.caption}</p>
              </Link>
            ))
          )}
        </div>
      )}

      {tab === 'pins' && (
        <div className="grid gap-4 sm:grid-cols-3">
          {creatorPins.length === 0 ? (
            <p className="text-xs text-[#587266]">No pins shared yet.</p>
          ) : (
            creatorPins.map((pin) => (
              <Link key={pin.id} to="/pins" className="rounded-3xl neu-surface p-4 space-y-2 hover:-translate-y-0.5 transition">
                <span className="text-3xl">{pin.emoji}</span>
                <h3 className="font-display text-base font-bold text-[#0B3B2E]">{pin.title}</h3>
                <p className="text-xs text-[#587266]">{pin.board} · {pin.saveCount} saves</p>
              </Link>
            ))
          )}
        </div>
      )}

      {tab === 'market' && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {creatorListings.map((item) => (
              <Link key={item.id} to="/marketplace" className="rounded-3xl neu-surface p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-base font-extrabold text-[#0D5C46]">₹{item.price}</span>
                </div>
                <h3 className="font-display text-base font-bold text-[#0B3B2E]">{item.title}</h3>
                <p className="text-xs text-[#587266]">
                  ★ {item.liveRating} · {item.liveSales} sold
                </p>
              </Link>
            ))}
          </div>

          {persona.reviews?.length > 0 && (
            <div className="rounded-3xl neu-surface p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0B3B2E]">Verified Buyer Reviews</h3>
              {persona.reviews.map((rev) => (
                <div key={rev.id} className="rounded-2xl bg-white/85 p-3.5 text-xs space-y-1">
                  <div className="flex items-center justify-between font-extrabold text-[#0B3B2E]">
                    <span>{rev.buyer} · {rev.city}</span>
                    <span className="text-amber-600">{'★'.repeat(rev.rating)}</span>
                  </div>
                  <p className="text-[11px] font-bold text-[#0D5C46]">{rev.item}</p>
                  <p className="text-[#436053]">"{rev.text}"</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
