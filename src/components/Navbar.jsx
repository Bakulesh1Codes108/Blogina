import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, PenSquare, Store, MessageCircle, Bookmark } from 'lucide-react';
import MoonstarLogo from './MoonstarLogo';
import { useBlog } from '../context/BlogContext';
import { WHATSAPP_COMMUNITY_URL } from '../utils/storeBridge';

export default function Navbar({ onOpenCompose, savedOnly, setSavedOnly, savedCount }) {
  const { storeUrl, theme, toggleTheme } = useBlog();

  return (
    <header className="sticky top-0 z-40 glass-header shadow-xs">
      <div className="bg-[#0B3B2E] px-3 py-1.5 text-center text-[11px] font-bold text-[#ECFDF5]">
        <span>🌿 Blogina — MoonStar Aquascaping Community &amp; Planted Tank Journals • </span>
        <a
          href={WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noreferrer"
          className="ml-1 inline-flex items-center rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[10px] font-extrabold text-white hover:bg-[#15803D]"
        >
          Join WhatsApp Community →
        </a>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        <Link
          to="/"
          onClick={() => setSavedOnly && setSavedOnly(false)}
          className="flex items-center gap-2.5 min-w-0"
        >
          <MoonstarLogo size={38} className="shrink-0 rounded-xl shadow-sm ring-1 ring-white/50" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-display text-sm font-bold leading-tight text-[#0B3B2E] sm:text-lg">
                Blogina
              </p>
              <span className="rounded-full bg-[#E6F2EC] px-2 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                Community
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-[#4F6B5E] sm:block">
              MoonStar Cart Aqua · Aquascaping Blog &amp; Tank Journals
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Black Dark Theme'}
            className="neu-btn flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#DDE7E1] text-[#0B3B2E]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-[#FBBF24]" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[#0D5C46]" />
            )}
          </button>

          {setSavedOnly && (
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`neu-btn flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold ${
                savedOnly ? 'ring-2 ring-[#0D5C46] text-[#0D5C46]' : 'text-[#0B3B2E]'
              }`}
              title="Saved reading list"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Saved</span>
              {savedCount > 0 && (
                <span className="rounded-full bg-[#0D5C46] px-1.5 py-0.5 text-[10px] text-white">
                  {savedCount}
                </span>
              )}
            </button>
          )}

          {storeUrl ? (
            <a
              href={storeUrl}
              className="neu-btn inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold text-[#0B3B2E]"
            >
              <Store className="h-3.5 w-3.5 text-[#0D5C46]" />
              <span className="hidden md:inline">Back to Store</span>
              <span className="md:hidden">Store</span>
            </a>
          ) : (
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noreferrer"
              className="neu-btn hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold text-[#15803D]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
              WhatsApp Group
            </a>
          )}

          <button
            type="button"
            onClick={onOpenCompose}
            className="neu-btn-primary inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white"
          >
            <PenSquare className="h-3.5 w-3.5" />
            <span>Write / Share Tank</span>
          </button>
        </div>
      </div>
    </header>
  );
}
