import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'footprints'
  | 'wind'
  | 'layers'
  | 'sparkles'
  | 'shield'
  | 'feather'
  | 'compass'
  | 'star';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cobalt',
    title: 'کوبالت کلاسیک',
    icon: 'footprints',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کتونی آبی کوبالت با زیره عسلی',
        caption: 'رنگ شاخص فروشگاه کفش یلدا ۲ با ترکیب جیر نرم و چرم سفید برای استایل پرانرژی روزانه.',
        accentLabel: 'استریت‌ور محبوب',
        targetProductId: 'yalda-cobalt-retro',
        gradientClass: 'from-[#0d1528] via-[#1646b8] to-[#0f172a]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان سایز و رنگ در صفحه کالا',
        caption: 'پیش از افزودن به سبد خرید می‌توانید سایزبندی موجود را بررسی کنید.',
        accentLabel: 'سایزبندی نمونه',
        targetProductId: 'yalda-cobalt-retro',
        gradientClass: 'from-[#161b26] via-[#1d4ed8] to-[#0f172a]',
      },
    ],
  },
  {
    id: 'story-chunky',
    title: 'چانکی ترند',
    icon: 'layers',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کتونی چانکی کرم شنی و ذغالی',
        caption: 'طراحی لژدار سبک برای ست‌کردن با شلوارهای بگ، کارگو و پوشش کژوال جوانان.',
        accentLabel: 'مد و استایل',
        targetProductId: 'yalda-chunky-sand',
        gradientClass: 'from-[#1f1c18] via-[#4a3e28] to-[#161b26]',
      },
    ],
  },
  {
    id: 'story-running',
    title: 'رانینگ سبک',
    icon: 'wind',
    slides: [
      {
        id: 'st-3-1',
        headline: 'رویه بافت تنفس‌پذیر و زیره فومی',
        caption: 'کفش ورزشی طوسی و کوبالت با تهویه مناسب و جذب ضربه در پیاده‌روی و تمرین.',
        accentLabel: 'اسپرت و ورزش',
        targetProductId: 'yalda-air-runner',
        gradientClass: 'from-[#141824] via-[#27354d] to-[#1646b8]',
      },
    ],
  },
  {
    id: 'story-court',
    title: 'سفید روزمره',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کورت سفید مینیمال با پاشنه مشکی',
        caption: 'کفشی تمیز و همه‌کاره برای دانشگاه، کافه و استایل نیمه‌رسمی روزمره.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'yalda-court-white',
        gradientClass: 'from-[#1c1917] via-[#3d3522] to-[#161b26]',
      },
    ],
  },
  {
    id: 'story-hightop',
    title: 'ساق‌بلند',
    icon: 'star',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کتونی ساق‌بلند مشکی و سرمه‌ای',
        caption: 'یقه پددار نرم دور مچ و زیره کاپ‌سول سفید برای استایل خیابانی.',
        accentLabel: 'مدل ساق‌دار',
        targetProductId: 'yalda-hightop-navy',
        gradientClass: 'from-[#0f172a] via-[#1e3a5f] to-[#141824]',
      },
    ],
  },
  {
    id: 'story-slipon',
    title: 'اسلیپ‌آن راحت',
    icon: 'feather',
    slides: [
      {
        id: 'st-6-1',
        headline: 'راحتی سریع بدون بستن بند',
        caption: 'مدل اسلیپ‌آن مشکی با زیره انعطاف‌پذیر برای استفاده‌های روزانه و سفر.',
        accentLabel: 'راحتی روزمره',
        targetProductId: 'yalda-slipon-daily',
        gradientClass: 'from-[#141824] via-[#2a3142] to-[#0f172a]',
      },
    ],
  },
  {
    id: 'story-trail',
    title: 'مسیر طبیعت',
    icon: 'compass',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کفش پیاده‌روی زیتونی آج‌دار',
        caption: 'پنجه تقویت‌شده و چسبندگی مطمئن برای مسیرهای پارک و طبیعت‌گردی سبک.',
        accentLabel: 'کفش مسیر',
        targetProductId: 'yalda-trail-olive',
        gradientClass: 'from-[#1a1f16] via-[#3e4732] to-[#141824]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'مراقبت کفش',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کتونی‌ها را همیشه تمیز نگه دار',
        caption: 'پکیج فوم تمیزکننده و برس نرم برای پاک‌کردن لکه‌ها بدون آسیب به بافت کفش.',
        accentLabel: 'نگهداری کتونی',
        targetProductId: 'yalda-care-kit',
        gradientClass: 'from-[#0f172a] via-[#1646b8] to-[#1f2937]',
      },
    ],
  },
];
