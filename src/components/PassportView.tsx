import React from 'react';
import { BookOpen, Stamp, Instagram, Camera, Heart } from 'lucide-react';
import { VisitLog, Place } from '../types';
import { generatePosterSVG } from '../utils/posterGenerator';

interface PassportViewProps {
  visitLogs: VisitLog[];
  places: Place[];
  onToggleFavorite: (logId: string) => void;
  onSelectPlace: (place: Place) => void;
  onOpenShareModal: () => void;
  onOpenScanModal: () => void;
  onOpenLogModal: () => void;
}

export const PassportView: React.FC<PassportViewProps> = ({
  visitLogs,
  places,
  onToggleFavorite,
  onSelectPlace,
  onOpenShareModal,
  onOpenScanModal,
  onOpenLogModal,
}) => {
  const uniqueVisitedIds = Array.from(new Set(visitLogs.map((l) => l.placeId || l.destinationId)));
  const visitedDests = uniqueVisitedIds.map((id) => places.find((p) => p.id === id)).filter(Boolean) as Place[];
  const regions = new Set(visitedDests.map((d) => d.region));
  const treksForts = visitedDests.filter((d) => d.category === 'trek' || d.category === 'park').length;
  const cultureArt = visitedDests.filter((d) => d.category === 'museum' || d.category === 'landmark').length;

  const formatStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '');
  };

  const stampStyles = [
    'text-[#00E054] rotate-[-1.5deg]',
    'text-[#FF8000] rotate-[1.5deg]',
    'text-[#40BCF4] rotate-[-1deg]',
    'text-purple-400 rotate-[2deg]'
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Traveler Passport Header Card */}
      <div className="bg-[#1F242B] rounded-2xl border border-white/10 p-6 sm:p-8 topo-bg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#00E054] via-[#40BCF4] to-[#FF8000] p-0.5 shadow-lg shrink-0">
              <div className="w-full h-full bg-[#14181C] rounded-[14px] flex items-center justify-center font-serif text-2xl sm:text-3xl font-bold text-white">
                AR
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">Aarav Rao</h1>
                <span className="px-2 py-0.5 rounded bg-[#00E054]/15 text-[#00E054] border border-[#00E054]/30 font-mono text-[10px] uppercase tracking-wider">
                  Sahyadri Pathfinder
                </span>
              </div>
              <p className="text-[#9AB] text-sm mt-1">Logging monsoon ridge forts, rock-cut caves, and Sunday museum circuits.</p>
              <div className="flex flex-wrap items-center gap-3 mt-2.5">
                <button
                  onClick={onOpenShareModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF8000] hover:bg-[#e67300] text-[#14181C] font-bold text-xs transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Share Passport / 2026 Wrapped</span>
                </button>
                <button
                  onClick={onOpenScanModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14181C] hover:bg-[#28303A] text-[#40BCF4] border border-[#40BCF4]/30 font-semibold text-xs transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Import From Camera Roll</span>
                </button>
              </div>
            </div>
          </div>

          {/* Letterboxd-style Stat Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t lg:border-t-0 pt-4 lg:pt-0 border-white/10">
            <div className="bg-[#14181C]/85 px-4 py-3 rounded-xl border border-white/5 text-center">
              <div className="font-serif text-2xl font-bold text-white">{uniqueVisitedIds.length}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#9AB] mt-0.5">Stamped</div>
            </div>
            <div className="bg-[#14181C]/85 px-4 py-3 rounded-xl border border-white/5 text-center">
              <div className="font-serif text-2xl font-bold text-[#40BCF4]">{regions.size}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#9AB] mt-0.5">Regions</div>
            </div>
            <div className="bg-[#14181C]/85 px-4 py-3 rounded-xl border border-white/5 text-center">
              <div className="font-serif text-2xl font-bold text-[#00E054]">{treksForts}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#9AB] mt-0.5">Treks & Forts</div>
            </div>
            <div className="bg-[#14181C]/85 px-4 py-3 rounded-xl border border-white/5 text-center">
              <div className="font-serif text-2xl font-bold text-[#FF8000]">{cultureArt}</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#9AB] mt-0.5">Culture & Art</div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Passport Stamps Section */}
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-4">
          <div className="flex items-center gap-2">
            <Stamp className="w-4 h-4 text-[#00E054]" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">Official Inked Passport Stamps</h2>
          </div>
          <span className="text-xs text-[#9AB]">Auto-stamped via EXIF GPS or Field Logs</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {visitLogs.map((log, idx) => {
            const dest = places.find((p) => p.id === (log.placeId || log.destinationId));
            if (!dest) return null;
            const style = stampStyles[idx % stampStyles.length];
            const regionCode = dest.region.slice(0, 3).toUpperCase();

            return (
              <div
                key={log.id}
                onClick={() => onSelectPlace(dest)}
                className={`passport-stamp rounded-2xl p-4 ${style} bg-[#1F242B]/70 cursor-pointer hover:scale-[1.02] transition-transform`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest opacity-90">
                  <span>{regionCode} • {log.source === 'Photo-Roll EXIF' ? 'GPS VERIFIED' : 'FIELD LOG'}</span>
                  <span>{log.date}</span>
                </div>
                <div className="my-2.5 border-y border-current/30 py-2">
                  <div className="font-serif font-bold text-base text-white line-clamp-1">{dest.name}</div>
                  <div className="text-[11px] font-mono opacity-90 truncate">{dest.category.toUpperCase()} • {log.season}</div>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold">{formatStars(log.rating)}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded border border-current/40">STAMPED</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chronological Travel Diary */}
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#FF8000]" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-white font-semibold">Structured Field Diary</h2>
          </div>
          <button onClick={onOpenLogModal} className="text-xs text-[#00E054] hover:underline font-medium">+ Log New Field Note</button>
        </div>

        <div className="bg-[#1F242B] rounded-2xl border border-white/10 overflow-hidden">
          <div className="divide-y divide-white/10">
            {visitLogs.map((log) => {
              const dest = places.find((p) => p.id === (log.placeId || log.destinationId));
              if (!dest) return null;
              const dObj = new Date(log.date + 'T00:00:00');
              const month = isNaN(dObj.getTime()) ? 'AUG' : dObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
              const day = isNaN(dObj.getTime()) ? '16' : String(dObj.getDate()).padStart(2, '0');

              return (
                <div
                  key={log.id}
                  onClick={() => onSelectPlace(dest)}
                  className="p-4 sm:px-6 hover:bg-[#28303A]/60 transition-colors flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer"
                >
                  <div className="flex sm:flex-col items-center justify-center sm:w-14 shrink-0 bg-[#14181C] rounded-xl py-1.5 px-3 border border-white/10">
                    <span className="text-[10px] font-mono text-[#FF8000] font-bold">{month}</span>
                    <span className="font-serif text-lg font-bold text-white sm:leading-none ml-1.5 sm:ml-0">{day}</span>
                  </div>

                  <div className="w-full sm:w-14 h-24 sm:h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#14181C]" dangerouslySetInnerHTML={{ __html: generatePosterSVG(dest, false) }} />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif font-bold text-white text-base hover:text-[#00E054] transition-colors">{dest.name}</h4>
                      <span className="text-xs text-[#9AB]">{dest.region}</span>
                      {log.source === 'Photo-Roll EXIF' && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#40BCF4]/15 text-[#40BCF4] border border-[#40BCF4]/30">EXIF Auto-Log</span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 mt-1">
                      <span className="text-[#FF8000] text-xs font-bold">{formatStars(log.rating)}</span>
                      {log.favorite && <span className="text-xs">❤️</span>}
                      <span className="text-[11px] font-mono text-[#00E054]">• {log.season}</span>
                    </div>
                    {log.comment && (
                      <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">"{log.comment}"</p>
                    )}
                    {log.tags && log.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {log.tags.map((t) => (
                          <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#14181C] text-[#9AB] border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
