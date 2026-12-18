import React, { useState } from 'react';
import {
  Apple,
  Carrot,
  Check,
  ChevronDown,
  Fish,
  FolderPlus,
  Package,
  Pencil,
  Plus,
  ShoppingBasket,
  Sprout,
  Trash2,
} from 'lucide-react';
import { TRANSLATIONS, formatNumber, getLocalizedName } from '../data/translations';
import type {
  Category,
  CategoryIconKey,
  Language,
  MarketItem,
  QuantityUnit,
  SubItem,
} from '../types';
import { countCategoryChecked } from '../utils/formatList';
import { QuantityEditorPanel, QuantityToggle } from './QuantityControl';

interface CategoryAccordionListProps {
  categories: Category[];
  language: Language;
  isAdminMode: boolean;
  onToggleItem: (categoryId: string, itemId: string) => void;
  onSetItemHasQuantity: (categoryId: string, itemId: string, hasQuantity: boolean) => void;
  onChangeItemAmount: (categoryId: string, itemId: string, amount: string) => void;
  onSelectItemUnit: (categoryId: string, itemId: string, unit: QuantityUnit) => void;
  onToggleSubItem: (categoryId: string, itemId: string, subItemId: string) => void;
  onSetSubItemHasQuantity: (
    categoryId: string,
    itemId: string,
    subItemId: string,
    hasQuantity: boolean
  ) => void;
  onChangeSubItemAmount: (
    categoryId: string,
    itemId: string,
    subItemId: string,
    amount: string
  ) => void;
  onSelectSubItemUnit: (
    categoryId: string,
    itemId: string,
    subItemId: string,
    unit: QuantityUnit
  ) => void;
  onOpenAddCategory: () => void;
  onOpenAddItem: (categoryId: string) => void;
  onOpenAddSubItem: (categoryId: string, item: MarketItem) => void;
  onOpenEditCategory: (category: Category) => void;
  onOpenEditItem: (categoryId: string, item: MarketItem) => void;
  onOpenEditSubItem: (categoryId: string, itemId: string, subItem: SubItem) => void;
  onDeleteCategory: (categoryId: string) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
  onDeleteSubItem: (categoryId: string, itemId: string, subItemId: string) => void;
}

export function renderCategoryIcon(iconKey: CategoryIconKey, className = 'w-5 h-5') {
  switch (iconKey) {
    case 'fish-meat':
      return <Fish className={className} aria-hidden="true" />;
    case 'groceries':
      return <ShoppingBasket className={className} aria-hidden="true" />;
    case 'vegetables':
      return <Carrot className={className} aria-hidden="true" />;
    case 'fruits':
      return <Apple className={className} aria-hidden="true" />;
    case 'spices':
      return <Sprout className={className} aria-hidden="true" />;
    default:
      return <Package className={className} aria-hidden="true" />;
  }
}

