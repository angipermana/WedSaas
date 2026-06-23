"use client";

import { useState, useCallback } from "react";
import { RefreshCw, ExternalLink, Smartphone } from "lucide-react";

type Props = {
  slug: string;
  refreshKey: number;
  onManualRefresh: () => void;
};

export default function PreviewPanel({ slug, refreshKey, onManualRefresh }: Props) {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    onManualRefresh();
  };

  return (
    <div className="flex-1 bg-slate-950/50 backdrop-blur-xl border border-white/[0.08] rounded-2xl flex flex-col items-center justify-center p-6 relative min-h-[500px]">
      
      {/* Top Bar */}
      <div className="absolute top-4 left-6 right-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
            <Smartphone className="w-3 h-3" />
            Live Preview
          </span>
          {/* Refresh indicator */}
          {refreshKey > 0 && (
            <span className="text-[10px] text-emerald-400/70 animate-fade-in">
              ✓ Updated
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            title="Refresh preview"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-white/40 hover:text-white text-xs border border-white/10 hover:bg-white/[0.06] transition-all"
          >
            <RefreshCw className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <a
            href={`/invite/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-indigo-300 hover:text-indigo-200 text-xs border border-indigo-500/30 hover:bg-indigo-500/10 transition-all"
          >
            <ExternalLink className="w-3 h-3" />
            Buka Tab Baru
          </a>
        </div>
      </div>

      {/* Mobile Device Mockup */}
      <div className="relative mt-4">
        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-900/80 rounded-[2.5rem]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-white/50 text-xs">Memuat preview...</p>
            </div>
          </div>
        )}

        {/* Phone Frame */}
        <div className="w-[375px] h-[667px] bg-black rounded-[3rem] shadow-2xl border-[10px] border-slate-800 overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 inset-x-0 h-4 bg-slate-800 rounded-b-2xl w-32 mx-auto z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-slate-700 rounded-full" />
          </div>

          <iframe
            key={refreshKey}
            src={`/invite/${slug}?v=${refreshKey}`}
            className="w-full h-full border-0"
            title="Live Preview"
            onLoad={handleLoad}
          />
        </div>

        {/* Phone bottom indicator */}
        <div className="flex justify-center mt-3">
          <div className="w-20 h-1 bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
}
