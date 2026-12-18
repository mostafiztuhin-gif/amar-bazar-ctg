/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { BottomActionBar } from './components/BottomActionBar';
import { CategoryAccordionList } from './components/CategoryAccordionList';
import { Header } from './components/Header';
import {
  AdminPinModal,
  ChangePinModal,
  EditAppInfoModal,
  EntryModal,
  ListPreviewModal,
  OfflineWhatsAppModal,
  ResetConfirmModal,
} from './components/Modals';
import { QuoteBanner } from './components/QuoteBanner';
import { QuoteManagerModal } from './components/QuoteManagerModal';
import { DEFAULT_CATEGORIES } from './data/defaultData';
import { DEFAULT_QUOTES } from './data/defaultQuotes';
import { TRANSLATIONS, getLocalizedName } from './data/translations';
import type {
  AppInfoConfig,
  Category,
  Language,
  MarketItem,
  QuantityUnit,
  QuoteEntry,
  SubItem,
} from './types';
import { compileShoppingListText, countTotalChecked } from './utils/formatList';

const STORAGE_CATEGORIES_KEY = 'amar_bazar_categories_v1';
const STORAGE_LANGUAGE_KEY = 'amar_bazar_language_v1';
const STORAGE_ADMIN_PIN_KEY = 'amar_bazar_admin_pin_v1';
const STORAGE_QUOTES_KEY = 'amar_bazar_quotes_v1';
const STORAGE_APP_INFO_KEY = 'amar_bazar_app_info_v1';
const DEFAULT_ADMIN_PIN = '1234';
const DEFAULT_APP_INFO: AppInfoConfig = {
  descBn: TRANSLATIONS.bn.appOneLineDesc,
  descEn: TRANSLATIONS.en.appOneLineDesc,
  creditLabelBn: TRANSLATIONS.bn.creditLabelDefault,
  creditLabelEn: TRANSLATIONS.en.creditLabelDefault,
  developerNameBn: TRANSLATIONS.bn.developerNameDefault,
  developerNameEn: TRANSLATIONS.en.developerNameDefault,
};

type ModalTarget =
  | { type: 'add-category' }
  | { type: 'add-item'; categoryId: string }
  | { type: 'add-subitem'; categoryId: string; item: MarketItem }
  | { type: 'edit-category'; category: Category }
  | { type: 'edit-item'; categoryId: string; item: MarketItem }
  | { type: 'edit-subitem'; categoryId: string; itemId: string; subItem: SubItem }
  | null;

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Migrate legacy dropdown quantity state if present in localStorage
function normalizeEntry<
  T extends { hasQuantity?: boolean; quantityAmount?: string; quantityUnit?: QuantityUnit | '' }
>(entry: T & { quantity?: string; customQuantity?: string }): T {
  if (typeof entry.hasQuantity === 'boolean') {
    return entry;
  }
  const legacyQty = entry.quantity;
  if (!legacyQty) {
    return {
      ...entry,
      hasQuantity: false,
      quantityAmount: '',
      quantityUnit: '',
    };
  }
  if (legacyQty === 'custom') {
    return {
      ...entry,
      hasQuantity: true,
      quantityAmount: entry.customQuantity ?? '',
      quantityUnit: '',
    };
  }
  const legacyMap: Record<string, { amount: string; unit: QuantityUnit }> = {
    '100g': { amount: '100', unit: 'g' },
    '250g': { amount: '250', unit: 'g' },
    '500g': { amount: '500', unit: 'g' },
    '1kg': { amount: '1', unit: 'kg' },
    '2kg': { amount: '2', unit: 'kg' },
    '5kg': { amount: '5', unit: 'kg' },
    '1pc': { amount: '1', unit: 'pc' },
    '2pcs': { amount: '2', unit: 'pc' },
    '5pcs': { amount: '5', unit: 'pc' },
    '1dozen': { amount: '1', unit: 'dozen' },
    '1liter': { amount: '1', unit: 'L' },
    '2liters': { amount: '2', unit: 'L' },
  };
  const mapped = legacyMap[legacyQty];
  return {
    ...entry,
    hasQuantity: true,
    quantityAmount: mapped ? mapped.amount : '',
    quantityUnit: mapped ? mapped.unit : '',
  };
}