export const CategoryAccordionList: React.FC<CategoryAccordionListProps> = ({
  categories,
  language,
  isAdminMode,
  onToggleItem,
  onSetItemHasQuantity,
  onChangeItemAmount,
  onSelectItemUnit,
  onToggleSubItem,
  onSetSubItemHasQuantity,
  onChangeSubItemAmount,
  onSelectSubItemUnit,
  onOpenAddCategory,
  onOpenAddItem,
  onOpenAddSubItem,
  onOpenEditCategory,
  onOpenEditItem,
  onOpenEditSubItem,
  onDeleteCategory,
  onDeleteItem,
  onDeleteSubItem,
}) => {
  const t = TRANSLATIONS[language];
  const [expandedCategoryIds, setExpandedCategoryIds] = useState<Record<string, boolean>>({});
  const [expandedItemIds, setExpandedItemIds] = useState<Record<string, boolean>>({});

  const toggleCategory = (categoryId: string) => {
    setExpandedCategoryIds((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleItem = (itemId: string) => {
    setExpandedItemIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  return (
    <section aria-label={t.categoriesHeading} className="space-y-3.5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          {t.categoriesHeading}
        </h2>
        <span className="text-xs text-slate-500 tabular-nums">
          {formatNumber(categories.length, language)}
        </span>
      </div>

      <div className="space-y-3">
        {categories.map((category) => {
          const categoryName = getLocalizedName(category.nameBn, category.nameEn, language);
          const itemCount = category.items.length;
          const checkedCount = countCategoryChecked(category);
          const isCatExpanded = !!expandedCategoryIds[category.id];

          return (
            <div
              key={category.id}
              className={`rounded-2xl border bg-white overflow-hidden transition-colors ${
                isCatExpanded ? 'border-emerald-500/80 shadow-xs' : 'border-slate-200'
              }`}
            >
              {/* Accordion Category Header */}
              <div
                className={`flex items-center justify-between gap-2 px-3 sm:px-4 py-2 transition-colors ${
                  isCatExpanded ? 'bg-emerald-50/50 border-b border-emerald-100' : 'hover:bg-slate-50/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isCatExpanded}
                  className="flex-1 flex items-center gap-3.5 py-1.5 text-left min-h-[60px] cursor-pointer min-w-0"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isCatExpanded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {renderCategoryIcon(category.iconKey, 'w-5 h-5')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-base sm:text-lg font-bold text-slate-900 truncate">
                      {categoryName}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5 tabular-nums">
                      <span>
                        {formatNumber(itemCount, language)} {t.itemsWord}
                      </span>
                      {checkedCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-700">
                            {formatNumber(checkedCount, language)} {t.selectedWord}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isCatExpanded ? 'rotate-180 text-emerald-700' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Admin Edit & Delete Category Controls */}
                {isAdminMode && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenEditCategory(category)}
                      aria-label={`${t.editButton} ${categoryName}`}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-amber-700 hover:bg-amber-100/80 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCategory(category.id)}
                      aria-label={`${t.deleteButton} ${categoryName}`}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {/* Expanded Items List inside Category */}
              {isCatExpanded && (
                <div className="divide-y divide-slate-100">
                  {category.items.length === 0 ? (
                    <div className="p-6 text-center bg-white">
                      <p className="text-sm font-semibold text-slate-700">{t.noItemsYet}</p>
                      <p className="text-xs text-slate-500 mt-1">{t.addFirstItemHint}</p>
                    </div>
                  ) : (
                    category.items.map((item) => {
                      const itemName = getLocalizedName(item.nameBn, item.nameEn, language);
                      const hasSubItems = item.subItems.length > 0;
                      const isItemExpanded = !!expandedItemIds[item.id];
                      const selectedSubCount = item.subItems.filter((s) => s.checked).length;

                      if (hasSubItems) {
                        return (
                          <div key={item.id} className="bg-white">
                            {/* Parent Item Accordion Header */}
                            <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2">
                              <button
                                type="button"
                                onClick={() => toggleItem(item.id)}
                                aria-expanded={isItemExpanded}
                                className="flex-1 flex items-center justify-between gap-3 min-h-[48px] text-left cursor-pointer rounded-xl px-1.5 py-1 hover:bg-slate-50 transition-colors min-w-0"
                              >
                                <div className="min-w-0">
                                  <div className="text-base font-semibold text-slate-900 truncate">
                                    {itemName}
                                  </div>
                                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5 tabular-nums">
                                    <span>
                                      {formatNumber(item.subItems.length, language)} {t.varietiesWord}
                                    </span>
                                    {selectedSubCount > 0 && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-semibold text-emerald-700">
                                          {formatNumber(selectedSubCount, language)} {t.selectedWord}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>

                                <ChevronDown
                                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                                    isItemExpanded ? 'rotate-180 text-emerald-700' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>

                              {/* Admin Edit & Delete Parent Item */}
                              {isAdminMode && (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => onOpenEditItem(category.id, item)}
                                    aria-label={`${t.editButton} ${itemName}`}
                                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-amber-700 hover:bg-amber-100/80 transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onDeleteItem(category.id, item.id)}
                                    aria-label={`${t.deleteButton} ${itemName}`}
                                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* Expanded Sub-items */}
                            {isItemExpanded && (
                              <div className="bg-[#F8FAF8] border-t border-slate-100 divide-y divide-slate-200/60">
                                {item.subItems.map((sub) => {
                                  const subName = getLocalizedName(sub.nameBn, sub.nameEn, language);
                                  const subHasQty = !!sub.hasQuantity;

                                  return (
                                    <div
                                      key={sub.id}
                                      className={`pl-4 sm:pl-6 pr-3 sm:pr-4 py-2.5 transition-colors ${
                                        sub.checked ? 'bg-emerald-50/70' : ''
                                      }`}
                                    >
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        {/* Checkbox + Label */}
                                        <button
                                          type="button"
                                          role="checkbox"
                                          aria-checked={sub.checked}
                                          onClick={() =>
                                            onToggleSubItem(category.id, item.id, sub.id)
                                          }
                                          className="flex-1 flex items-center gap-3 min-h-[44px] text-left cursor-pointer min-w-[140px] py-1"
                                        >
                                          <span
                                            className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                                              sub.checked
                                                ? 'bg-emerald-700 border-emerald-700 text-white'
                                                : 'bg-white border-slate-300 text-transparent'
                                            }`}
                                          >
                                            <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                                          </span>
                                          <span
                                            className={`text-[15px] font-medium leading-snug break-words ${
                                              sub.checked
                                                ? 'text-emerald-950 font-semibold'
                                                : 'text-slate-800'
                                            }`}
                                          >
                                            {subName}
                                          </span>
                                        </button>

                                        {/* Quantity Toggle + Admin Controls */}
                                        <div className="flex items-center gap-1.5 shrink-0">
                                          <QuantityToggle
                                            hasQuantity={subHasQty}
                                            language={language}
                                            itemName={subName}
                                            onSetHasQuantity={(hasQty) =>
                                              onSetSubItemHasQuantity(
                                                category.id,
                                                item.id,
                                                sub.id,
                                                hasQty
                                              )
                                            }
                                          />

                                          {isAdminMode && (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  onOpenEditSubItem(category.id, item.id, sub)
                                                }
                                                aria-label={`${t.editButton} ${subName}`}
                                                className="min-w-[40px] min-h-[44px] flex items-center justify-center rounded-xl text-amber-700 hover:bg-amber-100/80 transition-colors cursor-pointer"
                                              >
                                                <Pencil className="w-4 h-4" aria-hidden="true" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  onDeleteSubItem(category.id, item.id, sub.id)
                                                }
                                                aria-label={`${t.deleteButton} ${subName}`}
                                                className="min-w-[40px] min-h-[44px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                              >
                                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </div>

                                      {/* Inline Quantity Amount & Unit Chips */}
                                      {subHasQty && (
                                        <div className="pl-0 sm:pl-9">
                                          <QuantityEditorPanel
                                            amount={sub.quantityAmount ?? ''}
                                            unit={sub.quantityUnit ?? ''}
                                            language={language}
                                            itemName={subName}
                                            onChangeAmount={(amt) =>
                                              onChangeSubItemAmount(
                                                category.id,
                                                item.id,
                                                sub.id,
                                                amt
                                              )
                                            }
                                            onSelectUnit={(unit) =>
                                              onSelectSubItemUnit(
                                                category.id,
                                                item.id,
                                                sub.id,
                                                unit
                                              )
                                            }
                                          />
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}

                                {/* + Add Sub-item */}
                                <div className="pl-4 sm:pl-6 pr-3 sm:pr-4 py-2">
                                  <button
                                    type="button"
                                    onClick={() => onOpenAddSubItem(category.id, item)}
                                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    <span>{t.addSubItemButton.replace(/^\+\s*/, '')}</span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      }

                      // Standalone Item (no sub-items yet)
                      const itemHasQty = !!item.hasQuantity;
                      return (
                        <div
                          key={item.id}
                          className={`px-3 sm:px-4 py-2.5 transition-colors ${
                            item.checked ? 'bg-emerald-50/60' : 'bg-white'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            {/* Checkbox + Name */}
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={item.checked}
                              onClick={() => onToggleItem(category.id, item.id)}
                              className="flex-1 flex items-center gap-3 min-h-[44px] text-left cursor-pointer min-w-[140px] py-1"
                            >
                              <span
                                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                                  item.checked
                                    ? 'bg-emerald-700 border-emerald-700 text-white'
                                    : 'bg-white border-slate-300 text-transparent'
                                }`}
                              >
                                <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                              </span>
                              <span
                                className={`text-base font-medium leading-snug break-words ${
                                  item.checked ? 'text-emerald-950 font-semibold' : 'text-slate-900'
                                }`}
                              >
                                {itemName}
                              </span>
                            </button>

                            {/* Quantity Toggle + Admin Controls */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              <QuantityToggle
                                hasQuantity={itemHasQty}
                                language={language}
                                itemName={itemName}
                                onSetHasQuantity={(hasQty) =>
                                  onSetItemHasQuantity(category.id, item.id, hasQty)
                                }
                              />

                              {isAdminMode && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => onOpenEditItem(category.id, item)}
                                    aria-label={`${t.editButton} ${itemName}`}
                                    className="min-w-[40px] min-h-[44px] flex items-center justify-center rounded-xl text-amber-700 hover:bg-amber-100/80 transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onDeleteItem(category.id, item.id)}
                                    aria-label={`${t.deleteButton} ${itemName}`}
                                    className="min-w-[40px] min-h-[44px] flex items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Inline Quantity Amount & Unit Chips */}
                          {itemHasQty && (
                            <div className="pl-0 sm:pl-9">
                              <QuantityEditorPanel
                                amount={item.quantityAmount ?? ''}
                                unit={item.quantityUnit ?? ''}
                                language={language}
                                itemName={itemName}
                                onChangeAmount={(amt) =>
                                  onChangeItemAmount(category.id, item.id, amt)
                                }
                                onSelectUnit={(unit) =>
                                  onSelectItemUnit(category.id, item.id, unit)
                                }
                              />
                            </div>
                          )}

                          {/* + Add Sub-item button */}
                          <div className="pl-9 mt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setExpandedItemIds((prev) => ({ ...prev, [item.id]: true }));
                                onOpenAddSubItem(category.id, item);
                              }}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 py-2 -my-1 rounded-lg text-xs font-medium text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.addSubItemButton.replace(/^\+\s*/, '')}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}

                  {/* + Add Item inside expanded category */}
                  <div className="px-3 sm:px-4 py-2.5 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={() => onOpenAddItem(category.id)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.addItemButton.replace(/^\+\s*/, '')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* + Add Category Button */}
        <button
          type="button"
          onClick={onOpenAddCategory}
          className="w-full flex items-center justify-center gap-2.5 min-h-[60px] px-4 py-3 rounded-2xl border border-dashed border-emerald-400 bg-emerald-50/40 text-emerald-800 text-sm sm:text-base font-semibold hover:bg-emerald-50 hover:border-emerald-600 transition-colors cursor-pointer whitespace-nowrap"
        >
          <FolderPlus className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{t.addCategoryButton}</span>
        </button>
      </div>
    </section>
  );
};
