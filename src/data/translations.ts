import type { Language } from '../types';

export interface UIStrings {
  appTitle: string;
  appSubtitle: string;
  resetButton: string;
  categoriesHeading: string;
  addCategoryButton: string;
  addItemButton: string;
  addSubItemButton: string;
  backToCategories: string;
  itemsWord: string;
  selectedWord: string;
  varietiesWord: string;
  noItemsYet: string;
  addFirstItemHint: string;
  selectedCountLabel: (count: number) => string;
  compactSelectedLabel: (count: number) => string;
  noItemsSelectedBanner: string;
  whatsappButton: string;
  smsButton: string;
  previewListButton: string;
  previewListTitle: string;
  copyListButton: string;
  copiedNotice: string;
  closeButton: string;
  cancelButton: string;
  saveButton: string;
  addButton: string;
  deleteButton: string;
  confirmResetTitle: string;
  confirmResetBody: string;
  confirmResetAction: string;
  addCategoryTitle: string;
  addItemTitle: string;
  addSubItemTitle: (parentName: string) => string;
  nameBnLabel: string;
  nameEnLabel: string;
  nameBnPlaceholder: string;
  nameEnPlaceholder: string;
  singleNameHint: string;
  nameRequiredError: string;
  offlineModalMessage: string;
  offlineModalOk: string;
  selectAtLeastOne: string;
  installApp: string;
  installOnIOS: string;
  iosInstallTitle: string;
  iosInstallStep1: string;
  iosInstallStep2: string;
  offlineBadge: string;
  deleteConfirmCategory: string;
  noQtyButton: string;
  addQtyButton: string;
  amountPlaceholder: string;
  amountInputLabel: string;
  unitSelectorLabel: string;
  editButton: string;
  editCategoryTitle: string;
  editItemTitle: string;
  editSubItemTitle: string;
  adminPinModalTitle: string;
  adminPinPlaceholder: string;
  adminPinUnlock: string;
  adminPinWrongError: string;
  adminModeLabel: string;
  exitAdminButton: string;
  changePinButton: string;
  changePinModalTitle: string;
  newPinLabel: string;
  newPinPlaceholder: string;
  pinMinLengthError: string;
  pinUpdatedToast: string;
  noItemsInPreview: string;
  manageQuotesButton: string;
  manageQuotesTitle: string;
  addQuoteButton: string;
  editQuoteTitle: string;
  addQuoteTitle: string;
  quoteTextBnLabel: string;
  quoteTextEnLabel: string;
  quoteRefBnLabel: string;
  quoteRefEnLabel: string;
  quoteTextBnPlaceholder: string;
  quoteTextEnPlaceholder: string;
  quoteRefBnPlaceholder: string;
  quoteRefEnPlaceholder: string;
  quoteRequiredError: string;
  noQuotesSaved: string;
  infoButtonLabel: string;
  appOneLineDesc: string;
  creditLabelDefault: string;
  developerNameDefault: string;
  editAppInfoButton: string;
  editAppInfoTitle: string;
  appDescBnLabel: string;
  appDescEnLabel: string;
  creditLabelBnField: string;
  creditLabelEnField: string;
  developerNameBnField: string;
  developerNameEnField: string;
  appInfoRequiredError: string;
  appInfoUpdatedToast: string;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function formatNumber(num: number, lang: Language): string {
  const str = String(num);
  if (lang === 'en') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function getLocalizedName(nameBn: string, nameEn: string, lang: Language): string {
  const bn = nameBn.trim();
  const en = nameEn.trim();
  if (lang === 'bn') return bn || en;
  return en || bn;
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  bn: {
    appTitle: 'আমার বাজার',
    appSubtitle: 'My Shopping',
    resetButton: 'মুছুন',
    categoriesHeading: 'বাজারের বিভাগসমূহ',
    addCategoryButton: '+ ক্যাটাগরি যোগ করুন',
    addItemButton: '+ পদ যোগ করুন',
    addSubItemButton: '+ সাব-পদ যোগ করুন',
    backToCategories: 'সকল ক্যাটাগরি',
    itemsWord: 'টি পদ',
    selectedWord: 'নির্বাচিত',
    varietiesWord: 'ধরন',
    noItemsYet: 'এই ক্যাটাগরিতে এখনো কোনো পদ নেই।',
    addFirstItemHint: 'নতুন পদ যোগ করতে নিচের বোতামে ট্যাপ করুন।',
    selectedCountLabel: (count) => `${formatNumber(count, 'bn')}টি পদ নির্বাচিত`,
    compactSelectedLabel: (count) => `নির্বাচিত: ${formatNumber(count, 'bn')}টি`,
    noItemsSelectedBanner: 'তালিকা তৈরি করতে পদ নির্বাচন করুন',
    whatsappButton: 'WhatsApp',
    smsButton: 'SMS',
    previewListButton: 'লিস্ট দেখুন',
    previewListTitle: 'নির্বাচিত বাজার তালিকা',
    copyListButton: 'কপি করুন',
    copiedNotice: 'কপি হয়েছে!',
    closeButton: 'বন্ধ করুন',
    cancelButton: 'বাতিল',
    saveButton: 'সংরক্ষণ করুন',
    addButton: 'যোগ করুন',
    deleteButton: 'মুছুন',
    confirmResetTitle: 'তালিকা রিসেট করবেন?',
    confirmResetBody: 'এতে নির্বাচিত সকল টিক চিহ্ন এবং পরিমাণ মুছে যাবে যাতে আপনি নতুন বাজারের তালিকা শুরু করতে পারেন। আপনার যোগ করা ক্যাটাগরি ও পদগুলো সংরক্ষিত থাকবে।',
    confirmResetAction: 'হ্যাঁ, রিসেট করুন',
    addCategoryTitle: 'নতুন ক্যাটাগরি যোগ করুন',
    addItemTitle: 'নতুন পদ যোগ করুন',
    addSubItemTitle: (parentName) => `${parentName} - নতুন সাব-পদ`,
    nameBnLabel: 'বাংলা নাম',
    nameEnLabel: 'ইংরেজি নাম (ঐচ্ছিক)',
    nameBnPlaceholder: 'যেমন: শুঁটকি মাছ / পানীয়',
    nameEnPlaceholder: 'যেমন: Dried Fish / Beverages',
    singleNameHint: 'শুধু একটি ভাষায় নাম লিখলেও চলবে — উভয় মোডে সেটিই দেখাবে।',
    nameRequiredError: 'অনুগ্রহ করে অন্তত একটি নাম লিখুন।',
    offlineModalMessage: 'ইন্টারনেট কানেকশন দিন / Please turn on your internet connection',
    offlineModalOk: 'ঠিক আছে / OK',
    selectAtLeastOne: 'পাঠানোর আগে অন্তত একটি পদ নির্বাচন করুন।',
    installApp: 'অ্যাপ ইনস্টল',
    installOnIOS: 'হোম স্ক্রিনে যোগ করুন',
    iosInstallTitle: 'iPhone / iPad-এ ইনস্টল করুন',
    iosInstallStep1: '১. Safari টুলবারের Share বোতামে ট্যাপ করুন।',
    iosInstallStep2: '২. নিচে স্ক্রল করে Add to Home Screen-এ ট্যাপ করুন।',
    offlineBadge: 'অফলাইন মোড',
    deleteConfirmCategory: 'এই ক্যাটাগরিটি মুছে ফেলবেন?',
    noQtyButton: 'পরিমাণ নেই',
    addQtyButton: 'পরিমাণ দিন',
    amountPlaceholder: 'পরিমাণ (যেমন: ২.৫)',
    amountInputLabel: 'পরিমাণ',
    unitSelectorLabel: 'একক',
    editButton: 'সম্পাদনা',
    editCategoryTitle: 'ক্যাটাগরি পরিবর্তন করুন',
    editItemTitle: 'পদের নাম পরিবর্তন করুন',
    editSubItemTitle: 'সাব-পদের নাম পরিবর্তন করুন',
    adminPinModalTitle: 'অ্যাডমিন পিন দিন',
    adminPinPlaceholder: 'পিন লিখুন',
    adminPinUnlock: 'আনলক করুন',
    adminPinWrongError: 'ভুল পিন! আবার চেষ্টা করুন।',
    adminModeLabel: 'অ্যাডমিন মোড',
    exitAdminButton: 'বের হন',
    changePinButton: 'পিন বদলান',
    changePinModalTitle: 'অ্যাডমিন পিন পরিবর্তন',
    newPinLabel: 'নতুন পিন',
    newPinPlaceholder: 'নতুন পিন লিখুন (কমপক্ষে ৪ অক্ষর)',
    pinMinLengthError: 'পিন কমপক্ষে ৪ অক্ষরের হতে হবে।',
    pinUpdatedToast: 'নতুন অ্যাডমিন পিন সংরক্ষিত হয়েছে।',
    noItemsInPreview: 'তালিকায় এখনো কোনো পদ নির্বাচন করা হয়নি।',
    manageQuotesButton: 'আয়াত ও হাদিস ম্যানেজ করুন',
    manageQuotesTitle: 'আয়াত ও হাদিস ম্যানেজ করুন',
    addQuoteButton: '+ নতুন আয়াত / হাদিস যোগ করুন',
    editQuoteTitle: 'আয়াত / হাদিস সম্পাদনা',
    addQuoteTitle: 'নতুন আয়াত / হাদিস যোগ করুন',
    quoteTextBnLabel: 'বাংলা বাণী (আয়াত বা হাদিস)',
    quoteTextEnLabel: 'ইংরেজি বাণী (ঐচ্ছিক)',
    quoteRefBnLabel: 'বাংলা রেফারেন্স',
    quoteRefEnLabel: 'ইংরেজি রেফারেন্স (ঐচ্ছিক)',
    quoteTextBnPlaceholder: 'যেমন: হালাল উপার্জন ইবাদতের অংশ...',
    quoteTextEnPlaceholder: 'e.g. Eat from what is lawful and good...',
    quoteRefBnPlaceholder: 'যেমন: — সূরা আল-বাকারা ২:১৬৮',
    quoteRefEnPlaceholder: 'e.g. — Surah Al-Baqarah 2:168',
    quoteRequiredError: 'অনুগ্রহ করে অন্তত একটি ভাষায় বাণী লিখুন।',
    noQuotesSaved: 'কোনো আয়াত বা হাদিস সংরক্ষিত নেই।',
    infoButtonLabel: 'অ্যাপ তথ্য',
    appOneLineDesc: 'পারিবারিক বাজারের সহজ ডিজিটাল তালিকা',
    creditLabelDefault: 'ডেভেলপড বাই',
    developerNameDefault: 'মো: মোস্তাফিজুর রহমান',
    editAppInfoButton: 'অ্যাপের তথ্য এডিট করুন',
    editAppInfoTitle: 'অ্যাপের তথ্য এডিট করুন',
    appDescBnLabel: 'সংক্ষিপ্ত বিবরণ (বাংলা)',
    appDescEnLabel: 'সংক্ষিপ্ত বিবরণ (ইংরেজি)',
    creditLabelBnField: 'ক্রেডিট লেবেল (বাংলা - ১ম লাইন)',
    creditLabelEnField: 'ক্রেডিট লেবেল (ইংরেজি - ১ম লাইন)',
    developerNameBnField: 'ডেভেলপারের নাম (বাংলা - ২য় লাইন)',
    developerNameEnField: 'ডেভেলপারের নাম (ইংরেজি - ২য় লাইন)',
    appInfoRequiredError: 'অনুগ্রহ করে বিবরণ এবং ডেভেলপারের নাম লিখুন।',
    appInfoUpdatedToast: 'অ্যাপের তথ্য সংরক্ষিত হয়েছে।',
  },
  en: {
    appTitle: 'My Shopping',
    appSubtitle: 'আমার বাজার',
    resetButton: 'Reset',
    categoriesHeading: 'Market Categories',
    addCategoryButton: '+ Add Category',
    addItemButton: '+ Add Item',
    addSubItemButton: '+ Add Sub-item',
    backToCategories: 'All Categories',
    itemsWord: 'items',
    selectedWord: 'selected',
    varietiesWord: 'varieties',
    noItemsYet: 'No items in this category yet.',
    addFirstItemHint: 'Tap the button below to add your first item.',
    selectedCountLabel: (count) => `${count} ${count === 1 ? 'item' : 'items'} selected`,
    compactSelectedLabel: (count) => `Selected: ${count}`,
    noItemsSelectedBanner: 'Tick items to build your market list',
    whatsappButton: 'WhatsApp',
    smsButton: 'SMS',
    previewListButton: 'Preview',
    previewListTitle: 'Market List Preview',
    copyListButton: 'Copy Text',
    copiedNotice: 'Copied!',
    closeButton: 'Close',
    cancelButton: 'Cancel',
    saveButton: 'Save',
    addButton: 'Add',
    deleteButton: 'Delete',
    confirmResetTitle: 'Reset market list?',
    confirmResetBody: 'This will uncheck all selected items and clear their quantities so you can start a fresh market list. Your custom categories and items will remain saved.',
    confirmResetAction: 'Yes, Reset',
    addCategoryTitle: 'Add New Category',
    addItemTitle: 'Add New Item',
    addSubItemTitle: (parentName) => `${parentName} — New Sub-item`,
    nameBnLabel: 'Bengali Name (Optional)',
    nameEnLabel: 'English Name',
    nameBnPlaceholder: 'e.g. পানীয় / শুঁটকি',
    nameEnPlaceholder: 'e.g. Beverages / Dried Fish',
    singleNameHint: 'Entering a single name is fine — it will display across both languages.',
    nameRequiredError: 'Please enter at least one name.',
    offlineModalMessage: 'ইন্টারনেট কানেকশন দিন / Please turn on your internet connection',
    offlineModalOk: 'OK / ঠিক আছে',
    selectAtLeastOne: 'Please select at least one item before sharing.',
    installApp: 'Install App',
    installOnIOS: 'Install App',
    iosInstallTitle: 'Install on iPhone / iPad',
    iosInstallStep1: '1. Tap the Share button in the Safari toolbar.',
    iosInstallStep2: '2. Scroll down and tap Add to Home Screen.',
    offlineBadge: 'Offline Mode',
    deleteConfirmCategory: 'Delete this custom category?',
    noQtyButton: 'No Qty',
    addQtyButton: 'Add Qty',
    amountPlaceholder: 'Amount (e.g. 2.5)',
    amountInputLabel: 'Amount',
    unitSelectorLabel: 'Unit',
    editButton: 'Rename',
    editCategoryTitle: 'Rename Category',
    editItemTitle: 'Rename Item',
    editSubItemTitle: 'Rename Sub-item',
    adminPinModalTitle: 'Enter Admin PIN',
    adminPinPlaceholder: 'Enter PIN',
    adminPinUnlock: 'Unlock',
    adminPinWrongError: 'Incorrect PIN. Please try again.',
    adminModeLabel: 'Admin Mode',
    exitAdminButton: 'Exit Admin',
    changePinButton: 'Change PIN',
    changePinModalTitle: 'Change Admin PIN',
    newPinLabel: 'New PIN',
    newPinPlaceholder: 'Enter new PIN (min 4 characters)',
    pinMinLengthError: 'PIN must be at least 4 characters.',
    pinUpdatedToast: 'Admin PIN updated successfully.',
    noItemsInPreview: 'No items selected in your list yet.',
    manageQuotesButton: 'Manage Verses & Hadiths',
    manageQuotesTitle: 'Manage Verses & Hadiths',
    addQuoteButton: '+ Add Verse / Hadith',
    editQuoteTitle: 'Edit Verse / Hadith',
    addQuoteTitle: 'Add New Verse / Hadith',
    quoteTextBnLabel: 'Bengali Text (Optional)',
    quoteTextEnLabel: 'English Text',
    quoteRefBnLabel: 'Bengali Reference (Optional)',
    quoteRefEnLabel: 'English Reference',
    quoteTextBnPlaceholder: 'যেমন: তোমরা হালাল ও পবিত্র বস্তু আহার করো...',
    quoteTextEnPlaceholder: 'e.g. Eat from whatever is lawful and good...',
    quoteRefBnPlaceholder: 'যেমন: — সূরা আল-বাকারা ২:১৬৮',
    quoteRefEnPlaceholder: 'e.g. — Sahih Bukhari',
    quoteRequiredError: 'Please enter the verse or hadith text in at least one language.',
    noQuotesSaved: 'No verses or hadiths saved yet.',
    infoButtonLabel: 'App Info',
    appOneLineDesc: 'Simple digital checklist for family grocery shopping',
    creditLabelDefault: 'Developed by',
    developerNameDefault: 'Md. Mostafizur Rahman',
    editAppInfoButton: 'Edit App Info',
    editAppInfoTitle: 'Edit App Info',
    appDescBnLabel: 'Short Description (Bengali)',
    appDescEnLabel: 'Short Description (English)',
    creditLabelBnField: 'Credit Label (Bengali - Line 1)',
    creditLabelEnField: 'Credit Label (English - Line 1)',
    developerNameBnField: 'Developer Name (Bengali - Line 2)',
    developerNameEnField: 'Developer Name (English - Line 2)',
    appInfoRequiredError: 'Please enter the description and developer name.',
    appInfoUpdatedToast: 'App info updated successfully.',
  },
};
