import React, { useState, useMemo } from 'react';
import { Search, MapPin, Star, Bookmark, BookmarkCheck, Sparkles, Camera, Route, Clock, CheckCircle2, Heart, Stamp, X, BellRing, Share2 } from 'lucide-react';
import { Place, CategoryType } from '../types';
import { generatePosterSVG } from '../utils/posterGenerator';

interface DiscoverViewProps {
  places: Place[];
  bucketList: string[];
  favorites: string[];
  visitLogs: { destinationId?: string; placeId?: string }[];
  onToggleBucket: (placeId: string) => void;
  onToggleFavorite: (placeId: string) => void;
  onSelectPlace: (place: Place) => void;
  onOpenScanModal: () => void;
  onOpenLogModalForPlace: (place: Place) => void;
  onOpenShareModal: () => void;
  onSwitchTab: (tab: any) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  places,
  bucketList,
  favorites,
  visitLogs,
  onToggleBucket,
  onToggleFavorite,
  onSelectPlace,
  onOpenScanModal,
  onOpenLogModalForPlace,
  onOpenShareModal,
  onSwitchTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSeason, setSelectedSeason] = useState<string>('All');
  const [microOnly, setMicroOnly] = useState(false);
  const [showAlertBanner, setShowAlertBanner] = useState(true);

  const visitedIds = useMemo(() => new Set(visitLogs.map(l => l.placeId || l.destinationId)), [visitLogs]);

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const matchRegion = selectedRegion === 'All' || place.region === selectedRegion;
      const matchCat = selectedCategory === 'All' || place.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchSeason = selectedSeason === 'All' || place.seasonLabel.toLowerCase().includes(selectedSeason.toLowerCase());
      const matchMicro = !microOnly || place.microExploration;

      const q = searchQuery.toLowerCase();
      const matchQuery =
        !q ||
        place.name.toLowerCase().includes(q) ||
        place.region.toLowerCase().includes(q) ||
        place.tagline.toLowerCase().includes(q);

      return matchRegion && matchCat && matchSeason && matchMicro && matchQuery;
    });
  }, [places, selectedRegion, selectedCategory, selectedSeason, microOnly, searchQuery]);

  const applyPeakSeasonQuickFilter = () => {
    setSelectedSeason('Winter');
  };

  const regions = ['All', 'Sahyadri & Mumbai', 'Deccan & West', 'Himalayas & North'];
  const categories = [
    { label: 'All Types', value: 'All' },
    { label: '🥾 Treks & Forts', value: 'trek' },
    { label: '🏛️ Museums', value: 'museum' },
    { label: '🕌 Cultural Landmarks', value: 'landmark' },
    { label: '🌲 National Parks', value: 'park' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Retention Hook: Seasonal Peak Alert Banner */}
      {showAlertBanner && (
        <div className="bg-gradient-to-r from-[#1F242B] via-[#232b34] to-[#1F242B] border border-[#FF8000]/30 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#FF8000]/15 border border-[#FF8000]/30 flex items-center justify-center text-[#FF8000] shrink-0">
              <BellRing className="w-4 h-4" />
            </span>
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-white">Peak Season Alert:</span>
              <span className="text-[#9AB]"> Winter & Dry Heritage window (Oct–Mar) is active—<strong className="text-[#FF8000]">4 places</strong> on your Want-to-Go & regional catalog are at peak rating right now.</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <button
              onClick={applyPeakSeasonQuickFilter}
              className="px-3 py-1.5 rounded-lg bg-[#FF8000]/15 hover:bg-[#FF8000]/25 text-[#FF8000] border border-[#FF8000]/30 text-xs font-semibold transition-colors"
            >
              View Peak Places
            </button>
            <button
              onClick={() => setShowAlertBanner(false)}
              className="p-1 text-[#9AB] hover:text-white"
              title="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Cold-Start Hero Banner with Magic Photo-Roll CTA */}
      <div className="relative overflow-hidden rounded-2xl bg-[#1F242B] border border-white/10 p-6 sm:p-8 topo-bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#40BCF4]/15 border border-[#40BCF4]/30 text-[#40BCF4] text-xs font-mono uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>Zero-Homework Travel Logging</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
              Turn your camera roll into an inked visual passport in seconds.
            </h1>
            <p className="text-[#9AB] text-sm sm:text-base mt-2.5 leading-relaxed max-w-2xl">
              Auto-detect Sahyadri monsoon forts, city museums, and UNESCO heritage landmarks from photo GPS metadata—or browse regional weekend getaways & half-day micro-explorations.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button
                onClick={onOpenScanModal}
                className="flex items-center gap-2 bg-[#40BCF4] hover:bg-[#32aee6] text-[#14181C] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg shadow-[#40BCF4]/20 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Magic Photo-Roll Auto-Log</span>
              </button>
              <button
                onClick={() => onSwitchTab('itineraries')}
                className="flex items-center gap-2 bg-[#14181C]/80 hover:bg-[#14181C] text-white border border-white/15 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
              >
                <Route className="w-4 h-4 text-[#FF8000]" />
                <span>AI Itinerary Builder</span>
              </button>
            </div>
          </div>

          {/* Interactive Mini Passport Preview Card */}
          <div className="lg:col-span-4 bg-[#14181C]/90 border border-white/10 rounded-2xl p-4 shadow-xl">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#9AB] uppercase tracking-wider pb-2 border-b border-white/10">
              <span>LIVE PASSPORT SNAPSHOT</span>
              <span className="text-[#00E054]">● ACTIVE</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-3">
              <div className="passport-stamp rounded-xl p-2.5 text-[#00E054] rotate-[-1deg]">
                <div className="text-[9px] font-mono">SAHYADRI • IND</div>
                <div className="font-serif text-xs font-bold text-white truncate mt-0.5">Rajmachi Fort</div>
                <div className="text-[9px] font-mono mt-1">★★★★★ 4.9</div>
              </div>
              <div className="passport-stamp rounded-xl p-2.5 text-[#FF8000] rotate-[1.5deg]">
                <div className="text-[9px] font-mono">MUMBAI • IND</div>
                <div className="font-serif text-xs font-bold text-white truncate mt-0.5">CSMVS Museum</div>
                <div className="text-[9px] font-mono mt-1">★★★★½ 4.8</div>
              </div>
            </div>
            <button
              onClick={onOpenShareModal}
              className="w-full mt-3 py-2 rounded-xl bg-[#1F242B] hover:bg-[#28303A] border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#00E054]" />
              <span>Generate Story Passport Card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Regional Anchor & Micro-Exploration Filter Strip */}
      <div className="bg-[#1F242B]/70 p-4 rounded-2xl border border-white/10 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-mono uppercase text-[#9AB] mr-1 hidden sm:inline">Region:</span>
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedRegion === reg
                    ? 'bg-[#00E054] text-[#14181C]'
                    : 'bg-[#14181C] text-[#9AB] hover:text-white'
                }`}
              >
                {reg === 'All' ? 'All Regions' : reg}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none bg-[#14181C] px-3 py-1.5 rounded-xl border border-white/10 hover:border-[#40BCF4]/50">
            <input
              type="checkbox"
              checked={microOnly}
              onChange={(e) => setMicroOnly(e.target.checked)}
              className="accent-[#40BCF4] w-3.5 h-3.5 rounded"
            />
            <span className="text-xs font-semibold text-[#40BCF4] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Half-Day Micro-Exploration Only
            </span>
          </label>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat.value
                    ? 'bg-white text-[#14181C]'
                    : 'bg-[#14181C]/70 text-[#9AB] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#9AB] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fort, museum, city..."
                className="w-full bg-[#14181C] border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-sm text-white placeholder-[#9AB]/60 focus:outline-none focus:border-[#00E054]"
              />
            </div>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="bg-[#14181C] border border-white/10 rounded-xl px-3 py-1.5 text-xs font-medium text-[#9AB] focus:outline-none focus:border-[#00E054]"
            >
              <option value="All">All Seasons</option>
              <option value="Monsoon">Monsoon (Jul–Sep)</option>
              <option value="Winter">Winter (Oct–Feb)</option>
              <option value="Spring">Spring (Mar–May)</option>
              <option value="Year-Round">Year-Round</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#9AB]">
          Verified Catalog & Trailheads (<span className="text-white font-bold">{filteredPlaces.length}</span>)
        </h2>
        <span className="text-xs text-[#9AB] hidden sm:inline">Click any card for Best-Season graph & AI Field Brief</span>
      </div>

      {/* Destination Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredPlaces.map((dest) => {
          const visited = visitedIds.has(dest.id);
          const bucketed = bucketList.includes(dest.id);
          const fav = favorites.includes(dest.id);

          return (
            <article
              key={dest.id}
              onClick={() => onSelectPlace(dest)}
              className="poster-card group bg-[#1F242B] rounded-2xl border border-white/10 overflow-hidden flex flex-col cursor-pointer relative"
            >
              <div className="relative aspect-[4/3] w-full bg-[#14181C] overflow-hidden" dangerouslySetInnerHTML={{ __html: generatePosterSVG(dest, true) }} />
              <div className="absolute inset-0 top-0 aspect-[4/3] pointer-events-none bg-gradient-to-t from-[#1F242B] via-transparent to-black/25"></div>

              {/* Badges overlay */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold border backdrop-blur-md bg-emerald-500/20 text-[#00E054] border-[#00E054]/30">
                  {dest.category}
                </span>
                {dest.microExploration && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#40BCF4]/20 text-[#40BCF4] border border-[#40BCF4]/30 backdrop-blur-md">
                    ½-Day
                  </span>
                )}
              </div>

              {visited && (
                <span className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-md bg-[#00E054] text-[#14181C] font-mono text-[10px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Stamped
                </span>
              )}

              <div className="absolute bottom-[170px] sm:bottom-[180px] left-3 right-3 flex items-center justify-between z-10">
                <span className="px-2 py-0.5 rounded bg-black/75 text-[#FF8000] font-mono text-[10px] border border-[#FF8000]/25">
                  ☀ {dest.seasonLabel.split(' ')[0]}
                </span>
                <span className="px-2 py-0.5 rounded bg-black/75 text-[#FF8000] text-xs font-bold">
                  ★ {dest.ratingAvg.toFixed(1)}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[#00E054] transition-colors line-clamp-1">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-[#9AB] mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#FF8000] shrink-0" />
                    <span className="truncate">{dest.region}</span>
                  </p>
                  <div className="mt-2 inline-block text-[10px] font-mono text-[#9AB]/90 bg-[#14181C] px-2 py-0.5 rounded border border-white/5">
                    {dest.duration}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenLogModalForPlace(dest)}
                      title="Stamp / Log Field Note"
                      className={`p-2 rounded-lg transition-colors ${visited ? 'bg-[#00E054]/20 text-[#00E054]' : 'bg-[#14181C] text-[#9AB] hover:text-[#00E054]'}`}
                    >
                      <Stamp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onToggleFavorite(dest.id)}
                      title="Favorite"
                      className={`p-2 rounded-lg transition-colors ${fav ? 'bg-[#FF8000]/20 text-[#FF8000]' : 'bg-[#14181C] text-[#9AB] hover:text-[#FF8000]'}`}
                    >
                      <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => onToggleBucket(dest.id)}
                      title="Want to Go"
                      className={`p-2 rounded-lg transition-colors ${bucketed ? 'bg-[#40BCF4]/20 text-[#40BCF4]' : 'bg-[#14181C] text-[#9AB] hover:text-[#40BCF4]'}`}
                    >
                      <Bookmark className={`w-4 h-4 ${bucketed ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-[#9AB]">{dest.region.split(' ')[0]}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
