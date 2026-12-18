import React from 'react';
import { Check } from 'lucide-react';
import { QUANTITY_UNITS } from '../data/defaultData';
import { TRANSLATIONS } from '../data/translations';
import type { Language, QuantityUnit } from '../types';

interface QuantityToggleProps {
  hasQuantity: boolean;
  language: Language;
  itemName: string;
  onSetHasQuantity: (hasQty: boolean) => void;
}

export const QuantityToggle: React.FC<QuantityToggleProps> = ({
  hasQuantity,
  language,
  itemName,
  onSetHasQuantity,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div
      role="group"
      aria-label={`${itemName} quantity option`}
      className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200/80 shrink-0"
    >
      <button
        type="button"
        onClick={() => onSetHasQuantity(false)}
        aria-pressed={!hasQuantity}
        className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
          !hasQuantity
            ? 'bg-white text-slate-800 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        {t.noQtyButton}
      </button>
      <button
        type="button"
        onClick={() => onSetHasQuantity(true)}
        aria-pressed={hasQuantity}
        className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
          hasQuantity
            ? 'bg-emerald-700 text-white shadow-xs'
            : 'text-slate-600 hover:text-emerald-800'
        }`}
      >
        {t.addQtyButton}
      </button>
    </div>
  );
};

interface QuantityEditorPanelProps {
  amount: string;
  unit: QuantityUnit | '';
  language: Language;
  itemName: string;
  onChangeAmount: (amount: string) => void;
  onSelectUnit: (unit: QuantityUnit) => void;
}

export const QuantityEditorPanel: React.FC<QuantityEditorPanelProps> = ({
  amount,
  unit,
  language,
  itemName,
  onChangeAmount,
  onSelectUnit,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="mt-2 p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => onChangeAmount(e.target.value)}
          placeholder={t.amountPlaceholder}
          aria-label={`${itemName} ${t.amountInputLabel}`}
          className="w-full sm:w-44 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600 focus:border-emerald-600"
        />

        <div
          role="radiogroup"
          aria-label={`${itemName} ${t.unitSelectorLabel}`}
          className="flex flex-wrap items-center gap-1.5"
        >
          {QUANTITY_UNITS.map((u) => {
            const isSelected = unit === u.id;
            const label = language === 'bn' ? u.labelBn : u.labelEn;
            return (
              <button
                key={u.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectUnit(u.id)}
                className={`inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-full border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-800'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" aria-hidden="true" />}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
