import React, { useEffect, useState } from 'react';
import { BookOpen, Pencil, Plus, Trash2, X } from 'lucide-react';
import { TRANSLATIONS, getLocalizedName } from '../data/translations';
import type { Language, QuoteEntry } from '../types';

interface QuoteManagerModalProps {
  isOpen: boolean;
  language: Language;
  quotes: QuoteEntry[];
  onClose: () => void;
  onAddQuote: (data: Omit<QuoteEntry, 'id'>) => void;
  onUpdateQuote: (quote: QuoteEntry) => void;
  onDeleteQuote: (quoteId: string) => void;
}

export const QuoteManagerModal: React.FC<QuoteManagerModalProps> = ({
  isOpen,
  language,
  quotes,
  onClose,
  onAddQuote,
  onUpdateQuote,
  onDeleteQuote,
}) => {
  const t = TRANSLATIONS[language];
  const [editingQuote, setEditingQuote] = useState<QuoteEntry | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [textBn, setTextBn] = useState('');
  const [textEn, setTextEn] = useState('');
  const [refBn, setRefBn] = useState('');
  const [refEn, setRefEn] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setIsFormOpen(false);
      setEditingQuote(null);
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFormOpen) {
          setIsFormOpen(false);
          setEditingQuote(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isFormOpen, onClose]);

  if (!isOpen) return null;

  const openAddForm = () => {
    setEditingQuote(null);
    setTextBn('');
    setTextEn('');
    setRefBn('');
    setRefEn('');
    setError('');
    setIsFormOpen(true);
  };

  const openEditForm = (q: QuoteEntry) => {
    setEditingQuote(q);
    setTextBn(q.textBn);
    setTextEn(q.textEn);
    setRefBn(q.refBn);
    setRefEn(q.refEn);
    setError('');
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bn = textBn.trim();
    const en = textEn.trim();
    const rBn = refBn.trim();
    const rEn = refEn.trim();

    if (!bn && !en) {
      setError(t.quoteRequiredError);
      return;
    }

    const payload = {
      textBn: bn || en,
      textEn: en || bn,
      refBn: rBn || rEn,
      refEn: rEn || rBn,
    };

    if (editingQuote) {
      onUpdateQuote({ id: editingQuote.id, ...payload });
    } else {
      onAddQuote(payload);
    }

    setIsFormOpen(false);
    setEditingQuote(null);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-quotes-title"
    >
      <div
        className="w-full sm:max-w-xl max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden shrink-0" />

        <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 id="manage-quotes-title" className="text-lg font-bold text-slate-900 truncate">
              {isFormOpen
                ? editingQuote
                  ? t.editQuoteTitle
                  : t.addQuoteTitle
                : t.manageQuotesTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeButton}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {isFormOpen ? (
          <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            <div>
              <label
                htmlFor="quote-text-bn"
                className="block text-sm font-semibold text-slate-700 mb-1"
              >
                {t.quoteTextBnLabel}
              </label>
              <textarea
                id="quote-text-bn"
                rows={2}
                value={textBn}
                onChange={(e) => {
                  setTextBn(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t.quoteTextBnPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
              />
            </div>

            <div>
              <label
                htmlFor="quote-text-en"
                className="block text-sm font-semibold text-slate-700 mb-1"
              >
                {t.quoteTextEnLabel}
              </label>
              <textarea
                id="quote-text-en"
                rows={2}
                value={textEn}
                onChange={(e) => {
                  setTextEn(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t.quoteTextEnPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="quote-ref-bn"
                  className="block text-sm font-semibold text-slate-700 mb-1"
                >
                  {t.quoteRefBnLabel}
                </label>
                <input
                  id="quote-ref-bn"
                  type="text"
                  value={refBn}
                  onChange={(e) => setRefBn(e.target.value)}
                  placeholder={t.quoteRefBnPlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-ref-en"
                  className="block text-sm font-semibold text-slate-700 mb-1"
                >
                  {t.quoteRefEnLabel}
                </label>
                <input
                  id="quote-ref-en"
                  type="text"
                  value={refEn}
                  onChange={(e) => setRefEn(e.target.value)}
                  placeholder={t.quoteRefEnPlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
                />
              </div>
            </div>

            {error && (
              <p className="text-sm font-medium text-rose-600" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2 pb-safe">
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setEditingQuote(null);
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {t.cancelButton}
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                {editingQuote ? t.saveButton : t.addButton}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {quotes.length === 0 ? (
                <div className="rounded-xl bg-[#F8FAF8] border border-slate-200 p-6 text-center text-sm text-slate-500">
                  {t.noQuotesSaved}
                </div>
              ) : (
                quotes.map((q) => {
                  const displayQuote = getLocalizedName(q.textBn, q.textEn, language);
                  const displayRef = getLocalizedName(q.refBn, q.refEn, language);
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAF8] p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900 leading-relaxed">
                          {displayQuote}
                        </p>
                        {displayRef && (
                          <p className="text-xs text-slate-500 mt-1">{displayRef}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditForm(q)}
                          aria-label={t.editButton}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-amber-700 hover:bg-amber-100/80 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteQuote(q.id)}
                          aria-label={t.deleteButton}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 pb-safe shrink-0">
              <button
                type="button"
                onClick={openAddForm}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addQuoteButton.replace(/^\+\s*/, '')}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {t.closeButton}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
