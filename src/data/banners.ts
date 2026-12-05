import type { CategoryId } from './categories';

import heroSneakersImg from '../assets/images/hero_yalda_sneakers_1796487397513.jpg';
import cobaltStreetImg from '../assets/images/shoe_cobalt_street_1796487396495.jpg';
import runnerKnitImg from '../assets/images/shoe_runner_knit_1796487396560.jpg';
import chunkyCreamImg from '../assets/images/shoe_chunky_cream_1796487397009.jpg';
import courtClassicImg from '../assets/images/shoe_court_classic_1796487396925.jpg';
import hightopUrbanImg from '../assets/images/shoe_hightop_urban_1796487397684.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-cobalt-street',
    eyebrow: 'کالکشن منتخب فروشگاه کفش یلدا ۲',
    title: 'استایل اسپرت و روزمره به سبک تو',
    subtitle:
      'مدل‌های به‌روز کتونی، رانینگ و کژوال با تمرکز بر مد، خوش‌پوشی و راحتی در هر قدم',
    ctaLabel: 'مشاهده کتونی کوبالت',
    targetProductId: 'yalda-cobalt-retro',
    image: heroSneakersImg,
    gradientBg: 'from-[#0d1528] via-[#13244c] to-[#1646b8]',
  },
  {
    id: 'slide-runner',
    eyebrow: 'سبکی و گردش هوا در حرکت',
    title: 'کفش‌های رانینگ بافت تنفس‌پذیر',
    subtitle:
      'زیره فومی نرم با جذب ضربه مناسب پیاده‌روی طولانی، باشگاه و فعالیت‌های پرانرژی روزانه',
    ctaLabel: 'بررسی مدل‌های رانینگ',
    targetProductId: 'yalda-air-runner',
    image: runnerKnitImg,
    gradientBg: 'from-[#161b26] via-[#1f293d] to-[#13244c]',
  },
  {
    id: 'slide-chunky',
    eyebrow: 'ترند محبوب استریت‌ور',
    title: 'کتونی‌های چانکی کرم و شنی',
    subtitle:
      'ترکیب جیر و پارچه مش با لژ سبک برای ست‌کردن با شلوارهای جین، کارگو و استایل کژوال',
    ctaLabel: 'مشاهده کتونی‌ها',
    targetCategory: 'sneakers',
    image: chunkyCreamImg,
    gradientBg: 'from-[#1c1917] via-[#2b2620] to-[#3f3622]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-sneakers',
    tag: 'استریت‌ور',
    title: 'کتونی‌های رِترو و چانکی',
    subtitle: 'رنگ‌بندی ترند جوانان',
    categoryId: 'sneakers',
    image: cobaltStreetImg,
    surfaceGradient: 'from-[#0f172a] via-[#172554] to-[#1646b8]',
  },
  {
    id: 'quad-running',
    tag: 'اسپرت و حرکت',
    title: 'رانینگ و پیاده‌روی',
    subtitle: 'سبک با رویه تنفس‌پذیر',
    categoryId: 'running',
    image: runnerKnitImg,
    surfaceGradient: 'from-[#161b26] via-[#273043] to-[#1e3a8a]',
  },
  {
    id: 'quad-casual',
    tag: 'استایل روزمره',
    title: 'کتونی سفید و کژوال',
    subtitle: 'هماهنگ با هر پوشش',
    categoryId: 'casual',
    image: courtClassicImg,
    surfaceGradient: 'from-[#1f242d] via-[#343025] to-[#7a6523]',
  },
  {
    id: 'quad-hightop',
    tag: 'مدل ساق‌بلند',
    title: 'کتونی‌های ساق‌دار شهری',
    subtitle: 'مچ پددار و زیره مقاوم',
    categoryId: 'hightop',
    image: hightopUrbanImg,
    surfaceGradient: 'from-[#141824] via-[#1e293b] to-[#1d4ed8]',
  },
];

export const STYLE_ROW_1: StyleHighlightItem[] = [
  { id: 'st-retro', name: 'کتونی رِترو', subtitle: 'طراحی کلاسیک همیشه محبوب' },
  { id: 'st-chunky', name: 'استایل چانکی', subtitle: 'لژ سبک و فرم مدرن' },
  { id: 'st-running', name: 'رانینگ تنفس‌پذیر', subtitle: 'رویه مشبک و کفی نرم' },
  { id: 'st-court', name: 'کورت مینیمال', subtitle: 'سفید تمیز برای هر روز' },
  { id: 'st-hightop', name: 'ساق‌بلند شهری', subtitle: 'پشتیبانی نرم دور مچ' },
  { id: 'st-slipon', name: 'اسلیپ‌آن راحت', subtitle: 'پوشیدن سریع بدون بند' },
];

export const STYLE_ROW_2: StyleHighlightItem[] = [
  { id: 'st-eva', name: 'زیره EVA سبک', subtitle: 'کاهش خستگی در پیاده‌روی' },
  { id: 'st-gum', name: 'زیره لاستیک عسلی', subtitle: 'چسبندگی و دوام روزمره' },
  { id: 'st-teen', name: 'استایل نوجوان و جوان', subtitle: 'رنگ‌های پرانرژی فصل' },
  { id: 'st-trail', name: 'طبیعت‌گردی سبک', subtitle: 'آج مقاوم برای مسیر ناهموار' },
  { id: 'st-care', name: 'نگهداری و فوم', subtitle: 'تمیزی آسان بدون آسیب' },
  { id: 'st-comfort', name: 'تمرکز بر راحتی', subtitle: 'تناسب فرم پنجه و پاشنه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-sneakers',
    title: 'کتونی‌های رِترو و ساق‌بلند',
    subtitle: 'انتخاب‌های محبوب برای استایل اسپرت و خیابانی',
    categoryId: 'sneakers',
    image: cobaltStreetImg,
  },
  {
    id: 'spot-casual',
    title: 'کفش‌های سفید و روزمره کژوال',
    subtitle: 'ساده، شیک و راحت برای استفاده روزانه',
    categoryId: 'casual',
    image: courtClassicImg,
  },
];
