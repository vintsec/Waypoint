import React, { useState } from 'react';
import { Sparkles, Wand2, FolderPlus, MapPin, X } from 'lucide-react';
import { Itinerary, Place } from '../types';
import { buildItineraryWithGemini } from '../services/geminiService';
import { generatePosterSVG } from '../utils/posterGenerator';

interface ItinerariesViewProps {
  itineraries: Itinerary[];
  places: Place[];
  onAddItinerary: (newItin: Itinerary) => void;
  onSelectPlace: (place: Place) => void;
}

export const ItinerariesView: React.FC<ItinerariesViewProps> = ({
  itineraries,
  places,
  onAddItinerary,
  onSelectPlace,
}) => {
  const [promptText, setPromptText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualDesc, setManualDesc] = useState('');
  const [selectedStops, setSelectedStops] = useState<string[]>([]);

  const handleAIListGenerate = async (e: React.FormEvent, customQuery?: string) => {
    e?.preventDefault?.();
    const q = customQuery || promptText;
    if (!q.trim()) return;

    setIsGenerating(true);
    try {
      const { itinerary } = await buildItineraryWithGemini(q, places);
      onAddItinerary(itinerary);
      setPromptText('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim() || selectedStops.length === 0) return;

    const newItin: Itinerary = {
      id: `list-${Date.now()}`,
      title: manualTitle.trim(),
      duration: `${selectedStops.length} Stops`,
      seasonVibe: 'Custom Route',
      description: manualDesc.trim() || 'Custom ordered itinerary route.',
      saved: true,
      aiGenerated: false,
      days: [
        {
          dayNumber: 1,
          title: 'Ordered Expedition Circuit',
          stops: selectedStops.map((placeId, idx) => {
            const p = places.find((pl) => pl.id === placeId);
            return {
              placeId,
              placeName: p ? p.name : 'Waypoint Stop',
              tip: `Stop ${idx + 1} · ${p?.region || 'Regional Landmark'}`
            };
          })
        }
      ]
    };

    onAddItinerary(newItin);
    setShowManualModal(false);
    setManualTitle('');
    setManualDesc('');
    setSelectedStops([]);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* AI Natural Language List Builder Card */}
      <div className="bg-[#1F242B] border border-[#40BCF4]/30 rounded-2xl p-5 sm:p-6 topo-bg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#40BCF4]/15 text-[#40BCF4] font-mono text-[10px] uppercase tracking-wider mb-2">
              <Wand2 className="w-3 h-3" />
              <span>AI Natural Language Route Assembler</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">Describe your weekend getaway or circuit</h2>
            <p className="text-xs sm:text-sm text-[#9AB] mt-1">
              Type a plain-English trip idea and we'll assemble an ordered day-by-day itinerary from verified catalog places.
            </p>
          </div>

          <div className="flex-1 max-w-2xl space-y-2">
            <form onSubmit={(e) => handleAIListGenerate(e)} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="e.g., 2-day monsoon fort & rock-cut cave getaway near Mumbai"
                className="flex-1 bg-[#14181C] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#9AB]/60 focus:outline-none focus:border-[#40BCF4]"
              />
              <button
                type="submit"
                disabled={isGenerating || !promptText.trim()}
                className="px-5 py-2.5 rounded-xl bg-[#40BCF4] hover:bg-[#32aee6] disabled:opacity-50 text-[#14181C] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shrink-0 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGenerating ? 'Assembling...' : 'Build Route'}</span>
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[#9AB]">Try:</span>
              {[
                '2-day monsoon fort & cave getaway near Mumbai',
                'Half-day Mumbai museum walk',
                '3-day Deccan heritage circuit'
              ].map((query) => (
                <button
                  key={query}
                  type="button"
                  onClick={() => {
                    setPromptText(query);
                    handleAIListGenerate(null as any, query);
                  }}
                  className="px-2 py-0.5 rounded bg-[#14181C] hover:bg-[#28303A] text-slate-300 border border-white/10"
                >
                  "{query}"
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Header & Manual Create Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-white">Shareable Route Itineraries</h1>
          <p className="text-[#9AB] text-xs sm:text-sm mt-0.5">Ordered day-by-day trails, fort circuits, and city museum walks.</p>
        </div>
        <button
          onClick={() => setShowManualModal(true)}
          className="self-start sm:self-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF8000] hover:bg-[#e67300] text-[#14181C] text-xs font-bold transition-all"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Create Manual List</span>
        </button>
      </div>

      {/* Itineraries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {itineraries.map((list) => {
          const stops = list.days.flatMap((d) => d.stops);
          const validStops = stops.map((s) => ({
            ...s,
            dest: places.find((p) => p.id === s.placeId || p.name === s.placeName)
          }));

          return (
            <div key={list.id} className="bg-[#1F242B] rounded-2xl border border-white/10 p-5 hover:border-white/25 transition-all flex flex-col justify-between">
              <div>
                {/* Stacked Poster Strip */}
                <div className="grid grid-cols-4 gap-2 mb-4 bg-[#14181C] p-2 rounded-xl border border-white/5">
                  {[0, 1, 2, 3].map((i) => {
                    const s = validStops[i];
                    if (s && s.dest) {
                      return (
                        <div
                          key={i}
                          onClick={() => onSelectPlace(s.dest!)}
                          className="aspect-[3/4] rounded-lg overflow-hidden relative cursor-pointer group border border-white/10 bg-[#14181C]"
                        >
                          <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: generatePosterSVG(s.dest!, false) }} />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-1.5">
                            <span className="block text-[8px] font-mono text-[#00E054] uppercase">Stop {i + 1}</span>
                            <p className="text-[9px] font-semibold text-white truncate">{s.dest!.name}</p>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="aspect-[3/4] rounded-lg bg-surface/30 border border-dashed border-white/10 flex items-center justify-center text-[#9AB]/30 text-xs">
                        •
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">{list.title}</h3>
                  <span className="px-2 py-0.5 rounded bg-white/5 text-[#9AB] font-mono text-[11px] shrink-0">
                    {stops.length} stops
                  </span>
                </div>
                <p className="text-xs text-[#9AB] mt-1.5 leading-relaxed">{list.description}</p>
              </div>

              {/* Ordered Route Sequence */}
              <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5">
                {stops.map((stop, idx) => {
                  const d = places.find((p) => p.id === stop.placeId || p.name === stop.placeName);
                  return (
                    <div
                      key={idx}
                      onClick={() => d && onSelectPlace(d)}
                      className="flex items-center justify-between text-xs bg-[#14181C]/80 hover:bg-[#14181C] px-3 py-1.5 rounded-lg border border-white/5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-4 h-4 rounded-full bg-[#00E054]/20 text-[#00E054] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-white font-medium truncate">{stop.placeName}</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#FF8000] shrink-0 ml-2">{stop.tip}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Itinerary Creation Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#1F242B] border border-white/15 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h2 className="font-serif text-xl font-bold text-white">Create Ordered Itinerary</h2>
              <button onClick={() => setShowManualModal(false)} className="text-[#9AB] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#9AB] mb-1">Itinerary Title</label>
                <input
                  type="text"
                  required
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="e.g. 2-Day Sahyadri Fort & Cave Route"
                  className="w-full bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-[#9AB] mb-1">Route Notes</label>
                <textarea
                  rows={2}
                  value={manualDesc}
                  onChange={(e) => setManualDesc(e.target.value)}
                  placeholder="Best starting point, train/drive tips..."
                  className="w-full bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-[#9AB] mb-1.5">Select Stops (Ordered in sequence)</label>
                <div className="max-h-44 overflow-y-auto space-y-1.5 bg-[#14181C] p-3 rounded-xl border border-white/10">
                  {places.map((d) => (
                    <label key={d.id} className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer hover:bg-white/5 p-1.5 rounded-lg">
                      <input
                        type="checkbox"
                        checked={selectedStops.includes(d.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedStops([...selectedStops, d.id]);
                          } else {
                            setSelectedStops(selectedStops.filter((id) => id !== d.id));
                          }
                        }}
                        className="accent-[#FF8000] rounded"
                      />
                      <span className="truncate flex-1 font-medium">{d.name}</span>
                      <span className="text-[10px] font-mono text-[#9AB]">{d.category}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#9AB] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#FF8000] text-[#14181C] text-xs font-bold"
                >
                  Publish Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
