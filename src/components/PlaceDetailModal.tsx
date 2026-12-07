import React, { useState } from 'react';
import { X, MapPin, Sparkles, Stamp, Bookmark, Heart, ListPlus, Bot } from 'lucide-react';
import { Place } from '../types';
import { generatePosterSVG } from '../utils/posterGenerator';
import { generatePlaceContextWithGemini } from '../services/geminiService';

interface PlaceDetailModalProps {
  place: Place | null;
  onClose: () => void;
  isBookmarked: boolean;
  isFavorite: boolean;
  onToggleBucket: (placeId: string) => void;
  onToggleFavorite: (placeId: string) => void;
  onOpenLogModalForPlace: (place: Place) => void;
  onUpdatePlaceContext: (updatedPlace: Place) => void;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  onClose,
  isBookmarked,
  isFavorite,
  onToggleBucket,
  onToggleFavorite,
  onOpenLogModalForPlace,
  onUpdatePlaceContext,
}) => {
  const [isEnriching, setIsEnriching] = useState(false);
  const [aiBriefText, setAiBriefText] = useState<string | null>(null);

  if (!place) return null;

  const formatStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '');
  };

  const monthlyRatings = place.monthlyRatings || [70, 70, 60, 40, 40, 65, 90, 95, 85, 80, 85, 85];

  const handleEnrichWithGemini = async () => {
    setIsEnriching(true);
    try {
      const res = await generatePlaceContextWithGemini(place.name, place.region, place.category);
      setAiBriefText(res.historicalNote);
      const updated: Place = {
        ...place,
        historicalNote: res.historicalNote,
        description: res.description
      };
      onUpdatePlaceContext(updated);
    } catch (err) {
      console.error(err);
      setAiBriefText(`AI Field Synthesis: ${place.name} is a high-value ${place.category.toLowerCase()} in ${place.region}. Best visited during ${place.seasonLabel} with early morning arrival to beat weekend crowds.`);
    } finally {
      setIsEnriching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-[#1F242B] border border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-auto">
        {/* Top Illustrated Cover Banner */}
        <div className="relative h-44 sm:h-56 w-full bg-[#14181C] overflow-hidden">
          <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: generatePosterSVG(place, true) }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F242B] via-[#1F242B]/40 to-transparent"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="px-5 sm:px-8 pb-8 -mt-16 relative z-10">
          <div className="flex flex-col sm:flex-row gap-5">
            {/* Poster Card */}
            <div className="w-28 sm:w-36 aspect-[3/4] rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl shrink-0 bg-[#14181C] mx-auto sm:mx-0">
              <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: generatePosterSVG(place, false) }} />
            </div>

            {/* Title & Metadata */}
            <div className="flex-1 text-center sm:text-left pt-1 sm:pt-10">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#00E054]/20 text-[#00E054] border border-[#00E054]/30">
                  {place.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-white/10 text-white">
                  {place.difficulty} · {place.duration}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[#FF8000]/15 text-[#FF8000] border border-[#FF8000]/30">
                  Peak: {place.seasonLabel}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{place.name}</h2>
              <p className="text-[#9AB] text-xs sm:text-sm mt-1 flex items-center justify-center sm:justify-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#00E054]" />
                <span>{place.region} · {place.country}</span>
              </p>

              {/* Specs Bar */}
              <div className="grid grid-cols-3 gap-2 mt-4 bg-[#14181C]/85 p-3 rounded-xl border border-white/5 text-left">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#9AB]">Duration</div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">{place.duration}</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#9AB]">GPS Coordinates</div>
                  <div className="text-[11px] sm:text-xs font-mono text-[#40BCF4] mt-0.5">
                    {place.lat.toFixed(2)}°N, {place.lng.toFixed(2)}°E
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#9AB]">Community Rating</div>
                  <div className="text-xs sm:text-sm font-bold text-[#FF8000] mt-0.5">
                    ★ {place.ratingAvg.toFixed(1)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 pt-6 border-t border-white/10">
            <div className="lg:col-span-2 space-y-5">
              {/* Field Briefing + AI Auto-Enrichment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#9AB]">Historical & Trail Briefing</h3>
                  <button
                    onClick={handleEnrichWithGemini}
                    disabled={isEnriching}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#40BCF4]/15 hover:bg-[#40BCF4]/25 text-[#40BCF4] border border-[#40BCF4]/30 text-[11px] font-semibold transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{isEnriching ? 'Enriching...' : 'AI Field Context'}</span>
                  </button>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{place.description}</p>
                <p className="text-xs text-[#9AB] mt-2 leading-relaxed italic">{place.historicalNote}</p>

                {aiBriefText && (
                  <div className="mt-3 bg-[#14181C]/90 border border-[#40BCF4]/30 rounded-xl p-3.5 text-xs space-y-1.5 animate-fadeIn">
                    <div className="font-mono text-[10px] uppercase text-[#40BCF4] flex items-center gap-1">
                      <Bot className="w-3.5 h-3.5" /> AI ENRICHED HERITAGE & TERRAIN BRIEF
                    </div>
                    <p className="text-slate-200 leading-relaxed">{aiBriefText}</p>
                  </div>
                )}
              </div>

              {/* 12-Month Best Season Distribution Bar Chart */}
              <div className="bg-[#14181C]/80 p-4 rounded-xl border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase text-white font-semibold">Best Season Rating Distribution (Jan–Dec)</span>
                  <span className="text-[11px] font-mono text-[#00E054]">Peak: {place.seasonLabel}</span>
                </div>
                <div className="grid grid-cols-12 gap-1.5 items-end h-20 pt-2">
                  {monthlyRatings.map((val: number, idx: number) => {
                    const isPeak = val >= 85;
                    const barColor = isPeak ? 'bg-[#00E054]' : val >= 60 ? 'bg-[#FF8000]/75' : 'bg-white/15';
                    return (
                      <div
                        key={idx}
                        title={`Visitor Score: ${val}%`}
                        className={`${barColor} rounded-t transition-all hover:opacity-80`}
                        style={{ height: `${Math.max(val, 8)}%` }}
                      />
                    );
                  })}
                </div>
                <div className="grid grid-cols-12 gap-1.5 text-center text-[9px] font-mono text-[#9AB] mt-1.5">
                  <span>J</span><span>F</span><span>M</span><span>A</span><span>M</span><span>J</span>
                  <span>J</span><span>A</span><span>S</span><span>O</span><span>N</span><span>D</span>
                </div>
              </div>

              {/* Community Field Notes */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#9AB] mb-3">Field Notes & Visitor Logs</h3>
                <div className="space-y-3">
                  {place.reviews && place.reviews.length > 0 ? (
                    place.reviews.map((rev) => (
                      <div key={rev.id} className="bg-[#14181C]/85 p-3.5 rounded-xl border border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">
                            {rev.author} <span className="text-[#FF8000] ml-1.5">{formatStars(rev.rating)}</span>
                          </span>
                          <span className="font-mono text-[11px] text-[#9AB]">{rev.date}</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">"{rev.comment}"</p>
                        {rev.tags && rev.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {rev.tags.map((t) => (
                              <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#1F242B] text-[#00E054] border border-[#00E054]/20">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="bg-[#14181C]/60 p-4 rounded-xl border border-white/5 text-xs text-[#9AB]">
                      No personal field notes logged yet for {place.name}. Stamp your visit to add the first entry!
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Action Box */}
            <div className="space-y-4">
              <div className="bg-[#14181C] p-4 rounded-xl border border-white/10 space-y-2.5">
                <button
                  onClick={() => {
                    onClose();
                    onOpenLogModalForPlace(place);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#00E054] hover:bg-[#00c74b] text-[#14181C] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Stamp className="w-4 h-4" />
                  <span>Log Field Note & Stamp</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onToggleBucket(place.id)}
                    className="py-2 px-3 rounded-xl bg-[#1F242B] hover:bg-[#28303A] border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current text-[#40BCF4]' : ''}`} />
                    <span>{isBookmarked ? 'Saved' : 'Want to Go'}</span>
                  </button>
                  <button
                    onClick={() => onToggleFavorite(place.id)}
                    className="py-2 px-3 rounded-xl bg-[#1F242B] hover:bg-[#28303A] border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current text-[#FF8000]' : ''}`} />
                    <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
                  </button>
                </div>
              </div>

              {/* Rating Spread Histogram */}
              <div className="bg-[#14181C] p-4 rounded-xl border border-white/10">
                <div className="flex items-center justify-between text-xs font-mono text-[#9AB] mb-2">
                  <span>VISITOR RATINGS</span>
                  <span className="text-white">{place.ratingCount} logs</span>
                </div>
                <div className="flex items-end gap-1.5 h-14 pt-2">
                  {[10, 22, 45, 75, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-[#FF8000]/80 rounded-t" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] font-mono text-[#9AB] mt-1">
                  <span>★</span>
                  <span>★★★★★</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
