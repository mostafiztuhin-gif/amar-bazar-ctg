import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Info,
  KeyRound,
  Lock,
  RotateCcw,
  WifiOff,
  X,
} from 'lucide-react';
import { TRANSLATIONS, getLocalizedName } from '../data/translations';
import type { AppInfoConfig, Language } from '../types';
import { AppLogo } from './AppLogo';

interface EntryModalProps {
  isOpen: boolean;
  title: string;
  language: Language;
  initialNameBn?: string;
  initialNameEn?: string;
  submitLabel?: string;
  onClose: () => void;
  onSubmit: (nameBn: string, nameEn: string) => void;
}

export const EntryModal: React.FC<EntryModalProps> = ({
  isOpen,
  title,
  language,
  initialNameBn = '',
  initialNameEn = '',
  submitLabel,
  onClose,
  onSubmit,
}) => {
  const t = TRANSLATIONS[language];
  const [nameBn, setNameBn] = useState(initialNameBn);
  const [nameEn, setNameEn] = useState(initialNameEn);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNameBn(initialNameBn);
      setNameEn(initialNameEn);
      setError('');
    }
  }, [isOpen, initialNameBn, initialNameEn]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bn = nameBn.trim();
    const en = nameEn.trim();
    if (!bn && !en) {
      setError(t.nameRequiredError);
      return;
    }
    onSubmit(bn || en, en || bn);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-modal-title"
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 id="entry-modal-title" className="text-lg font-bold text-slate-900">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeButton}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="entry-name-bn"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              {t.nameBnLabel}
            </label>
            <input
              id="entry-name-bn"
              type="text"
              value={nameBn}
              onChange={(e) => {
                setNameBn(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.nameBnPlaceholder}
              autoFocus={language === 'bn'}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600 focus:border-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="entry-name-en"
              className="block text-sm font-semibold text-slate-700 mb-1.5"
            >
              {t.nameEnLabel}
            </label>
            <input
              id="entry-name-en"
              type="text"
              value={nameEn}
              onChange={(e) => {
                setNameEn(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.nameEnPlaceholder}
              autoFocus={language === 'en'}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600 focus:border-emerald-600"
            />
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">{t.singleNameHint}</p>

          {error && (
            <p className="text-sm font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2 pb-safe">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {t.cancelButton}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              {submitLabel ?? t.addButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ResetConfirmModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  isOpen,
  language,
  onClose,
  onConfirm,
}) => {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
          <RotateCcw className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 id="reset-modal-title" className="text-lg font-bold text-slate-900">
          {t.confirmResetTitle}
        </h3>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">{t.confirmResetBody}</p>

        <div className="flex items-center justify-end gap-2.5 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {t.cancelButton}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
          >
            {t.confirmResetAction}
          </button>
        </div>
      </div>
    </div>
  );
};

interface OfflineWhatsAppModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const OfflineWhatsAppModal: React.FC<OfflineWhatsAppModalProps> = ({
  isOpen,
  language,
  onClose,
}) => {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-modal-message"
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-amber-200 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-4">
          <WifiOff className="w-7 h-7" aria-hidden="true" />
        </div>
        <p
          id="offline-modal-message"
          className="text-base sm:text-lg font-bold text-slate-900 leading-snug"
        >
          {t.offlineModalMessage}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-base font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
        >
          {t.offlineModalOk}
        </button>
      </div>
    </div>
  );
};

interface ListPreviewModalProps {
  isOpen: boolean;
  language: Language;
  compiledText: string;
  onClose: () => void;
}

export const ListPreviewModal: React.FC<ListPreviewModalProps> = ({
  isOpen,
  language,
  compiledText,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    if (!compiledText) return;
    try {
      await navigator.clipboard.writeText(compiledText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-list-title"
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden shrink-0" />

        <div className="flex items-center justify-between gap-3 mb-3 shrink-0">
          <h3 id="preview-list-title" className="text-lg font-bold text-slate-900">
            {t.previewListTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeButton}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto rounded-xl bg-[#F8FAF8] border border-slate-200 p-4 text-sm sm:text-base text-slate-800 whitespace-pre-wrap leading-relaxed">
          {compiledText || (
            <span className="text-slate-500">{t.noItemsInPreview}</span>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-4 pb-safe shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!compiledText}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{t.copiedNotice}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{t.copyListButton}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {t.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
};

interface AdminPinModalProps {
  isOpen: boolean;
  language: Language;
  expectedPin: string;
  onClose: () => void;
  onUnlock: () => void;
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  isOpen,
  language,
  expectedPin,
  onClose,
  onUnlock,
}) => {
  const t = TRANSLATIONS[language];
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPinInput('');
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === expectedPin) {
      onUnlock();
      onClose();
    } else {
      setError(t.adminPinWrongError);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-pin-title"
    >
      <div
        className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
          <Lock className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 id="admin-pin-title" className="text-lg font-bold text-slate-900 mb-3">
          {t.adminPinModalTitle}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="password"
            inputMode="numeric"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              if (error) setError('');
            }}
            placeholder={t.adminPinPlaceholder}
            autoFocus
            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-base tracking-widest text-slate-900 placeholder:tracking-normal placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
          />

          {error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {t.cancelButton}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              {t.adminPinUnlock}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ChangePinModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onSavePin: (newPin: string) => void;
}

export const ChangePinModal: React.FC<ChangePinModalProps> = ({
  isOpen,
  language,
  onClose,
  onSavePin,
}) => {
  const t = TRANSLATIONS[language];
  const [newPin, setNewPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNewPin('');
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPin.trim();
    if (cleaned.length < 4) {
      setError(t.pinMinLengthError);
      return;
    }
    onSavePin(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="change-pin-title"
    >
      <div
        className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
          <KeyRound className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 id="change-pin-title" className="text-lg font-bold text-slate-900 mb-3">
          {t.changePinModalTitle}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="new-admin-pin"
              className="block text-xs font-semibold text-slate-600 mb-1"
            >
              {t.newPinLabel}
            </label>
            <input
              id="new-admin-pin"
              type="password"
              inputMode="numeric"
              value={newPin}
              onChange={(e) => {
                setNewPin(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.newPinPlaceholder}
              autoFocus
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-base tracking-widest text-slate-900 placeholder:tracking-normal placeholder:text-slate-400 focus:outline-2 focus:outline-emerald-600"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {t.cancelButton}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              {t.saveButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface DeveloperInfoModalProps {
  isOpen: boolean;
  language: Language;
  appInfo: AppInfoConfig;
  onClose: () => void;
}

export const DeveloperInfoModal: React.FC<DeveloperInfoModalProps> = ({
  isOpen,
  language,
  appInfo,
  onClose,
}) => {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayDesc = getLocalizedName(appInfo.descBn, appInfo.descEn, language);
  const displayCreditLabel = getLocalizedName(
    appInfo.creditLabelBn,
    appInfo.creditLabelEn,
    language
  );
  const displayDeveloperName = getLocalizedName(
    appInfo.developerNameBn,
    appInfo.developerNameEn,
    language
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="developer-info-title"
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeButton}
          className="absolute top-3 right-3 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex justify-center mt-1 mb-3">
          <AppLogo className="w-16 h-16" />
        </div>

        <h3 id="developer-info-title" className="text-xl font-bold text-slate-900">
          {t.appTitle}
        </h3>

        {displayDesc && (
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            {displayDesc}
          </p>
        )}

        {(displayCreditLabel || displayDeveloperName) && (
          <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200/90 px-4 py-3.5 text-center shadow-2xs">
            {displayCreditLabel && (
              <p className="text-xs font-medium text-emerald-800/75 leading-snug">
                {displayCreditLabel}
              </p>
            )}
            {displayDeveloperName && (
              <p className="mt-1 text-base sm:text-lg font-bold text-emerald-950 leading-snug">
                {displayDeveloperName}
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
        >
          {t.closeButton}
        </button>
      </div>
    </div>
  );
};

interface EditAppInfoModalProps {
  isOpen: boolean;
  language: Language;
  appInfo: AppInfoConfig;
  onClose: () => void;
  onSave: (updated: AppInfoConfig) => void;
}

export const EditAppInfoModal: React.FC<EditAppInfoModalProps> = ({
  isOpen,
  language,
  appInfo,
  onClose,
  onSave,
}) => {
  const t = TRANSLATIONS[language];
  const [descBn, setDescBn] = useState(appInfo.descBn);
  const [descEn, setDescEn] = useState(appInfo.descEn);
  const [creditLabelBn, setCreditLabelBn] = useState(appInfo.creditLabelBn);
  const [creditLabelEn, setCreditLabelEn] = useState(appInfo.creditLabelEn);
  const [developerNameBn, setDeveloperNameBn] = useState(appInfo.developerNameBn);
  const [developerNameEn, setDeveloperNameEn] = useState(appInfo.developerNameEn);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDescBn(appInfo.descBn);
      setDescEn(appInfo.descEn);
      setCreditLabelBn(appInfo.creditLabelBn);
      setCreditLabelEn(appInfo.creditLabelEn);
      setDeveloperNameBn(appInfo.developerNameBn);
      setDeveloperNameEn(appInfo.developerNameEn);
      setError('');
    }
  }, [isOpen, appInfo]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dBn = descBn.trim();
    const dEn = descEn.trim();
    const lBn = creditLabelBn.trim();
    const lEn = creditLabelEn.trim();
    const nBn = developerNameBn.trim();
    const nEn = developerNameEn.trim();

    if ((!dBn && !dEn) || (!nBn && !nEn)) {
      setError(t.appInfoRequiredError);
      return;
    }

    onSave({
      descBn: dBn || dEn,
      descEn: dEn || dBn,
      creditLabelBn: lBn || lEn,
      creditLabelEn: lEn || lBn,
      developerNameBn: nBn || nEn,
      developerNameEn: nEn || nBn,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-app-info-title"
    >
      <div
        className="w-full sm:max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden shrink-0" />

        <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 id="edit-app-info-title" className="text-lg font-bold text-slate-900 truncate">
              {t.editAppInfoTitle}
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

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-3.5 pr-1">
          <div>
            <label
              htmlFor="app-desc-bn"
              className="block text-sm font-semibold text-slate-700 mb-1"
            >
              {t.appDescBnLabel}
            </label>
            <input
              id="app-desc-bn"
              type="text"
              value={descBn}
              onChange={(e) => {
                setDescBn(e.target.value);
                if (error) setError('');
              }}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="app-desc-en"
              className="block text-sm font-semibold text-slate-700 mb-1"
            >
              {t.appDescEnLabel}
            </label>
            <input
              id="app-desc-en"
              type="text"
              value={descEn}
              onChange={(e) => {
                setDescEn(e.target.value);
                if (error) setError('');
              }}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="app-credit-label-bn"
                className="block text-sm font-semibold text-slate-700 mb-1"
              >
                {t.creditLabelBnField}
              </label>
              <input
                id="app-credit-label-bn"
                type="text"
                value={creditLabelBn}
                onChange={(e) => {
                  setCreditLabelBn(e.target.value);
                  if (error) setError('');
                }}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
              />
            </div>

            <div>
              <label
                htmlFor="app-credit-label-en"
                className="block text-sm font-semibold text-slate-700 mb-1"
              >
                {t.creditLabelEnField}
              </label>
              <input
                id="app-credit-label-en"
                type="text"
                value={creditLabelEn}
                onChange={(e) => {
                  setCreditLabelEn(e.target.value);
                  if (error) setError('');
                }}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="app-dev-name-bn"
              className="block text-sm font-semibold text-slate-700 mb-1"
            >
              {t.developerNameBnField}
            </label>
            <input
              id="app-dev-name-bn"
              type="text"
              value={developerNameBn}
              onChange={(e) => {
                setDeveloperNameBn(e.target.value);
                if (error) setError('');
              }}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="app-dev-name-en"
              className="block text-sm font-semibold text-slate-700 mb-1"
            >
              {t.developerNameEnField}
            </label>
            <input
              id="app-dev-name-en"
              type="text"
              value={developerNameEn}
              onChange={(e) => {
                setDeveloperNameEn(e.target.value);
                if (error) setError('');
              }}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm sm:text-base text-slate-900 focus:outline-2 focus:outline-emerald-600"
            />
          </div>

          {error && (
            <p className="text-sm font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2 pb-safe">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {t.cancelButton}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              {t.saveButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
