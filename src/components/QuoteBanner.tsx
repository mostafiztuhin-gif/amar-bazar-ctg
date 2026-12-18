import React from 'react';
import { getLocalizedName } from '../data/translations';
import type { Language, QuoteEntry } from '../types';

interface QuoteBannerProps {
  quote: QuoteEntry | null;
  language: Language;
}

export const QuoteBanner: React.FC<QuoteBannerProps> = ({ quote, language }) => {
  if (!quote) return null;

  const text = getLocalizedName(quote.textBn, quote.textEn, language);
  const reference = getLocalizedName(quote.refBn, quote.refEn, language);

  if (!text) return null;

  return (
    <div className="bg-[#14532D] text-white border-b border-emerald-950/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2 sm:py-2.5 text-center">
        <p className="text-xs sm:text-sm font-medium leading-relaxed text-emerald-50 text-pretty max-w-3xl mx-auto">
          {text}
        </p>
        {reference && (
          <p className="text-[11px] sm:text-xs text-emerald-200/90 mt-1 font-normal">
            {reference}
          </p>
        )}
      </div>
    </div>
  );
};
