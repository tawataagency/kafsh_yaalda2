export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  shortName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'yalda2_shoes',
  persianName: 'فروشگاه کفش یلدا ۲',
  shortName: 'کفش یلدا ۲',
  latinName: '',
  domainTitle: 'انواع کفش، کتونی، مدل‌های اسپرت و روزمره',
  slogan: 'مد، استایل و راحتی در هر قدم',
  description:
    'فروشگاه اینترنتی کفش یلدا ۲ مرجع انتخاب انواع کتونی، کفش‌های اسپرت، روزمره و مدل‌های به‌روز برای نوجوانان، جوانان و علاقه‌مندان به استایل شهری با تمرکز بر ظاهر شیک و راحتی.',
  previewNotice: 'نسخه نمایشی فروشگاه؛ مدل‌ها، قیمت‌ها، سایزبندی و موجودی نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/473816714_1983643392156474_6923757369693894831_n_703dac27.jpg`,
  palette: {
    primary: '#1646b8',
    primaryHover: '#103692',
    primarySoft: 'rgba(22, 70, 184, 0.11)',
    secondary: '#7a6523',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe6',
    text: '#141824',
    muted: '#5b6475',
    border: '#e6dfd2',
    dark: '#161b26',
    darkElevated: '#202736',
  },
  searchKeywords: [
    'کتونی کلاسیک',
    'کفش رانینگ',
    'کتونی چانکی',
    'کفش سفید روزمره',
    'کتونی ساق‌بلند',
    'کیت تمیزکننده کتونی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
