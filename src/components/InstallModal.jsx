import React from 'react';
import { X, Share, PlusSquare, Smartphone, CheckCircle, ShieldCheck } from 'lucide-react';

export default function InstallModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-sm rounded-3xl bg-white border border-zinc-200/80 p-6 shadow-2xl space-y-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-zinc-900 flex items-center justify-center text-white shadow-sm">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-900">Install Solo Flow App</h3>
            <p className="text-xs text-zinc-600">Run fullscreen like a native app</p>
          </div>
        </div>

        {/* Steps for iOS Safari & Android */}
        <div className="rounded-2xl bg-zinc-50 border border-zinc-100 p-4 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800">
            <span className="w-5 h-5 rounded-full bg-zinc-200 text-zinc-900 flex items-center justify-center font-bold text-[10px]">
              1
            </span>
            <span>
              Tap the <strong>Share</strong> button in Safari toolbar
            </span>
            <Share className="w-4 h-4 text-zinc-600 flex-shrink-0 ml-auto" />
          </div>

          <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800">
            <span className="w-5 h-5 rounded-full bg-zinc-200 text-zinc-900 flex items-center justify-center font-bold text-[10px]">
              2
            </span>
            <span>
              Select <strong>"Add to Home Screen"</strong>
            </span>
            <PlusSquare className="w-4 h-4 text-zinc-600 flex-shrink-0 ml-auto" />
          </div>

          <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-800">
            <span className="w-5 h-5 rounded-full bg-zinc-200 text-zinc-900 flex items-center justify-center font-bold text-[10px]">
              3
            </span>
            <span>
              Tap <strong>Add</strong> to launch in fullscreen mode
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 ml-auto" />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition-colors shadow-sm"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
