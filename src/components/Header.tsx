import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Download,
  Info,
  KeyRound,
  LogOut,
  RotateCcw,
  Share,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import type { AppInfoConfig, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AppLogo } from './AppLogo';
import { DeveloperInfoModal } from './Modals';

interface HeaderProps {
  language: Language;
  appInfo: AppInfoConfig;
  onToggleLanguage: (lang: Language) => void;
  onRequestReset: () => void;
  hasAnySelected: boolean;
  isAdminMode: boolean;
  onSecretAdminTrigger: () => void;
  onOpenManageQuotes: () => void;
  onOpenEditAppInfo: () => void;
  onOpenChangePin: () => void;
  onExitAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  appInfo,
  onToggleLanguage,
  onRequestReset,
  hasAnySelected,
  isAdminMode,
  onSecretAdminTrigger,
  onOpenManageQuotes,
  onOpenEditAppInfo,
  onOpenChangePin,
  onExitAdmin,
}) => {
  const t = TRANSLATIONS[language];
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const logoTapsRef = useRef<number[]>([]);

  const handleLogoTap = () => {
    const now = Date.now();
    const recent = logoTapsRef.current.filter((ts) => now - ts <= 2500);
    recent.push(now);
    logoTapsRef.current = recent;

    if (recent.length >= 5) {
      logoTapsRef.current = [];
      if (!isAdminMode) {
        onSecretAdminTrigger();
      }
    }
  };

  return (
    <>
      <header className="bg-white border-b border-slate-200/90">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2.5">
          {/* Round Logo (5-tap secret Admin trigger) & Dynamic App Title */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleLogoTap}
              aria-label={t.appTitle}
              className="rounded-full shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600 active:scale-95 transition-transform"
            >
              <AppLogo className="w-9 h-9 sm:w-11 sm:h-11" />
            </button>
            <div className="min-w-0">
              <h1 className="text-[15px] sm:text-xl font-bold text-slate-900 leading-tight whitespace-nowrap truncate">
                {t.appTitle}
              </h1>
              {!isOnline && (
                <p className="text-[11px] sm:text-xs text-amber-700 font-medium flex items-center gap-1 mt-0.5">
                  <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{t.offlineBadge}</span>
                </p>
              )}
            </div>
          </div>

          {/* Right Controls: Install (if available), Language Toggle, Reset, Info */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={install}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.installApp}</span>
              </button>
            )}

            {!isInstalled && !isInstallable && isIOS && (
              <button
                type="button"
                onClick={() => setShowIOSGuide(true)}
                className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[44px] px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={t.installOnIOS}
                aria-label={t.installOnIOS}
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.installOnIOS}</span>
              </button>
            )}

            {/* Segmented Language Toggle */}
            <div
              className="inline-flex items-center p-0.5 sm:p-1 rounded-xl bg-slate-100 border border-slate-200/80"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('bn')}
                className={`min-h-[32px] sm:min-h-[36px] px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'bn'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`min-h-[32px] sm:min-h-[36px] px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>

            {/* Reset Button */}
            <button
              type="button"
              onClick={onRequestReset}
              aria-label={t.resetButton}
              className={`inline-flex items-center gap-1 sm:gap-1.5 min-h-[36px] sm:min-h-[44px] px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hasAnySelected
                  ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>{t.resetButton}</span>
            </button>

            {/* Circular Info Button */}
            <button
              type="button"
              onClick={() => setShowInfoModal(true)}
              aria-label={t.infoButtonLabel}
              title={t.infoButtonLabel}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Info className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Admin Mode Bar (visible only when unlocked via PIN) */}
        {isAdminMode && (
          <div className="bg-amber-50 border-t border-amber-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-900">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span>{t.adminModeLabel}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenEditAppInfo}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.editAppInfoButton}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenManageQuotes}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.manageQuotesButton}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenChangePin}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.changePinButton}</span>
                </button>

                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-800 text-white text-xs font-semibold hover:bg-amber-900 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.exitAdminButton}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-emerald-700 mb-3">
              <Share className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">{t.iosInstallTitle}</h2>
            </div>
            <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
              <p>{t.iosInstallStep1}</p>
              <p>{t.iosInstallStep2}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              {t.closeButton}
            </button>
          </div>
        </div>
      )}
      {/* Developer Info Modal */}
      <DeveloperInfoModal
        isOpen={showInfoModal}
        language={language}
        appInfo={appInfo}
        onClose={() => setShowInfoModal(false)}
      />
    </>
  );
};
