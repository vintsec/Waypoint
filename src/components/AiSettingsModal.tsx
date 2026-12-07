import React, { useState } from 'react';
import { X, Sparkles, Key, Check, ShieldCheck } from 'lucide-react';
import { getGeminiApiKey, setGeminiApiKey } from '../services/geminiService';

interface AiSettingsModalProps {
  onClose: () => void;
  onKeyUpdated: () => void;
}

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({ onClose, onKeyUpdated }) => {
  const [apiKeyInput, setApiKeyInput] = useState(getGeminiApiKey());
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setGeminiApiKey(apiKeyInput);
    setSaved(true);
    onKeyUpdated();
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#141b24] border border-[#263241] rounded-3xl overflow-hidden shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#263241]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#00e054] font-mono text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              LIVE GEMINI 2.5 FLASH CONFIGURATION
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[#e6edf3]">Gemini API Key</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#19222d] text-[#8b949e] hover:text-[#e6edf3] border border-[#263241]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-[#8b949e]">Gemini API Key</label>
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b949e]" />
              <input
                type="password"
                placeholder="AIzaSy..."
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                className="w-full bg-[#19222d] border border-[#263241] rounded-xl pl-11 pr-4 py-3 text-sm text-[#e6edf3] focus:outline-none focus:border-[#00e054]"
              />
            </div>
            <p className="text-[11px] text-[#8b949e] leading-relaxed">
              Optional. Waypoint works offline with rule-based fallback if no key is provided. Your key is stored securely in your browser's local storage.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#19222d] border border-[#263241] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#e6edf3]">
              <ShieldCheck className="w-4 h-4 text-[#00e054]" />
              Cloudflare & AI Gateway Ready
            </div>
            <p className="text-[11px] text-[#8b949e]">
              Compatible with Cloudflare Workers AI Gateway and direct Google GenAI SDK calls.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-[#19222d] hover:bg-[#263241] text-[#8b949e] hover:text-[#e6edf3] text-xs font-semibold transition-all border border-[#263241]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#00e054] hover:bg-[#00c74b] text-[#0d1117] font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-[#00e054]/20"
            >
              {saved ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              {saved ? 'Key Saved!' : 'Save API Key'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
