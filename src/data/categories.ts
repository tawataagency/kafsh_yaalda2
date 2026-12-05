export type CategoryId =
  | 'all'
  | 'sneakers'
  | 'running'
  | 'casual'
  | 'hightop'
  | 'care';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های کفش، کتونی و لوازم مراقبتی در فروشگاه کفش یلدا ۲',
  },
  {
    id: 'sneakers',
    title: 'کتونی و استریت‌ور',
    shortTitle: 'کتونی',
    description: 'کتونی‌های کلاسیک، رِترو و چانکی هماهنگ با استایل نوجوانان و جوانان',
  },
  {
    id: 'running',
    title: 'اسپرت و رانینگ',
    shortTitle: 'اسپرت',
    description: 'کفش‌های سبک و تنفس‌پذیر مناسب پیاده‌روی طولانی، باشگاه و فعالیت روزانه',
  },
  {
    id: 'casual',
    title: 'روزمره و کژوال',
    shortTitle: 'روزمره',
    description: 'مدل‌های مینیمال سفید و اسلیپ‌آن راحت برای دانشگاه، محل کار و دورهمی',
  },
  {
    id: 'hightop',
    title: 'مدل‌های ساق‌بلند',
    shortTitle: 'ساق‌بلند',
    description: 'کتونی‌های ساق‌دار با مچ پددار مناسب استایل خیابانی و چهارفصل',
  },
  {
    id: 'care',
    title: 'مراقبت و اکسسوری',
    shortTitle: 'مراقبت',
    description: 'پکیج تمیزکننده، برس نرم و جوراب اسپرت برای نگهداری بهتر کفش‌ها',
  },
];
