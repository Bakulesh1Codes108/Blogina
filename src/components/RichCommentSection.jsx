import React, { useState } from 'react';
import { Smile, ImagePlus, Send, Heart, X, Sparkles } from 'lucide-react';
import { AQUA_GIFS, COMMENT_EMOJIS } from '../data/communityData';
import { useBlog } from '../context/BlogContext';

export default function RichCommentSection({ itemId, comments = [], compact = false }) {
  const { myPersona, addComment, toggleCommentLike, showToast } = useBlog();
  const [text, setText] = useState('');
  const [selectedGifId, setSelectedGifId] = useState('');
  const [customGifUrl, setCustomGifUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [pickerTab, setPickerTab] = useState(''); // '' | 'emoji' | 'gif'

  const activeGif = AQUA_GIFS.find((g) => g.id === selectedGifId);

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      showToast('Please pick a photo smaller than 1.8 MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() && !selectedGifId && !customGifUrl.trim() && !imageUrl) return;
    addComment(itemId, {
      author: myPersona.name,
      city: myPersona.city,
      text,
      gifId: selectedGifId,
      gifUrl: customGifUrl,
      imageUrl,
    });
    setText('');
    setSelectedGifId('');
    setCustomGifUrl('');
    setImageUrl('');
    setPickerTab('');
  };

  const visibleComments = compact ? comments.slice(-3) : comments;

  return (
    <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
      {/* Existing Comments Thread */}
      {visibleComments.length > 0 && (
        <div className="space-y-2">
          {compact && comments.length > 3 && (
            <p className="text-[10px] font-bold text-[#587266]">
              Showing latest 3 of {comments.length} replies
            </p>
          )}
          {visibleComments.map((c) => {
            const cGif = AQUA_GIFS.find((g) => g.id === c.gifId);
            return (
              <div key={c.id} className="rounded-2xl bg-white/85 p-3 text-xs space-y-1.5 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0B3B2E]">
                    <span>{c.authorEmoji || '💬'}</span>
                    <span>{c.author}</span>
                    {c.city ? <span className="font-semibold text-[#587266]">· {c.city}</span> : null}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCommentLike(c.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold transition ${
                      c.isLiked ? 'bg-rose-50 text-rose-600' : 'text-[#587266] hover:bg-[#F4FAF7]'
                    }`}
                  >
                    <Heart className={`h-3 w-3 ${c.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    {c.likeCount > 0 ? c.likeCount : ''}
                  </button>
                </div>

                {c.text && <p className="leading-relaxed text-[#2E4A3E]">{c.text}</p>}

                {cGif && (
                  <div
                    className={`inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r ${cGif.gradient} px-3.5 py-2 text-white shadow-sm`}
                  >
                    <span className={`text-2xl ${cGif.anim}`}>{cGif.emoji}</span>
                    <div>
                      <p className="text-[11px] font-extrabold leading-tight">{cGif.label}</p>
                      <p className="text-[9px] text-white/85">{cGif.sub} · GIF</p>
                    </div>
                  </div>
                )}

                {c.gifUrl && (
                  <img
                    src={c.gifUrl}
                    alt="Comment GIF"
                    className="max-h-40 rounded-xl object-cover shadow-xs"
                  />
                )}

                {c.imageUrl && (
                  <img
                    src={c.imageUrl}
                    alt="Comment tank photo"
                    className="max-h-52 rounded-xl object-cover shadow-xs"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* FB + Twitter Rich Reply Composer */}
      <form onSubmit={handleSubmit} className="rounded-2xl neu-inset p-2.5 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm shadow-xs">
            {myPersona.avatarEmoji}
          </span>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a reply with emojis, GIF, or tank photo..."
            className="flex-1 rounded-xl border px-3 py-1.5 text-xs font-medium"
          />
          <button
            type="submit"
            aria-label="Send reply"
            className="neu-btn-primary inline-flex h-8 items-center gap-1 rounded-xl px-3 text-[11px] font-extrabold text-white"
          >
            <Send className="h-3 w-3" />
            <span className="hidden sm:inline">Reply</span>
          </button>
        </div>

        {/* Media Preview Before Posting */}
        {(activeGif || customGifUrl || imageUrl) && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {activeGif && (
              <div
                className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${activeGif.gradient} px-3 py-1.5 text-white text-[11px] font-bold`}
              >
                <span className={activeGif.anim}>{activeGif.emoji}</span>
                <span>{activeGif.label}</span>
                <button type="button" onClick={() => setSelectedGifId('')} aria-label="Remove GIF">
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            {customGifUrl && (
              <div className="relative inline-block">
                <img src={customGifUrl} alt="Preview GIF" className="h-14 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => setCustomGifUrl('')}
                  className="absolute -right-1.5 -top-1.5 rounded-full bg-black/75 p-0.5 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            {imageUrl && (
              <div className="relative inline-block">
                <img src={imageUrl} alt="Upload preview" className="h-14 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute -right-1.5 -top-1.5 rounded-full bg-black/75 p-0.5 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Emoji / GIF / Photo Action Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 pl-9">
          <button
            type="button"
            onClick={() => setPickerTab((t) => (t === 'emoji' ? '' : 'emoji'))}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              pickerTab === 'emoji' ? 'bg-[#0D5C46] text-white' : 'bg-white/80 text-[#355246] hover:bg-white'
            }`}
          >
            <Smile className="h-3.5 w-3.5" /> Emoji
          </button>

          <button
            type="button"
            onClick={() => setPickerTab((t) => (t === 'gif' ? '' : 'gif'))}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold transition ${
              pickerTab === 'gif' ? 'bg-[#0284C7] text-white' : 'bg-white/80 text-[#0284C7] hover:bg-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" /> GIF
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/80 px-2 py-1 text-[11px] font-bold text-[#0D5C46] hover:bg-white">
            <ImagePlus className="h-3.5 w-3.5" /> Photo
            <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
          </label>
        </div>

        {/* Emoji Drawer */}
        {pickerTab === 'emoji' && (
          <div className="flex flex-wrap gap-1 rounded-xl bg-white p-2 shadow-xs">
            {COMMENT_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setText((prev) => `${prev}${em}`)}
                className="rounded-lg p-1 text-base hover:bg-[#EFF7F3]"
              >
                {em}
              </button>
            ))}
          </div>
        )}

        {/* Animated Aqua GIFs + Custom GIF URL Drawer */}
        {pickerTab === 'gif' && (
          <div className="space-y-2 rounded-xl bg-white p-2.5 shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {AQUA_GIFS.map((gif) => (
                <button
                  key={gif.id}
                  type="button"
                  onClick={() => {
                    setSelectedGifId(gif.id);
                    setPickerTab('');
                  }}
                  className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${gif.gradient} p-2 text-left text-white transition hover:scale-[1.02]`}
                >
                  <span className={`text-xl ${gif.anim}`}>{gif.emoji}</span>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-extrabold">{gif.label}</p>
                    <p className="truncate text-[9px] text-white/80">GIF</p>
                  </div>
                </button>
              ))}
            </div>
            <input
              type="url"
              value={customGifUrl}
              onChange={(e) => setCustomGifUrl(e.target.value)}
              placeholder="Or paste any external .gif URL..."
              className="w-full rounded-lg border px-2.5 py-1 text-[11px]"
            />
          </div>
        )}
      </form>
    </div>
  );
}
