import React from 'react';
import { Eye, MessageCircle, MessageSquareText } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Language } from '../types';

interface BottomActionBarProps {
  language: Language;
  selectedCount: number;
  onOpenPreview: () => void;
  onShareWhatsApp: () => void;
  onShareSMS: () => void;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({
  language,
  selectedCount,
  onOpenPreview,
  onShareWhatsApp,
  onShareSMS,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] pb-safe">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-2 pb-1 flex items-center justify-between gap-2">
        {/* Compact Counter */}
        <div className="min-h-[44px] flex items-center shrink-0">
          <span
            className={`text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap ${
              selectedCount > 0 ? 'text-emerald-800' : 'text-slate-600'
            }`}
          >
            {t.compactSelectedLabel(selectedCount)}
          </span>
        </div>

        {/* Preview, WhatsApp & SMS Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPreview}
            className="inline-flex items-center justify-center gap-1 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-800 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{t.previewListButton}</span>
          </button>

          <button
            type="button"
            onClick={onShareWhatsApp}
            className="inline-flex items-center justify-center gap-1 min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.whatsappButton}</span>
          </button>

          <button
            type="button"
            onClick={onShareSMS}
            className="inline-flex items-center justify-center gap-1 min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.smsButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