function loadInitialCategories(): Category[] {
  try {
    const raw = localStorage.getItem(STORAGE_CATEGORIES_KEY);
    if (!raw) return DEFAULT_CATEGORIES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((cat: Category) => ({
        ...cat,
        items: Array.isArray(cat.items)
          ? cat.items.map((item) => ({
              ...normalizeEntry(item),
              subItems: Array.isArray(item.subItems)
                ? item.subItems.map((sub) => normalizeEntry(sub))
                : [],
            }))
          : [],
      }));
    }
  } catch {
    // Fallback to defaults if localStorage is unavailable or corrupted
  }
  return DEFAULT_CATEGORIES;
}

function loadInitialLanguage(): Language {
  try {
    const raw = localStorage.getItem(STORAGE_LANGUAGE_KEY);
    if (raw === 'bn' || raw === 'en') return raw;
  } catch {
    // Ignore storage read error
  }
  return 'bn';
}

function loadInitialAdminPin(): string {
  try {
    const raw = localStorage.getItem(STORAGE_ADMIN_PIN_KEY);
    if (raw && raw.trim().length >= 4) return raw.trim();
  } catch {
    // Ignore storage read error
  }
  return DEFAULT_ADMIN_PIN;
}

function loadInitialQuotes(): QuoteEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_QUOTES_KEY);
    if (!raw) return DEFAULT_QUOTES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to defaults if localStorage is unavailable or corrupted
  }
  return DEFAULT_QUOTES;
}

function splitLegacyCredit(
  legacyCredit: unknown,
  defaultLabel: string,
  defaultName: string
): { label: string; name: string } {
  if (typeof legacyCredit !== 'string' || !legacyCredit.trim()) {
    return { label: defaultLabel, name: defaultName };
  }
  const idx = legacyCredit.indexOf(':');
  if (idx !== -1) {
    const label = legacyCredit.slice(0, idx).trim();
    const name = legacyCredit.slice(idx + 1).trim();
    return {
      label: label || defaultLabel,
      name: name || defaultName,
    };
  }
  return { label: defaultLabel, name: legacyCredit.trim() };
}

function loadInitialAppInfo(): AppInfoConfig {
  try {
    const raw = localStorage.getItem(STORAGE_APP_INFO_KEY);
    if (!raw) return DEFAULT_APP_INFO;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const legacyBn = splitLegacyCredit(
        parsed.creditBn,
        DEFAULT_APP_INFO.creditLabelBn,
        DEFAULT_APP_INFO.developerNameBn
      );
      const legacyEn = splitLegacyCredit(
        parsed.creditEn,
        DEFAULT_APP_INFO.creditLabelEn,
        DEFAULT_APP_INFO.developerNameEn
      );

      return {
        descBn:
          typeof parsed.descBn === 'string' && parsed.descBn.trim()
            ? parsed.descBn
            : DEFAULT_APP_INFO.descBn,
        descEn:
          typeof parsed.descEn === 'string' && parsed.descEn.trim()
            ? parsed.descEn
            : DEFAULT_APP_INFO.descEn,
        creditLabelBn:
          typeof parsed.creditLabelBn === 'string'
            ? parsed.creditLabelBn
            : legacyBn.label,
        creditLabelEn:
          typeof parsed.creditLabelEn === 'string'
            ? parsed.creditLabelEn
            : legacyEn.label,
        developerNameBn:
          typeof parsed.developerNameBn === 'string' && parsed.developerNameBn.trim()
            ? parsed.developerNameBn
            : legacyBn.name,
        developerNameEn:
          typeof parsed.developerNameEn === 'string' && parsed.developerNameEn.trim()
            ? parsed.developerNameEn
            : legacyEn.name,
      };
    }
  } catch {
    // Fallback to defaults if localStorage is unavailable or corrupted
  }
  return DEFAULT_APP_INFO;
}

