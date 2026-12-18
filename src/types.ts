export type Language = 'bn' | 'en';

export type CategoryIconKey =
  | 'fish-meat'
  | 'groceries'
  | 'vegetables'
  | 'fruits'
  | 'spices'
  | 'custom';

export type QuantityUnit = 'g' | 'kg' | 'L' | 'pc' | 'dozen' | 'lb';

export interface QuantityUnitOption {
  id: QuantityUnit;
  labelBn: string;
  labelEn: string;
}

export interface SubItem {
  id: string;
  nameBn: string;
  nameEn: string;
  checked: boolean;
  hasQuantity?: boolean;
  quantityAmount?: string;
  quantityUnit?: QuantityUnit | '';
  isCustom?: boolean;
}

export interface MarketItem {
  id: string;
  nameBn: string;
  nameEn: string;
  checked: boolean;
  hasQuantity?: boolean;
  quantityAmount?: string;
  quantityUnit?: QuantityUnit | '';
  subItems: SubItem[];
  isCustom?: boolean;
}

export interface Category {
  id: string;
  nameBn: string;
  nameEn: string;
  iconKey: CategoryIconKey;
  items: MarketItem[];
  isCustom?: boolean;
}

export interface QuoteEntry {
  id: string;
  textBn: string;
  textEn: string;
  refBn: string;
  refEn: string;
}

export interface AppInfoConfig {
  descBn: string;
  descEn: string;
  creditLabelBn: string;
  creditLabelEn: string;
  developerNameBn: string;
  developerNameEn: string;
}
