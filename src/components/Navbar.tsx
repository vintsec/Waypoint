import React from 'react';
import { Sparkles, Plus, Compass } from 'lucide-react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenScanModal: () => void;
  onOpenLogModal: () => void;
  onOpenAiSettings: () => void;
  bucketCount: number;
  passportCount: number;
  hasApiKey: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenScanModal,
  onOpenLogModal,
  onOpenAiSettings,
  bucketCount,
  passportCount,
  hasApiKey,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#14181C]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* Brand Logo (Letterboxd 3-dot emblem) */}
          <button
            onClick={() => setActiveTab('discover')}
            className="flex items-center gap-2.5 text-left group focus:outline-none shrink-0"
          >
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-[#FF8000] inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-[#00E054] inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-[#40BCF4] inline-block"></span>
            </div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#00E054] transition-colors">
              Waypoint
            </span>
            <span className="hidden xl:inline-block text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-white/5 text-[#9AB] border border-white/10">
              FIELD PASSPORT
            </span>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#1F242B] p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setActiveTab('discover')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'discover'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-[#9AB] hover:text-white'
              }`}
            >
              Discover
            </button>
            <button
              onClick={() => setActiveTab('passport')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === 'passport'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-[#9AB] hover:text-white'
              }`}
            >
              <span>My Passport</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#00E054]/20 text-[#00E054] font-mono">
                {passportCount}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('bucket')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === 'bucket'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-[#9AB] hover:text-white'
              }`}
            >
              <span>Want to Go</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#FF8000]/20 text-[#FF8000] font-mono">
                {bucketCount}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('itineraries')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === 'itineraries'
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-[#9AB] hover:text-white'
              }`}
            >
              Itineraries
            </button>
          </nav>

          {/* Primary Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAiSettings}
              title={hasApiKey ? 'Gemini AI Connected (Server-Side)' : 'Configure Gemini API Key'}
              className={`hidden sm:flex items-center gap-1 bg-[#1F242B] hover:bg-[#28303A] border text-xs px-3 py-2 rounded-xl transition-all ${
                hasApiKey ? 'text-[#00E054] border-[#00E054]/40' : 'text-[#9AB] border-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00E054]" />
              <span>{hasApiKey ? 'AI Ready' : 'AI Key'}</span>
            </button>

            <button
              onClick={onOpenScanModal}
              className="flex items-center gap-1.5 bg-[#1F242B] hover:bg-[#28303A] text-[#40BCF4] border border-[#40BCF4]/40 font-semibold text-xs px-3 py-2 rounded-xl transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Photo-Roll Scan</span>
              <span className="sm:hidden">Auto-Log</span>
            </button>

            <button
              onClick={onOpenLogModal}
              className="flex items-center gap-1.5 bg-[#00E054] hover:bg-[#00c74b] text-[#14181C] font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg shadow-[#00E054]/20 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[2.75]" />
              <span>Log Visit</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Sub-Nav */}
        <nav className="flex lg:hidden items-center justify-between gap-1 pb-2.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('discover')}
            className={`flex-1 text-center py-1.5 px-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${
              activeTab === 'discover' ? 'bg-white/10 text-white' : 'text-[#9AB]'
            }`}
          >
            Discover
          </button>
          <button
            onClick={() => setActiveTab('passport')}
            className={`flex-1 text-center py-1.5 px-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${
              activeTab === 'passport' ? 'bg-white/10 text-white' : 'text-[#9AB]'
            }`}
          >
            Passport ({passportCount})
          </button>
          <button
            onClick={() => setActiveTab('bucket')}
            className={`flex-1 text-center py-1.5 px-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${
              activeTab === 'bucket' ? 'bg-white/10 text-white' : 'text-[#9AB]'
            }`}
          >
            Want to Go ({bucketCount})
          </button>
          <button
            onClick={() => setActiveTab('itineraries')}
            className={`flex-1 text-center py-1.5 px-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap ${
              activeTab === 'itineraries' ? 'bg-white/10 text-white' : 'text-[#9AB]'
            }`}
          >
            Itineraries
          </button>
        </nav>
      </div>
    </header>
  );
};
