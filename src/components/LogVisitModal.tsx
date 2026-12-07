import React, { useState } from 'react';
import { X, Stamp, Sparkles, Camera } from 'lucide-react';
import { Place, VisitLog, CategoryType } from '../types';

interface LogVisitModalProps {
  places: Place[];
  initialPlace?: Place | null;
  onClose: () => void;
  onSaveVisit: (log: VisitLog) => void;
}

export const LogVisitModal: React.FC<LogVisitModalProps> = ({
  places,
  initialPlace,
  onClose,
  onSaveVisit,
}) => {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(initialPlace ? initialPlace.id : places[0]?.id || '');
  const [isCustomPlace, setIsCustomPlace] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [customCategory, setCustomCategory] = useState<CategoryType>('trek');
  const [customRegion, setCustomRegion] = useState('Sahyadri & Mumbai');

  const todayStr = new Date().toISOString().slice(0, 10);
  const [visitDate, setVisitDate] = useState<string>(todayStr);
  const [rating, setRating] = useState<number>(4.5);
  const [favorite, setFavorite] = useState(false);
  const [revisit, setRevisit] = useState(false);
  const [comment, setComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Monsoon Magic', 'Architectural Marvel']);
  const [photos, setPhotos] = useState<string[]>([]);

  const structuredTags = [
    { label: 'Monsoon Magic' },
    { label: 'Sunrise Spot' },
    { label: 'Architectural Marvel' },
    { label: 'Kid-Friendly' },
    { label: 'Empty Trail' },
    { label: 'Moderate Crowd' },
    { label: 'Packed Weekend' },
    { label: 'Easy Stroll' },
    { label: 'Steep Scrambles' }
  ];

  const detectSeasonFromDateStr = (dateStr: string) => {
    try {
      const month = new Date(dateStr + 'T00:00:00').getMonth() + 1;
      if (month >= 7 && month <= 9) return 'Monsoon';
      if (month >= 10 || month <= 2) return 'Winter';
      return 'Spring/Summer';
    } catch {
      return 'Winter';
    }
  };

  const currentSeason = detectSeasonFromDateStr(visitDate);

  const toggleTag = (label: string) => {
    if (selectedTags.includes(label)) {
      setSelectedTags(selectedTags.filter((t) => t !== label));
    } else {
      setSelectedTags([...selectedTags, label]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileList = Array.from(e.target.files).slice(0, 3);
      Promise.all(
        fileList.map(
          (file) =>
            new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = (ev) => resolve(ev.target?.result as string);
              reader.readAsDataURL(file);
            })
        )
      ).then((urls) => setPhotos(urls));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let placeId = selectedPlaceId;
    let placeName = '';
    let region = '';

    if (isCustomPlace) {
      if (!customName.trim() || !customLocation.trim()) return;
      placeId = `dest-custom-${Date.now()}`;
      placeName = customName.trim();
      region = customRegion;
    } else {
      const found = places.find((p) => p.id === selectedPlaceId);
      placeName = found ? found.name : 'Destination';
      region = found ? found.region : 'Sahyadri & Mumbai';
    }

    const newLog: VisitLog = {
      id: `log-${Date.now()}`,
      placeId,
      placeName,
      region,
      date: visitDate,
      season: currentSeason,
      rating,
      tags: selectedTags,
      photos,
      comment: comment.trim() || 'An unforgettable expedition with breathtaking views and rich cultural immersion.',
      favorite,
      createdAt: new Date().toISOString()
    };

    onSaveVisit(newLog);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-[#1F242B] border border-white/15 rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
          <div className="flex items-center gap-2">
            <Stamp className="w-5 h-5 text-[#00E054]" />
            <h2 className="font-serif text-xl font-bold text-white">Log Structured Field Note</h2>
          </div>
          <button onClick={onClose} className="text-[#9AB] hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono uppercase text-[#9AB]">Destination</label>
            <button
              type="button"
              onClick={() => setIsCustomPlace(!isCustomPlace)}
              className="text-xs text-[#40BCF4] hover:underline font-medium"
            >
              {isCustomPlace ? '← Choose From Existing Catalog' : '+ Add Lesser-Known Place (AI Auto-Enriched)'}
            </button>
          </div>

          {!isCustomPlace ? (
            <div>
              <select
                value={selectedPlaceId}
                onChange={(e) => setSelectedPlaceId(e.target.value)}
                className="w-full bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00E054]"
              >
                {places.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.region})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="space-y-3 bg-[#14181C]/80 p-3.5 rounded-xl border border-[#40BCF4]/30">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Place Name (e.g. Korigad Fort)"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="bg-[#1F242B] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#40BCF4]"
                />
                <input
                  type="text"
                  required
                  placeholder="City / Region (e.g. Lonavala, Sahyadri)"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  className="bg-[#1F242B] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#40BCF4]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as CategoryType)}
                  className="bg-[#1F242B] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#40BCF4]"
                >
                  <option value="trek">Trek / Fort</option>
                  <option value="museum">Museum</option>
                  <option value="landmark">Cultural Landmark</option>
                  <option value="park">National Park</option>
                </select>
                <select
                  value={customRegion}
                  onChange={(e) => setCustomRegion(e.target.value)}
                  className="bg-[#1F242B] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#40BCF4]"
                >
                  <option value="Sahyadri & Mumbai">Sahyadri & Mumbai</option>
                  <option value="Deccan & West">Deccan & West</option>
                  <option value="Himalayas & North">Himalayas & North</option>
                </select>
              </div>
              <p className="text-[11px] text-[#40BCF4] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI will automatically generate historical context & best-season tags upon saving.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono uppercase text-[#9AB]">Date Visited</label>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FF8000]/20 text-[#FF8000]">{currentSeason}</span>
              </div>
              <input
                type="date"
                required
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00E054]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#9AB] mb-1.5">
                Rating (<span className="text-[#FF8000] font-bold">{rating.toFixed(1)}</span> / 5 ★)
              </label>
              <div className="flex items-center gap-2 bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2">
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={rating}
                  onChange={(e) => setRating(parseFloat(e.target.value))}
                  className="w-full accent-[#FF8000] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#14181C]/70 p-3.5 rounded-xl border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#9AB]">Structured Field Tags (Tap to toggle)</span>
              <span className="text-[10px] font-mono text-[#00E054]">{selectedTags.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {structuredTags.map((t) => {
                const active = selectedTags.includes(t.label);
                return (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => toggleTag(t.label)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                      active
                        ? 'bg-[#00E054] text-[#14181C] border-[#00E054] font-bold'
                        : 'bg-[#1F242B] text-[#9AB] border-white/10 hover:text-white'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer select-none bg-[#14181C] px-3 py-2 rounded-xl border border-white/10 hover:border-[#FF8000]/50">
                <input
                  type="checkbox"
                  checked={favorite}
                  onChange={(e) => setFavorite(e.target.checked)}
                  className="accent-[#FF8000] w-4 h-4"
                />
                <span className="text-xs font-semibold text-white">❤️ Favorite</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none bg-[#14181C] px-3 py-2 rounded-xl border border-white/10 hover:border-[#00E054]/50">
                <input
                  type="checkbox"
                  checked={revisit}
                  onChange={(e) => setRevisit(e.target.checked)}
                  className="accent-[#00E054] w-4 h-4"
                />
                <span className="text-xs font-semibold text-white">🔁 Re-visit</span>
              </label>
            </div>

            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#14181C] hover:bg-[#28303A] border border-white/10 text-xs font-semibold text-[#40BCF4]">
              <Camera className="w-3.5 h-3.5" />
              <span>{photos.length > 0 ? `${photos.length} photo(s) attached` : 'Attach 1–3 Field Photos'}</span>
              <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#9AB] mb-1.5">Short Field Takeaway</label>
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Trail conditions, best entry gate, sunrise viewpoint, or museum highlight..."
              className="w-full bg-[#14181C] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00E054]"
            ></textarea>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-xs font-semibold text-[#9AB] hover:text-white">
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#00E054] hover:bg-[#00c74b] text-[#14181C] font-bold text-sm shadow-lg shadow-[#00E054]/20 transition-all"
            >
              Issue Passport Stamp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
