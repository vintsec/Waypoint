import React from 'react';
import { Bookmark, Trash2, Stamp } from 'lucide-react';
import { Place } from '../types';
import { generatePosterSVG } from '../utils/posterGenerator';

interface BucketListViewProps {
  bucketList: string[];
  places: Place[];
  onToggleBucket: (placeId: string) => void;
  onSelectPlace: (place: Place) => void;
  onOpenLogModalForPlace: (place: Place) => void;
  onSwitchTab: (tab: any) => void;
}

export const BucketListView: React.FC<BucketListViewProps> = ({
  bucketList,
  places,
  onToggleBucket,
  onSelectPlace,
  onOpenLogModalForPlace,
  onSwitchTab,
}) => {
  const savedPlaces = places.filter((p) => bucketList.includes(p.id));

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">Want to Go — Expedition Queue</h1>
          <p className="text-[#9AB] text-sm mt-1">Saved trails and galleries with seasonal peak alerts so you visit at the ideal time.</p>
        </div>
        <button
          onClick={() => onSwitchTab('discover')}
          className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#1F242B] hover:bg-[#28303A] border border-white/10 text-xs font-semibold text-white transition-colors"
        >
          + Browse Catalog
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {savedPlaces.map((dest) => (
          <div key={dest.id} className="bg-[#1F242B] rounded-2xl border border-white/10 overflow-hidden flex flex-col">
            <div
              onClick={() => onSelectPlace(dest)}
              className="relative aspect-[16/9] bg-[#14181C] cursor-pointer overflow-hidden"
              dangerouslySetInnerHTML={{ __html: generatePosterSVG(dest, true) }}
            />
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#00E054]">{dest.category} · {dest.difficulty}</span>
                <h3
                  onClick={() => onSelectPlace(dest)}
                  className="font-serif text-base font-bold text-white hover:text-[#00E054] cursor-pointer mt-0.5 line-clamp-1"
                >
                  {dest.name}
                </h3>
                <p className="text-xs text-[#9AB] mt-0.5">{dest.region}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                <button
                  onClick={() => onOpenLogModalForPlace(dest)}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#00E054] hover:bg-[#00c74b] text-[#14181C] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Stamp className="w-3.5 h-3.5" />
                  <span>Stamp Visited</span>
                </button>
                <button
                  onClick={() => onToggleBucket(dest.id)}
                  title="Remove"
                  className="p-2 rounded-xl bg-[#14181C] hover:bg-[#FF8000]/20 text-[#9AB] hover:text-[#FF8000] border border-white/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {savedPlaces.length === 0 && (
        <div className="bg-[#1F242B] rounded-2xl border border-white/10 p-12 text-center space-y-3">
          <h3 className="font-serif text-xl font-bold text-white">Want-to-Go Queue is Clear</h3>
          <p className="text-xs text-[#9AB]">Save forts, museums, or national parks to receive peak-season alerts.</p>
          <button
            onClick={() => onSwitchTab('discover')}
            className="px-4 py-2 rounded-xl bg-[#00E054] text-[#14181C] font-bold text-xs"
          >
            Explore Regional Catalog
          </button>
        </div>
      )}
    </div>
  );
};
