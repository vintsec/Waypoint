import React, { useState } from 'react';
import { Cpu, RotateCcw, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onResetData: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onResetData }) => {
  const [showBlueprint, setShowBlueprint] = useState(false);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#101417] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9AB]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF8000]"></span>
            <span className="w-2 h-2 rounded-full bg-[#00E054]"></span>
            <span className="w-2 h-2 rounded-full bg-[#40BCF4]"></span>
            <span className="font-semibold text-white">Waypoint MVP</span>
            <span>— Photo-to-Passport & Regional Field Diary</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowBlueprint(true)}
              className="text-[#40BCF4] hover:underline font-mono flex items-center gap-1"
            >
              <Cpu className="w-3.5 h-3.5" /> MVP Tech & AI Blueprint
            </button>
            <button
              onClick={() => {
                if (window.confirm('Reset all Passport data, visits, and bucket list back to default seed?')) {
                  onResetData();
                }
              }}
              className="text-[#9AB]/70 hover:text-[#FF8000] underline transition-colors"
            >
              Reset Demo Data
            </button>
          </div>
        </div>
      </footer>

      {/* Blueprint Modal */}
      {showBlueprint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-[#1F242B] border border-white/15 rounded-2xl max-w-2xl w-full p-6 shadow-2xl my-auto space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#40BCF4]" />
                <h2 className="font-serif text-xl font-bold text-white">Waypoint MVP Architecture Blueprint</h2>
              </div>
              <button onClick={() => setShowBlueprint(false)} className="text-[#9AB] hover:text-white">
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#14181C] p-3.5 rounded-xl border border-white/10">
                <div className="font-mono text-[#00E054] font-bold mb-1">1. COLD-START EXIF + POSTGIS</div>
                <p className="text-[#9AB] leading-relaxed">Client extracts JPEG EXIF GPS & timestamps, matching against Supabase/Neon PostGIS geofences (<code>ST_DWithin(geom, 2000m)</code>) to auto-stamp past trips.</p>
              </div>
              <div className="bg-[#14181C] p-3.5 rounded-xl border border-white/10">
                <div className="font-mono text-[#40BCF4] font-bold mb-1">2. OSM + WIKIDATA SEEDING</div>
                <p className="text-[#9AB] leading-relaxed">Regional catalog seeded via Overpass API & Wikidata for UNESCO monuments, Sahyadri forts, national parks, and museums—enriched via LLM on visit.</p>
              </div>
              <div className="bg-[#14181C] p-3.5 rounded-xl border border-white/10">
                <div className="font-mono text-[#FF8000] font-bold mb-1">3. AI ROUTE & CONTEXT LAYER</div>
                <p className="text-[#9AB] leading-relaxed">LLM auto-generates terrain/historical context for lesser-known stops and compiles natural-language weekend queries into ordered routes.</p>
              </div>
              <div className="bg-[#14181C] p-3.5 rounded-xl border border-white/10">
                <div className="font-mono text-white font-bold mb-1">4. LOW-FREQUENCY RETENTION</div>
                <p className="text-[#9AB] leading-relaxed">Half-day micro-exploration filters, seasonal peak alerts on Want-to-Go lists, and 9:16 Instagram Story passport exports drive organic sharing.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