export default function App() {
  const [categories, setCategories] = useState<Category[]>(loadInitialCategories);
  const [language, setLanguage] = useState<Language>(loadInitialLanguage);
  const [adminPin, setAdminPin] = useState<string>(loadInitialAdminPin);
  const [quotes, setQuotes] = useState<QuoteEntry[]>(loadInitialQuotes);
  const [appInfo, setAppInfo] = useState<AppInfoConfig>(loadInitialAppInfo);
  const [activeQuoteId] = useState<string>(() => {
    const initial = loadInitialQuotes();
    if (initial.length === 0) return '';
    return initial[Math.floor(Math.random() * initial.length)].id;
  });
  const [isAdminMode, setIsAdminMode] = useState(false);

  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showAdminPinModal, setShowAdminPinModal] = useState(false);
  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [showManageQuotesModal, setShowManageQuotesModal] = useState(false);
  const [showEditAppInfoModal, setShowEditAppInfoModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  // Persist categories in localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CATEGORIES_KEY, JSON.stringify(categories));
    } catch {
      // Ignore quota/private-mode storage errors
    }
  }, [categories]);

  // Persist quotes in localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(quotes));
    } catch {
      // Ignore quota/private-mode storage errors
    }
  }, [quotes]);

  // Persist language preference & sync html lang + document title
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.appTitle;
    try {
      localStorage.setItem(STORAGE_LANGUAGE_KEY, language);
    } catch {
      // Ignore storage error
    }
  }, [language, t.appTitle]);

  // Persist Admin PIN in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ADMIN_PIN_KEY, adminPin);
    } catch {
      // Ignore storage error
    }
  }, [adminPin]);

  // Persist customized App Info in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APP_INFO_KEY, JSON.stringify(appInfo));
    } catch {
      // Ignore storage error
    }
  }, [appInfo]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const totalSelected = useMemo(() => countTotalChecked(categories), [categories]);

  const compiledText = useMemo(
    () => compileShoppingListText(categories, language),
    [categories, language]
  );

  // Item & Sub-item state handlers
  const handleToggleItem = (categoryId: string, itemId: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId ? item : { ...item, checked: !item.checked }
              ),
            }
      )
    );
  };

  const handleSetItemHasQuantity = (
    categoryId: string,
    itemId: string,
    hasQuantity: boolean
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      hasQuantity,
                      checked: hasQuantity ? true : item.checked,
                    }
              ),
            }
      )
    );
  };

  const handleChangeItemAmount = (categoryId: string, itemId: string, amount: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      quantityAmount: amount,
                      checked: amount.trim() ? true : item.checked,
                    }
              ),
            }
      )
    );
  };

  const handleSelectItemUnit = (
    categoryId: string,
    itemId: string,
    unit: QuantityUnit
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      quantityUnit: unit,
                      checked: true,
                    }
              ),
            }
      )
    );
  };

  const handleToggleSubItem = (categoryId: string, itemId: string, subItemId: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      subItems: item.subItems.map((sub) =>
                        sub.id !== subItemId ? sub : { ...sub, checked: !sub.checked }
                      ),
                    }
              ),
            }
      )
    );
  };

  const handleSetSubItemHasQuantity = (
    categoryId: string,
    itemId: string,
    subItemId: string,
    hasQuantity: boolean
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      subItems: item.subItems.map((sub) =>
                        sub.id !== subItemId
                          ? sub
                          : {
                              ...sub,
                              hasQuantity,
                              checked: hasQuantity ? true : sub.checked,
                            }
                      ),
                    }
              ),
            }
      )
    );
  };

  const handleChangeSubItemAmount = (
    categoryId: string,
    itemId: string,
    subItemId: string,
    amount: string
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      subItems: item.subItems.map((sub) =>
                        sub.id !== subItemId
                          ? sub
                          : {
                              ...sub,
                              quantityAmount: amount,
                              checked: amount.trim() ? true : sub.checked,
                            }
                      ),
                    }
              ),
            }
      )
    );
  };

  const handleSelectSubItemUnit = (
    categoryId: string,
    itemId: string,
    subItemId: string,
    unit: QuantityUnit
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      subItems: item.subItems.map((sub) =>
                        sub.id !== subItemId
                          ? sub
                          : {
                              ...sub,
                              quantityUnit: unit,
                              checked: true,
                            }
                      ),
                    }
              ),
            }
      )
    );
  };

  // Add & Admin Rename Modal Submit
  const handleEntryModalSubmit = (nameBn: string, nameEn: string) => {
    if (!modalTarget) return;

    if (modalTarget.type === 'add-category') {
      const newCategory: Category = {
        id: createId('cat'),
        nameBn,
        nameEn,
        iconKey: 'custom',
        items: [],
        isCustom: true,
      };
      setCategories((prev) => [...prev, newCategory]);
    } else if (modalTarget.type === 'add-item') {
      const newItem: MarketItem = {
        id: createId('item'),
        nameBn,
        nameEn,
        checked: false,
        hasQuantity: false,
        quantityAmount: '',
        quantityUnit: '',
        subItems: [],
        isCustom: true,
      };
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id !== modalTarget.categoryId
            ? cat
            : { ...cat, items: [...cat.items, newItem] }
        )
      );
    } else if (modalTarget.type === 'add-subitem') {
      const newSubItem: SubItem = {
        id: createId('sub'),
        nameBn,
        nameEn,
        checked: false,
        hasQuantity: false,
        quantityAmount: '',
        quantityUnit: '',
        isCustom: true,
      };
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id !== modalTarget.categoryId
            ? cat
            : {
                ...cat,
                items: cat.items.map((item) =>
                  item.id !== modalTarget.item.id
                    ? item
                    : {
                        ...item,
                        checked: false,
                        subItems: [...item.subItems, newSubItem],
                      }
                ),
              }
        )
      );
    } else if (modalTarget.type === 'edit-category') {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id !== modalTarget.category.id ? cat : { ...cat, nameBn, nameEn }
        )
      );
    } else if (modalTarget.type === 'edit-item') {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id !== modalTarget.categoryId
            ? cat
            : {
                ...cat,
                items: cat.items.map((item) =>
                  item.id !== modalTarget.item.id ? item : { ...item, nameBn, nameEn }
                ),
              }
        )
      );
    } else if (modalTarget.type === 'edit-subitem') {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id !== modalTarget.categoryId
            ? cat
            : {
                ...cat,
                items: cat.items.map((item) =>
                  item.id !== modalTarget.itemId
                    ? item
                    : {
                        ...item,
                        subItems: item.subItems.map((sub) =>
                          sub.id !== modalTarget.subItem.id
                            ? sub
                            : { ...sub, nameBn, nameEn }
                        ),
                      }
                ),
              }
        )
      );
    }
  };

  // Admin Delete handlers (works on any category, item, or sub-item)
  const handleDeleteCategory = (categoryId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
  };

  const handleDeleteItem = (categoryId: string, itemId: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : { ...cat, items: cat.items.filter((i) => i.id !== itemId) }
      )
    );
  };

  const handleDeleteSubItem = (
    categoryId: string,
    itemId: string,
    subItemId: string
  ) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id !== itemId
                  ? item
                  : {
                      ...item,
                      subItems: item.subItems.filter((s) => s.id !== subItemId),
                    }
              ),
            }
      )
    );
  };

  // Reset all checkboxes & quantities
  const handleResetConfirm = () => {
    setCategories((prev) =>
      prev.map((cat) => ({
        ...cat,
        items: cat.items.map((item) => ({
          ...item,
          checked: false,
          hasQuantity: false,
          quantityAmount: '',
          quantityUnit: '',
          subItems: item.subItems.map((sub) => ({
            ...sub,
            checked: false,
            hasQuantity: false,
            quantityAmount: '',
            quantityUnit: '',
          })),
        })),
      }))
    );
  };

  // Sharing Actions
  const handleShareWhatsApp = () => {
    if (totalSelected === 0) {
      showToast(t.selectAtLeastOne);
      return;
    }
    if (!navigator.onLine) {
      setShowOfflineModal(true);
      return;
    }
    const url = `https://wa.me/?text=${encodeURIComponent(compiledText)}`;
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleShareSMS = () => {
    if (totalSelected === 0) {
      showToast(t.selectAtLeastOne);
      return;
    }
    const smsUrl = `sms:?body=${encodeURIComponent(compiledText)}`;
    window.location.href = smsUrl;
  };

  const entryModalConfig = useMemo(() => {
    if (!modalTarget) {
      return { title: '', initialNameBn: '', initialNameEn: '', submitLabel: undefined };
    }
    switch (modalTarget.type) {
      case 'add-category':
        return {
          title: t.addCategoryTitle,
          initialNameBn: '',
          initialNameEn: '',
          submitLabel: t.addButton,
        };
      case 'add-item':
        return {
          title: t.addItemTitle,
          initialNameBn: '',
          initialNameEn: '',
          submitLabel: t.addButton,
        };
      case 'add-subitem': {
        const parentName = getLocalizedName(
          modalTarget.item.nameBn,
          modalTarget.item.nameEn,
          language
        );
        return {
          title: t.addSubItemTitle(parentName),
          initialNameBn: '',
          initialNameEn: '',
          submitLabel: t.addButton,
        };
      }
      case 'edit-category':
        return {
          title: t.editCategoryTitle,
          initialNameBn: modalTarget.category.nameBn,
          initialNameEn: modalTarget.category.nameEn,
          submitLabel: t.saveButton,
        };
      case 'edit-item':
        return {
          title: t.editItemTitle,
          initialNameBn: modalTarget.item.nameBn,
          initialNameEn: modalTarget.item.nameEn,
          submitLabel: t.saveButton,
        };
      case 'edit-subitem':
        return {
          title: t.editSubItemTitle,
          initialNameBn: modalTarget.subItem.nameBn,
          initialNameEn: modalTarget.subItem.nameEn,
          submitLabel: t.saveButton,
        };
    }
  }, [modalTarget, t, language]);

  const currentQuote = useMemo(() => {
    if (quotes.length === 0) return null;
    return quotes.find((q) => q.id === activeQuoteId) ?? quotes[0];
  }, [quotes, activeQuoteId]);

  const handleAddQuote = (data: Omit<QuoteEntry, 'id'>) => {
    const newQuote: QuoteEntry = {
      id: createId('quote'),
      ...data,
    };
    setQuotes((prev) => [...prev, newQuote]);
  };

  const handleUpdateQuote = (updated: QuoteEntry) => {
    setQuotes((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
  };

  const handleDeleteQuote = (quoteId: string) => {
    setQuotes((prev) => prev.filter((q) => q.id !== quoteId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF8] text-slate-900">
      <div className="sticky top-0 z-50 shadow-xs">
        <QuoteBanner quote={currentQuote} language={language} />

        <Header
          language={language}
          appInfo={appInfo}
          onToggleLanguage={setLanguage}
          onRequestReset={() => setShowResetModal(true)}
          hasAnySelected={totalSelected > 0}
          isAdminMode={isAdminMode}
          onSecretAdminTrigger={() => setShowAdminPinModal(true)}
          onOpenManageQuotes={() => setShowManageQuotesModal(true)}
          onOpenEditAppInfo={() => setShowEditAppInfoModal(true)}
          onOpenChangePin={() => setShowChangePinModal(true)}
          onExitAdmin={() => setIsAdminMode(false)}
        />
      </div>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-32">
        <CategoryAccordionList
          categories={categories}
          language={language}
          isAdminMode={isAdminMode}
          onToggleItem={handleToggleItem}
          onSetItemHasQuantity={handleSetItemHasQuantity}
          onChangeItemAmount={handleChangeItemAmount}
          onSelectItemUnit={handleSelectItemUnit}
          onToggleSubItem={handleToggleSubItem}
          onSetSubItemHasQuantity={handleSetSubItemHasQuantity}
          onChangeSubItemAmount={handleChangeSubItemAmount}
          onSelectSubItemUnit={handleSelectSubItemUnit}
          onOpenAddCategory={() => setModalTarget({ type: 'add-category' })}
          onOpenAddItem={(catId) => setModalTarget({ type: 'add-item', categoryId: catId })}
          onOpenAddSubItem={(catId, item) =>
            setModalTarget({ type: 'add-subitem', categoryId: catId, item })
          }
          onOpenEditCategory={(category) =>
            setModalTarget({ type: 'edit-category', category })
          }
          onOpenEditItem={(categoryId, item) =>
            setModalTarget({ type: 'edit-item', categoryId, item })
          }
          onOpenEditSubItem={(categoryId, itemId, subItem) =>
            setModalTarget({ type: 'edit-subitem', categoryId, itemId, subItem })
          }
          onDeleteCategory={handleDeleteCategory}
          onDeleteItem={handleDeleteItem}
          onDeleteSubItem={handleDeleteSubItem}
        />
      </main>

      {/* Transient Toast Notice */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Sticky Bottom Action Bar */}
      <BottomActionBar
        language={language}
        selectedCount={totalSelected}
        onOpenPreview={() => setShowPreviewModal(true)}
        onShareWhatsApp={handleShareWhatsApp}
        onShareSMS={handleShareSMS}
      />

      {/* Modals */}
      <EntryModal
        isOpen={modalTarget !== null}
        title={entryModalConfig.title}
        language={language}
        initialNameBn={entryModalConfig.initialNameBn}
        initialNameEn={entryModalConfig.initialNameEn}
        submitLabel={entryModalConfig.submitLabel}
        onClose={() => setModalTarget(null)}
        onSubmit={handleEntryModalSubmit}
      />

      <ResetConfirmModal
        isOpen={showResetModal}
        language={language}
        onClose={() => setShowResetModal(false)}
        onConfirm={handleResetConfirm}
      />

      <OfflineWhatsAppModal
        isOpen={showOfflineModal}
        language={language}
        onClose={() => setShowOfflineModal(false)}
      />

      <ListPreviewModal
        isOpen={showPreviewModal}
        language={language}
        compiledText={compiledText}
        onClose={() => setShowPreviewModal(false)}
      />

      <AdminPinModal
        isOpen={showAdminPinModal}
        language={language}
        expectedPin={adminPin}
        onClose={() => setShowAdminPinModal(false)}
        onUnlock={() => setIsAdminMode(true)}
      />

      <ChangePinModal
        isOpen={showChangePinModal}
        language={language}
        onClose={() => setShowChangePinModal(false)}
        onSavePin={(newPin) => {
          setAdminPin(newPin);
          showToast(t.pinUpdatedToast);
        }}
      />

      <QuoteManagerModal
        isOpen={showManageQuotesModal}
        language={language}
        quotes={quotes}
        onClose={() => setShowManageQuotesModal(false)}
        onAddQuote={handleAddQuote}
        onUpdateQuote={handleUpdateQuote}
        onDeleteQuote={handleDeleteQuote}
      />

      <EditAppInfoModal
        isOpen={showEditAppInfoModal}
        language={language}
        appInfo={appInfo}
        onClose={() => setShowEditAppInfoModal(false)}
        onSave={(updated) => {
          setAppInfo(updated);
          showToast(t.appInfoUpdatedToast);
        }}
      />
    </div>
  );
}
