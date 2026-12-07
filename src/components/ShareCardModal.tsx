import React, { useRef, useState, useEffect } from 'react';
import { X, Download, Link, Check } from 'lucide-react';
import { VisitLog, Place } from '../types';

interface ShareCardModalProps {
  visitLogs: VisitLog[];
  places: Place[];
  onClose: () => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({ visitLogs, places, onClose }) => {
  const [mode, setMode] = useState<'story' | 'wrapped'>('story');
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const formatStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '');
  };

  const getDestination = (id: string) => places.find((p) => p.id === id);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#14181C');
    grad.addColorStop(0.5, '#1B222A');
    grad.addColorStop(1, '#111519');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Frame
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, w - 44, h - 44);

    // 3-Dot Emblem
    ['#FF8000', '#00E054', '#40BCF4'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(58 + i * 22, 66, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('Waypoint', 132, 75);

    ctx.fillStyle = '#9AB';
    ctx.font = '600 13px monospace';
    ctx.fillText('OFFICIAL VISUAL PASSPORT · @AARAV.EXPLORES', 48, 112);

    const uniqueVisited = Array.from(new Set(visitLogs.map((l) => l.placeId || l.destinationId)));

    if (mode === 'story') {
      ctx.fillStyle = '#00E054';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`STAMPED EXPEDITIONS (${uniqueVisited.length})`, 48, 158);

      const recentLogs = visitLogs.slice(0, 6);
      const stampColors = ['#00E054', '#FF8000', '#40BCF4', '#C084FC'];

      recentLogs.forEach((log, idx) => {
        const dest = getDestination(log.placeId || log.destinationId || '');
        if (!dest) return;
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 48 + col * 228;
        const by = 182 + row * 210;
        const bw = 212;
        const bh = 188;
        const color = stampColors[idx % stampColors.length];

        ctx.save();
        ctx.translate(bx + bw / 2, by + bh / 2);
        ctx.rotate(((idx % 2 === 0 ? -1.5 : 1.5) * Math.PI) / 180);
        ctx.translate(-(bx + bw / 2), -(by + bh / 2));

        ctx.fillStyle = 'rgba(31, 36, 43, 0.92)';
        ctx.fillRect(bx, by, bw, bh);

        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx, by, bw, bh);
        ctx.setLineDash([]);

        ctx.fillStyle = color;
        ctx.font = 'bold 11px monospace';
        ctx.fillText(dest.region.slice(0, 12).toUpperCase(), bx + 14, by + 26);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 17px Georgia, serif';
        const shortTitle = dest.name.length > 18 ? dest.name.slice(0, 17) + '…' : dest.name;
        ctx.fillText(shortTitle, bx + 14, by + 62);

        ctx.fillStyle = '#9AB';
        ctx.font = '12px sans-serif';
        ctx.fillText(dest.category, bx + 14, by + 88);

        ctx.fillStyle = '#FF8000';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText(formatStars(log.rating), bx + 14, by + 132);

        ctx.fillStyle = color;
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`STAMPED ${log.date}`, bx + 14, by + 166);

        ctx.restore();
      });
    } else {
      ctx.fillStyle = '#FF8000';
      ctx.font = 'bold 15px monospace';
      ctx.fillText('2026 YEAR IN FIELD EXPLORATION', 48, 165);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px Georgia, serif';
      ctx.fillText('Monsoons, Forts', 48, 222);
      ctx.fillText('& Museum Halls.', 48, 272);

      const stats = [
        { label: 'PLACES STAMPED', val: String(uniqueVisited.length), color: '#00E054' },
        { label: 'FIELD LOGS', val: String(visitLogs.length), color: '#40BCF4' },
        { label: 'TOP REGION', val: 'Sahyadri', color: '#FF8000' },
        { label: 'PEAK SEASON', val: 'Monsoon', color: '#FFFFFF' }
      ];

      stats.forEach((st, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 48 + col * 228;
        const y = 320 + row * 145;

        ctx.fillStyle = '#1F242B';
        ctx.fillRect(x, y, 212, 125);
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, 212, 125);

        ctx.fillStyle = st.color;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText(st.val, x + 18, y + 64);

        ctx.fillStyle = '#9AB';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(st.label, x + 18, y + 98);
      });

      const topLog = visitLogs[0];
      const topDest = topLog ? getDestination(topLog.placeId || topLog.destinationId || '') : places[0];
      if (topDest) {
        ctx.fillStyle = '#1F242B';
        ctx.fillRect(48, 635, w - 96, 150);
        ctx.strokeStyle = '#00E054';
        ctx.lineWidth = 2;
        ctx.strokeRect(48, 635, w - 96, 150);

        ctx.fillStyle = '#00E054';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('★ HIGHEST RATED EXPEDITION', 68, 668);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText(topDest.name.slice(0, 28), 68, 706);

        ctx.fillStyle = '#9AB';
        ctx.font = '14px sans-serif';
        ctx.fillText(`${topDest.region} · ${topDest.seasonLabel}`, 68, 738);
      }
    }

    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(48, h - 98, w - 96, 52);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('waypoint.app/passport/aarav', 68, h - 67);
    ctx.fillStyle = '#00E054';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('SCAN & STAMP →', w - 185, h - 67);
  }, [mode, visitLogs, places]);

  const downloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `waypoint-${mode}-2026.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const copyLink = () => {
    navigator.clipboard.writeText('https://waypoint.app/passport/aarav');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-[#1F242B] border border-white/15 rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl my-auto space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2">
          <div>
            <h2 className="font-serif text-xl font-bold text-white">Shareable Visual Passport</h2>
            <p className="text-xs text-[#9AB]">Instagram-Story-ready collectible card with watermark link</p>
          </div>
          <button onClick={onClose} className="text-[#9AB] hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mb-2">
          <button
            onClick={() => setMode('story')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'story' ? 'bg-[#00E054] text-[#14181C]' : 'bg-[#14181C] text-[#9AB] hover:text-white'
            }`}
          >
            9:16 Story Passport Grid
          </button>
          <button
            onClick={() => setMode('wrapped')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'wrapped' ? 'bg-[#FF8000] text-[#14181C]' : 'bg-[#14181C] text-[#9AB] hover:text-white'
            }`}
          >
            2026 Year in Travel
          </button>
        </div>

        <div className="flex justify-center bg-[#14181C]/80 p-4 rounded-2xl border border-white/10">
          <canvas ref={canvasRef} width="540" height="960" className="w-full max-w-[280px] sm:max-w-[300px] aspect-[9/16] rounded-2xl shadow-2xl border border-white/15"></canvas>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
          <button
            onClick={downloadPNG}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#00E054] hover:bg-[#00c74b] text-[#14181C] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#00E054]/20"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG Story Card</span>
          </button>
          <button
            onClick={copyLink}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#14181C] hover:bg-[#28303A] border border-white/15 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2"
          >
            {copied ? <Check className="w-4 h-4 text-[#00E054]" /> : <Link className="w-4 h-4 text-[#40BCF4]" />}
            <span>{copied ? 'Link Copied!' : 'Copy Passport Link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
