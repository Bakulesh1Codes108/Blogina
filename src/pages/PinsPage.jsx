import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Plus, Sparkles } from 'lucide-react';
import { PIN_BOARDS } from '../data/communityData';
import { useBlog } from '../context/BlogContext';

export default function PinsPage({ onOpenCompose }) {
  const { pins, toggleSavePin } = useBlog();
  const [board, setBoard] = useState('All Pins');
  const [savedOnly, setSavedOnly] = useState(false);

  const visiblePins = useMemo(() => {
    return pins.filter((pin) => {
      if (savedOnly && !pin.isSaved) return false;
      if (board !== 'All Pins' && pin.board !== board) return false;
      return true;
    });
  }, [pins, board, savedOnly]);

  const savedCount = pins.filter((p) => p.isSaved).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      <div className="rounded-3xl neu-surface p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold text-[#0D5C46]">
            <Sparkles className="h-3.5 w-3.5" /> Pinterest-Style Visual Inspiration Board
          </span>
          <h1 className="font-display text-2xl font-bold text-[#0B3B2E] sm:text-3xl">
            Aquascape Moodboards &amp; Layout Pins
          </h1>
          <p className="text-xs text-[#587266]">
            Save layout inspiration, Iwagumi rock ratios, bowl lotus combos, and shrimp cubes into your personal pinboard.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold ${
              savedOnly ? 'neu-btn-emerald text-white' : 'neu-btn border text-[#0B3B2E]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> My Saved Board ({savedCount})
          </button>
          <button
            type="button"
            onClick={() => onOpenCompose('pin')}
            className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
          >
            <Plus className="h-4 w-4" /> Pin New Scape
          </button>
        </div>
      </div>

      {/* Board Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {PIN_BOARDS.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBoard(b)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              board === b ? 'neu-btn-primary text-white' : 'neu-btn border text-[#2E4A3E]'
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* True Masonry Grid */}
      {visiblePins.length === 0 ? (
        <div className="rounded-3xl neu-surface p-10 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#0B3B2E]">No pins saved in this view yet</p>
          <p className="text-xs text-[#587266]">Tap "Save Pin" on any aquascape layout or add your own photo!</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visiblePins.map((pin) => {
            const heightCls =
              pin.aspect === 'tall' ? 'h-72' : pin.aspect === 'medium' ? 'h-56' : 'h-48';
            return (
              <div
                key={pin.id}
                className="break-inside-avoid overflow-hidden rounded-3xl neu-surface transition hover:-translate-y-1"
              >
                <div
                  className={`relative ${heightCls} w-full bg-gradient-to-br ${
                    pin.gradient || 'from-[#064E3B] to-[#0284C7]'
                  } flex items-center justify-center overflow-hidden`}
                >
                  {pin.image ? (
                    <img src={pin.image} alt={pin.title} className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-7xl drop-shadow-xl" aria-hidden="true">
                      {pin.emoji}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-md">
                    {pin.board}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSavePin(pin.id)}
                    className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold shadow-md transition ${
                      pin.isSaved
                        ? 'bg-[#0D5C46] text-white'
                        : 'bg-white/95 text-[#0B3B2E] hover:bg-white'
                    }`}
                  >
                    <Bookmark className={`h-3 w-3 ${pin.isSaved ? 'fill-white' : ''}`} />
                    {pin.isSaved ? 'Pinned' : 'Pin'} ({pin.saveCount})
                  </button>
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white/95 drop-shadow">
                    {pin.specs}
                  </p>
                </div>

                <div className="p-4 space-y-2">
                  <h2 className="font-display text-base font-bold text-[#0B3B2E]">{pin.title}</h2>
                  <div className="flex items-center justify-between text-[11px] text-[#587266]">
                    <Link to={`/creator/${pin.authorHandle}`} className="font-bold text-[#0D5C46] hover:underline">
                      By {pin.author}
                    </Link>
                    <span>{pin.saveCount} saves</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
