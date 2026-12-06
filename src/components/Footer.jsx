import React from 'react';
import { Link } from 'react-router-dom';
import { Store, MessageCircle, Leaf, GitBranch, BarChart3 } from 'lucide-react';
import MoonstarLogo from './MoonstarLogo';
import { useBlog } from '../context/BlogContext';
import { WHATSAPP_COMMUNITY_URL, buildWhatsAppLink } from '../utils/storeBridge';
import { REPO_URL } from '../data/communityData';

export default function Footer({ onOpenSuggestions }) {
  const { storeUrl } = useBlog();
  const waDesk = buildWhatsAppLink('Hi MoonStar Cart Aqua, I came from the Blogina Aquascaping Community!');

  return (
    <footer className="mt-16 border-t border-[#D8E5DE] bg-[#0B2B22] text-[#E6F2EC]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <MoonstarLogo size={36} className="shrink-0 rounded-xl shadow-md ring-1 ring-white/15" />
            <div>
              <h3 className="font-display text-base font-bold text-white">Blogina Community</h3>
              <p className="text-[11px] text-[#A7F3D0]">MoonStar Cart Aqua Knowledge Hub</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#B2CEC0]">
            Independent aquascaping blog &amp; hobbyist tank journal hub—connected with MoonStar Cart Aqua
            (Dahisar East, Mumbai) for live aquatic plants, bowl lotus, and shrimp habitats.
          </p>
        </div>

        <div className="space-y-2.5 text-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7EE2B8]">Community &amp; Store</h4>
          <ul className="space-y-2 text-[#D0E4DA]">
            {storeUrl && (
              <li>
                <a href={storeUrl} className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A] hover:text-white">
                  <Store className="h-3.5 w-3.5" /> Return to MoonStar Cart Aqua Store →
                </a>
              </li>
            )}
            <li>
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-[#4ADE80] hover:text-white">
                <MessageCircle className="h-3.5 w-3.5" /> Join WhatsApp Stock Alerts &amp; Drops
              </a>
            </li>
            <li>
              <a href={waDesk} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                <Leaf className="h-3.5 w-3.5 text-[#7EE2B8]" /> Ask Plant Care Desk (+91 9619001470)
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenSuggestions}
                className="inline-flex items-center gap-1.5 font-semibold text-[#7DD3FC] hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5" /> Repo &amp; Submit Suggestions
              </button>
            </li>
            <li>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                <GitBranch className="h-3.5 w-3.5 text-[#7EE2B8]" /> GitHub Source (Blogina)
              </a>
            </li>
            <li>
              <Link to="/admin" className="inline-flex items-center gap-1.5 font-semibold text-[#7EE2B8] hover:text-white">
                <BarChart3 className="h-3.5 w-3.5" /> Admin Metrics &amp; Behavior Logs
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7EE2B8]">Community Guidelines</h4>
          <p className="leading-relaxed text-[#B2CEC0]">
            Share real tank parameters, lighting hours, and honest algae wins. Keep feedback welcoming for first-time
            Indian &amp; NRI aquascapers!
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#071F18] px-4 py-4 text-center text-[11px] text-[#9BBBAE]">
        © {new Date().getFullYear()} Blogina · MoonStar Cart Aqua Aquascaping Community
      </div>
    </footer>
  );
}
