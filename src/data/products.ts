import type { CategoryId } from './categories';

import cobaltStreetImg from '../assets/images/shoe_cobalt_street_1796487396495.jpg';
import runnerKnitImg from '../assets/images/shoe_runner_knit_1796487396560.jpg';
import chunkyCreamImg from '../assets/images/shoe_chunky_cream_1796487397009.jpg';
import courtClassicImg from '../assets/images/shoe_court_classic_1796487396925.jpg';
import hightopUrbanImg from '../assets/images/shoe_hightop_urban_1796487397684.jpg';
import sliponComfortSvg from '../assets/images/shoe_slipon_comfort.svg';
import trailOutdoorSvg from '../assets/images/shoe_trail_outdoor.svg';
import careFoamSvg from '../assets/images/shoe_care_foam.svg';
import sportSocksSvg from '../assets/images/shoe_sport_socks.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  modelSubtitle: string;
  collectionName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'yalda-cobalt-retro',
    title: 'کتونی استریت‌ور یلدا مدل کوبالت کلاسیک با زیره عسلی',
    modelSubtitle: 'کد مدل ۱۰۱ · کالکشن استریت‌ور',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'sneakers',
    categoryLabel: 'کتونی و استریت‌ور',
    image: cobaltStreetImg,
    gallery: [cobaltStreetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کتونی ساق‌کوتاه به رنگ آبی کوبالت و سفید با پنل جیر نرم، منافذ تنفس‌پذیر و زیره مقاوم عسلی.',
    fullDescription:
      'این مدل نمایشی برای نمایش استایل کلاسیک و اسپرت در فروشگاه کفش یلدا ۲ طراحی شده است. ترکیب رنگ آبی رویال و سفید به‌راحتی با شلوار جین، کارگو و استایل روزمره جوانان ست می‌شود و کفی نرم داخلی آن برای پیاده‌روی شهری مناسب است.',
    variants: [
      {
        id: 'cobalt-41',
        label: 'آبی کوبالت / سفید · سایز ۴۱',
        colorName: 'آبی کوبالت و سفید',
        colorHex: '#1646B8',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱',
        price: 2480000,
        originalPrice: 2850000,
        stock: 7,
        image: cobaltStreetImg,
      },
      {
        id: 'cobalt-42',
        label: 'آبی کوبالت / سفید · سایز ۴۲',
        colorName: 'آبی کوبالت و سفید',
        colorHex: '#1646B8',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 2480000,
        originalPrice: 2850000,
        stock: 5,
        image: cobaltStreetImg,
      },
      {
        id: 'cobalt-43',
        label: 'آبی کوبالت / سفید · سایز ۴۳',
        colorName: 'آبی کوبالت و سفید',
        colorHex: '#1646B8',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳',
        price: 2480000,
        originalPrice: 2850000,
        stock: 4,
        image: cobaltStreetImg,
      },
      {
        id: 'navy-44',
        label: 'سرمه‌ای تیره / سفید · سایز ۴۴',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#1E293B',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۴',
        price: 2550000,
        stock: 0,
        image: cobaltStreetImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'ترکیب جیر مصنوعی نرم و چرم صنعتی تنفس‌پذیر' },
      { label: 'جنس زیره', value: 'لاستیک مقاوم ضدلغزش با طرح عسلی' },
      { label: 'کفی داخلی', value: 'فوم نرم با قابلیت جداسازی و تهویه' },
      { label: 'نوع بسته‌شدن', value: 'بند تخت پنبه‌ای سفید' },
      { label: 'مناسب برای', value: 'استفاده روزمره، دانشگاه و استایل اسپرت شهری' },
    ],
    faqs: [
      {
        question: 'قالب این مدل چطور است و چه سایزی انتخاب کنم؟',
        answer:
          'در اطلاعات نمایشی این مدل، قالب به‌صورت استاندارد در نظر گرفته شده است؛ در صورت پهن‌بودن پنجه پا می‌توانید یک سایز بزرگ‌تر را بررسی کنید.',
      },
      {
        question: 'نحوه تمیزکردن بخش جیر آبی‌رنگ چگونه است؟',
        answer:
          'برای تمیزکردن پنل‌های جیر از برس نرم خشک یا فوم تمیزکننده مخصوص بدون خیس‌کردن کامل استفاده کنید.',
      },
    ],
  },
  {
    id: 'yalda-chunky-sand',
    title: 'کتونی چانکی روزمره مدل کرم شنی و ذغالی',
    modelSubtitle: 'کد مدل ۱۰۲ · استایل چانکی',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'sneakers',
    categoryLabel: 'کتونی و استریت‌ور',
    image: chunkyCreamImg,
    gallery: [chunkyCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کتونی لژدار مدرن با ترکیب رنگ کرم، شنی و طوسی ذغالی؛ سبک روی پا با زیره ضربه‌گیر.',
    fullDescription:
      'مدل چانکی کرم و شنی برای طرفداران استایل به‌روز و لباس‌های اوورسایز انتخابی پرطرفدار است. زیره چندلایه با قوس مناسب از خستگی پاشنه در رفت‌وآمدهای طولانی جلوگیری می‌کند.',
    variants: [
      {
        id: 'chunky-cream-38',
        label: 'کرم شنی · سایز ۳۸',
        colorName: 'کرم شنی',
        colorHex: '#D6C3A5',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۳۸',
        price: 2790000,
        originalPrice: 3150000,
        stock: 6,
        image: chunkyCreamImg,
      },
      {
        id: 'chunky-cream-39',
        label: 'کرم شنی · سایز ۳۹',
        colorName: 'کرم شنی',
        colorHex: '#D6C3A5',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۳۹',
        price: 2790000,
        originalPrice: 3150000,
        stock: 8,
        image: chunkyCreamImg,
      },
      {
        id: 'chunky-charcoal-40',
        label: 'کرم و ذغالی · سایز ۴۰',
        colorName: 'کرم و ذغالی',
        colorHex: '#4B5563',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۰',
        price: 2850000,
        stock: 3,
        image: chunkyCreamImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'مش تنفس‌پذیر همراه با لایه‌های جیر و نبوک مصنوعی' },
      { label: 'ارتفاع زیره', value: 'حدود ۴ سانتی‌متر با میانی EVA سبک' },
      { label: 'وزن تقریبی', value: 'سبک و متعادل برای استفاده روزانه' },
      { label: 'استایل پیشنهادی', value: 'شلوار بگ، مام‌استایل و استایل کژوال' },
    ],
    faqs: [
      {
        question: 'آیا زیره چانکی این مدل سنگین است؟',
        answer:
          'خیر، ساختار میانی فومی باعث می‌شود با وجود ظاهر لژدار، وزن کفش در طول روز سبک بماند.',
      },
    ],
  },
  {
    id: 'yalda-air-runner',
    title: 'کفش ورزشی و رانینگ نیت طوسی با پاشنه کوبالت',
    modelSubtitle: 'کد مدل ۲۰۳ · رانینگ تنفس‌پذیر',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'running',
    categoryLabel: 'اسپرت و رانینگ',
    image: runnerKnitImg,
    gallery: [runnerKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کفش بافت یکپارچه تنفس‌پذیر با میانی نرم ضربه‌گیر و محافظ پاشنه آبی برای دویدن و پیاده‌روی.',
    fullDescription:
      'رویه بافت مهندسی‌شده در این مدل جریان هوا را داخل کفش حفظ می‌کند و از تعریق پا در فعالیت‌های ورزشی جلوگیری می‌کند. پاشنه تقویت‌شده ثبات پا را هنگام گام‌برداری افزایش می‌دهد.',
    variants: [
      {
        id: 'run-slate-41',
        label: 'طوسی / آبی کوبالت · سایز ۴۱',
        colorName: 'طوسی و آبی کوبالت',
        colorHex: '#64748B',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱',
        price: 2350000,
        originalPrice: 2690000,
        stock: 9,
        image: runnerKnitImg,
      },
      {
        id: 'run-slate-42',
        label: 'طوسی / آبی کوبالت · سایز ۴۲',
        colorName: 'طوسی و آبی کوبالت',
        colorHex: '#64748B',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 2350000,
        originalPrice: 2690000,
        stock: 11,
        image: runnerKnitImg,
      },
      {
        id: 'run-cobalt-43',
        label: 'آبی تیره · سایز ۴۳',
        colorName: 'آبی تیره',
        colorHex: '#1D4ED8',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳',
        price: 2390000,
        stock: 5,
        image: runnerKnitImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'بافت نیت مشبک با گردش هوای بالا' },
      { label: 'زیره میانی', value: 'فوم EVA ارتجاعی با جذب ضربه' },
      { label: 'قابلیت تنفس', value: 'بالا — مناسب فصل گرم و سالن ورزشی' },
      { label: 'نوع کاربری', value: 'پیاده‌روی سریع، باشگاه و دویدن سبک' },
    ],
    faqs: [
      {
        question: 'آیا برای ایستادن‌های طولانی یا پیاده‌روی روزانه مناسب است؟',
        answer:
          'بله، رویه کشسان بافتی و زیره نرم فومی فشار روی کف پا را در استفاده طولانی کاهش می‌دهد.',
      },
    ],
  },
  {
    id: 'yalda-court-white',
    title: 'کتونی سفید مینیمال کورت با پاشنه مشکی و زیره عسلی',
    modelSubtitle: 'کد مدل ۳۰۱ · روزمره و کژوال',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'casual',
    categoryLabel: 'روزمره و کژوال',
    image: courtClassicImg,
    gallery: [courtClassicImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کفش روزمره سفید با طراحی ساده، منافذ تهویه جانبی و زیره لاستیکی دوخته‌شده عسلی.',
    fullDescription:
      'یک کتونی سفید تمیز و خوش‌فرم پای ثابت کمد لباس نوجوانان و جوانان است. این مدل کژوال با رویه صاف قابل دستمال‌کشی سریع و رنگ عسلی زیره، هم برای استایل رسمی-اسپرت و هم پوشش روزانه کاربردی است.',
    variants: [
      {
        id: 'court-white-39',
        label: 'سفید / مشکی · سایز ۳۹',
        colorName: 'سفید با پاشنه مشکی',
        colorHex: '#E5E7EB',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۳۹',
        price: 1980000,
        originalPrice: 2290000,
        stock: 10,
        image: courtClassicImg,
      },
      {
        id: 'court-white-40',
        label: 'سفید / مشکی · سایز ۴۰',
        colorName: 'سفید با پاشنه مشکی',
        colorHex: '#E5E7EB',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۰',
        price: 1980000,
        originalPrice: 2290000,
        stock: 7,
        image: courtClassicImg,
      },
      {
        id: 'court-black-42',
        label: 'سفید یکدست · سایز ۴۲',
        colorName: 'سفید و عسلی',
        colorHex: '#A16207',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 2050000,
        stock: 6,
        image: courtClassicImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی نرم با دوخت تمیز و منافذ تهویه' },
      { label: 'زیره', value: 'لاستیک فشرده با الگوی مقاوم در برابر سایش' },
      { label: 'نگهداری', value: 'تمیزشدن آسان رویه صاف با دستمال مرطوب' },
    ],
    faqs: [
      {
        question: 'آیا این مدل با شلوار پارچه‌ای یا جین تیره ست می‌شود؟',
        answer:
          'بله، طراحی مینیمال کورت سفید با ترکیب زیره عسلی تقریباً با تمام استایل‌های روزمره هماهنگ است.',
      },
    ],
  },
  {
    id: 'yalda-hightop-navy',
    title: 'کتونی ساق‌بلند شهری مشکی و سرمه‌ای با یقه پددار',
    modelSubtitle: 'کد مدل ۴۰۱ · استایل ساق‌بلند',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'hightop',
    categoryLabel: 'مدل‌های ساق‌بلند',
    image: hightopUrbanImg,
    gallery: [hightopUrbanImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کتونی ساق‌دار با دوخت‌های ظریف، یقه نرم دور مچ و ترکیب پارچه مقاوم و جیر مشکی.',
    fullDescription:
      'مدل ساق‌بلند مشکی و سرمه‌ای مناسب روزهای خنک‌تر و استایل‌های اسپرت خیابانی است. لایه‌گذاری نرم دور مچ پا راحتی حرکت را حفظ می‌کند و زیره سفید کاپ‌سول ظاهری پرانرژی به استایل می‌بخشد.',
    variants: [
      {
        id: 'ht-navy-41',
        label: 'مشکی و سرمه‌ای · سایز ۴۱',
        colorName: 'مشکی و سرمه‌ای',
        colorHex: '#1E3A5F',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱',
        price: 2950000,
        originalPrice: 3350000,
        stock: 5,
        image: hightopUrbanImg,
      },
      {
        id: 'ht-black-42',
        label: 'مشکی و سرمه‌ای · سایز ۴۲',
        colorName: 'مشکی و سرمه‌ای',
        colorHex: '#0F172A',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 2950000,
        originalPrice: 3350000,
        stock: 4,
        image: hightopUrbanImg,
      },
      {
        id: 'ht-navy-43',
        label: 'مشکی و سرمه‌ای · سایز ۴۳',
        colorName: 'مشکی و سرمه‌ای',
        colorHex: '#1E3A5F',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳',
        price: 2950000,
        stock: 3,
        image: hightopUrbanImg,
      },
    ],
    specs: [
      { label: 'ارتفاع ساق', value: 'ساق‌بلند با پد نرم محافظ مچ پا' },
      { label: 'جنس رویه (نمونه)', value: 'ترکیب جیر، چرم مصنوعی و پارچه کوردورا' },
      { label: 'زیره', value: 'کاپ‌سول سفید دور‌دوخت با آج ضدلغزش' },
    ],
    faqs: [
      {
        question: 'آیا پوشیدن و درآوردن این مدل ساق‌بلند راحت است؟',
        answer:
          'بله، بازشدن کامل زبانه و بندهای بلند کمک می‌کند کفش به‌راحتی پوشیده و تنظیم شود.',
      },
    ],
  },
  {
    id: 'yalda-slipon-daily',
    title: 'کفش اسلیپ‌آن بدون بند روزمره مشکی با زیره سفید',
    modelSubtitle: 'کد مدل ۳۰۵ · پوشیدن سریع',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'casual',
    categoryLabel: 'روزمره و کژوال',
    image: sliponComfortSvg,
    gallery: [sliponComfortSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کفش راحت بدون نیاز به بستن بند، سبک و نرم برای استفاده روزمره، سفر و مسیرهای طولانی.',
    fullDescription:
      'کفش اسلیپ‌آن با کش‌های جانبی مخفی و بندک پشت پاشنه به‌سرعت پوشیده می‌شود و برای افرادی که راحتی و سرعت در استفاده روزانه را در اولویت قرار می‌دهند طراحی شده است.',
    variants: [
      {
        id: 'slip-black-40',
        label: 'مشکی ذغالی · سایز ۴۰',
        colorName: 'مشکی ذغالی',
        colorHex: '#181D29',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۰',
        price: 1690000,
        originalPrice: 1920000,
        stock: 8,
        image: sliponComfortSvg,
      },
      {
        id: 'slip-slate-41',
        label: 'سرمه‌ای تیره · سایز ۴۱',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#2A3142',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۱',
        price: 1690000,
        stock: 6,
        image: sliponComfortSvg,
      },
    ],
    specs: [
      { label: 'نوع طراحی', value: 'اسلیپ‌آن بدون بند با کش جانبی منعطف' },
      { label: 'جنس رویه (نمونه)', value: 'پارچه بافته‌شده تنفس‌پذیر' },
      { label: 'زیره', value: 'فوم سبک سفید با انعطاف‌پذیری بالا' },
    ],
    faqs: [],
  },
  {
    id: 'yalda-trail-olive',
    title: 'کفش پیاده‌روی و طبیعت‌گردی سبک زیتونی با زیره آج‌دار',
    modelSubtitle: 'کد مدل ۲۰۸ · مسیرهای ناهموار',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'running',
    categoryLabel: 'اسپرت و رانینگ',
    image: trailOutdoorSvg,
    gallery: [trailOutdoorSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کفش مقاوم زیتونی با محافظ پنجه و آج عمیق زیره برای پیاده‌روی در مسیرهای سنگی و پارک‌ها.',
    fullDescription:
      'اگر آخر هفته‌ها به پیاده‌روی در مسیرهای طبیعی و پارک‌های کوهپایه‌ای می‌روید، این مدل با زیره آج‌دار و تقویت پنجه و پاشنه تعادل خوبی ایجاد می‌کند.',
    variants: [
      {
        id: 'trail-olive-42',
        label: 'زیتونی / مشکی · سایز ۴۲',
        colorName: 'زیتونی',
        colorHex: '#5D6B4A',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۲',
        price: 2650000,
        stock: 6,
        image: trailOutdoorSvg,
      },
      {
        id: 'trail-olive-43',
        label: 'زیتونی / مشکی · سایز ۴۳',
        colorName: 'زیتونی',
        colorHex: '#5D6B4A',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'سایز ۴۳',
        price: 2650000,
        stock: 4,
        image: trailOutdoorSvg,
      },
    ],
    specs: [
      { label: 'زیره', value: 'آج عمیق مقاوم در برابر لغزش' },
      { label: 'محافظت', value: 'تقویت جلوی پنجه و پاشنه' },
      { label: 'کاربری', value: 'پیاده‌روی طبیعت، سفر و روزهای بارانی سبک' },
    ],
    faqs: [],
  },
  {
    id: 'yalda-care-kit',
    title: 'کیت تمیزکننده فوم کتونی همراه برس چوبی و دستمال مایکروفایبر',
    modelSubtitle: 'ست سه‌تکه مراقبت کفش',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'care',
    categoryLabel: 'مراقبت و اکسسوری',
    image: careFoamSvg,
    gallery: [careFoamSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'فوم تمیزکننده ملایم مناسب چرم، پارچه و زیره سفید بدون نیاز به شست‌وشو در ماشین لباسشویی.',
    fullDescription:
      'برای حفظ ظاهر تازه کتونی‌ها و جلوگیری از زردشدن زیره یا آسیب‌دیدن چسب کفش در شست‌وشوی ماشینی، این ست مراقبتی نمونه شامل محلول فوم پمپی، برس موی نرم و دستمال جذب رطوبت است.',
    variants: [
      {
        id: 'care-kit-std',
        label: 'ست کامل ۱۵۰ میلی‌لیتر + برس و دستمال',
        colorName: 'ست آبی و طبیعی',
        colorHex: '#1646B8',
        optionGroupLabel: 'محتویات بسته',
        optionValue: 'فوم ۱۵۰ml + برس + دستمال',
        price: 490000,
        originalPrice: 580000,
        stock: 20,
        image: careFoamSvg,
      },
    ],
    specs: [
      { label: 'حجم محلول فوم (نمونه)', value: '۱۵۰ میلی‌لیتر پمپی' },
      { label: 'اقلام همراه', value: 'برس چوبی نرم + دستمال مایکروفایبر' },
      { label: 'مناسب سطوح', value: 'چرم صنعتی، مش پارچه‌ای و دیواره زیره سفید' },
    ],
    faqs: [
      {
        question: 'آیا برای کتونی‌های سفید قابل استفاده است؟',
        answer:
          'بله، فوم بدون سفیدکننده‌های خشن تهیه شده تا لکه‌های روزمره را از روی رویه و لبه زیره پاک کند.',
      },
    ],
  },
  {
    id: 'yalda-sport-socks',
    title: 'پک دو جفت جوراب ساق‌بلند اسپرت نخی کوبالت و سفید',
    modelSubtitle: 'فری‌سایز ۳۹ تا ۴۴',
    collectionName: 'فروشگاه کفش یلدا ۲',
    categoryId: 'care',
    categoryLabel: 'مراقبت و اکسسوری',
    image: sportSocksSvg,
    gallery: [sportSocksSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'جوراب ساق‌بلند با کف حوله‌ای نرم و ساق کشباف برای تکمیل استایل کتونی و جلوگیری از تاول.',
    fullDescription:
      'جوراب اسپرت مناسب کفش‌های ساق‌کوتاه و ساق‌بلند که با بافت تنفس‌پذیر و کفی ضخیم‌تر، نرمی داخل کفش را در طول روز تکمیل می‌کند.',
    variants: [
      {
        id: 'socks-pack-std',
        label: 'پک ۲ جفت (سفید و آبی کوبالت)',
        colorName: 'سفید و آبی کوبالت',
        colorHex: '#1646B8',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز ۳۹ تا ۴۴',
        price: 260000,
        stock: 30,
        image: sportSocksSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: '۸۰٪ نخ پنبه + ۱۸٪ پلی‌آمید + ۲٪ الاستین' },
      { label: 'تعداد در بسته', value: '۲ جفت (یک جفت سفید راه آبی + یک جفت آبی کوبالت)' },
      { label: 'سایز مناسب', value: 'مناسب پاهای سایز ۳۹ تا ۴۴' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
