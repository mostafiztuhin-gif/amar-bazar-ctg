import { QUANTITY_UNITS } from '../data/defaultData';
import { formatNumber, getLocalizedName } from '../data/translations';
import type { Category, Language, QuantityUnit } from '../types';

const BN_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const BN_WEEKDAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const EN_WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function formatCurrentDateLine(lang: Language, date = new Date()): string {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();
  const weekday = date.getDay();

  if (lang === 'bn') {
    return `তারিখ: ${formatNumber(day, 'bn')} ${BN_MONTHS[month]} ${formatNumber(year, 'bn')}, ${BN_WEEKDAYS[weekday]}`;
  }
  return `Date: ${day} ${EN_MONTHS[month]} ${year}, ${EN_WEEKDAYS[weekday]}`;
}

export function getQuantityLabel(
  hasQuantity: boolean | undefined,
  amount: string | undefined,
  unit: QuantityUnit | '' | undefined,
  lang: Language
): string {
  if (!hasQuantity) return '';
  const trimmedAmount = (amount ?? '').trim();
  const unitObj = unit ? QUANTITY_UNITS.find((u) => u.id === unit) : undefined;
  const unitLabel = unitObj ? (lang === 'bn' ? unitObj.labelBn : unitObj.labelEn) : '';

  if (!trimmedAmount && !unitLabel) return '';
  return [trimmedAmount, unitLabel].filter(Boolean).join(' ');
}

export function countCategoryChecked(category: Category): number {
  let count = 0;
  for (const item of category.items) {
    if (item.subItems.length > 0) {
      for (const sub of item.subItems) {
        if (sub.checked) count += 1;
      }
    } else if (item.checked) {
      count += 1;
    }
  }
  return count;
}

export function countTotalChecked(categories: Category[]): number {
  return categories.reduce((sum, cat) => sum + countCategoryChecked(cat), 0);
}

export interface CompiledLine {
  id: string;
  label: string;
  quantityLabel: string;
}

export function getCompiledLines(categories: Category[], lang: Language): CompiledLine[] {
  const lines: CompiledLine[] = [];

  for (const cat of categories) {
    for (const item of cat.items) {
      if (item.subItems.length > 0) {
        for (const sub of item.subItems) {
          if (!sub.checked) continue;
          const subName = getLocalizedName(sub.nameBn, sub.nameEn, lang);
          const qtyLabel = getQuantityLabel(
            sub.hasQuantity,
            sub.quantityAmount,
            sub.quantityUnit,
            lang
          );
          lines.push({
            id: sub.id,
            label: subName,
            quantityLabel: qtyLabel,
          });
        }
      } else if (item.checked) {
        const itemName = getLocalizedName(item.nameBn, item.nameEn, lang);
        const qtyLabel = getQuantityLabel(
          item.hasQuantity,
          item.quantityAmount,
          item.quantityUnit,
          lang
        );
        lines.push({
          id: item.id,
          label: itemName,
          quantityLabel: qtyLabel,
        });
      }
    }
  }

  return lines;
}

export function compileShoppingListText(categories: Category[], lang: Language): string {
  const lines = getCompiledLines(categories, lang);
  if (lines.length === 0) return '';

  const dateLine = formatCurrentDateLine(lang);
  const itemLines = lines.map((line, index) => {
    const num = index + 1;
    return line.quantityLabel
      ? `${num}. ${line.label} - ${line.quantityLabel}`
      : `${num}. ${line.label}`;
  });

  return `${dateLine}\n\n${itemLines.join('\n')}`;
}
