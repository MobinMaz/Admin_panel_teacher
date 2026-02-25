export const navItems = [
  { id: 'home', label: 'خانه', icon: 'home' },
  { id: 'dashboard', label: 'داشبورد', icon: 'grid' },
  { id: 'courses', label: 'کلاس ها', icon: 'book' },
  { id: 'schedule', label: 'برنامه هفتگی', icon: 'calendar' },
  { id: 'settings', label: 'تنظیمات', icon: 'settings' },
];

export const statCards = [
  {
    id: 'students',
    title: 'دانش آموز فعال',
    value: '1,248',
    change: '+12.4%',
    trend: 'up',
    description: 'نسبت به ماه قبل',
    icon: 'users',
  },
  {
    id: 'completion',
    title: 'میانگین تکمیل تکلیف',
    value: '86%',
    change: '+4.1%',
    trend: 'up',
    description: 'در 30 روز گذشته',
    icon: 'trend',
  },
  {
    id: 'classes',
    title: 'کلاس جاری',
    value: '28',
    change: '-2.3%',
    trend: 'down',
    description: 'نسبت به ترم قبل',
    icon: 'book',
  },
  {
    id: 'attendance',
    title: 'نرخ حضور هفتگی',
    value: '92%',
    change: '+1.8%',
    trend: 'up',
    description: 'میانگین کل کلاس ها',
    icon: 'calendar',
  },
];

export const performanceSeries = [
  { label: 'مهر', value: 58 },
  { label: 'آبان', value: 64 },
  { label: 'آذر', value: 69 },
  { label: 'دی', value: 74 },
  { label: 'بهمن', value: 81 },
  { label: 'اسفند', value: 78 },
  { label: 'فروردین', value: 86 },
  { label: 'اردیبهشت', value: 91 },
];

export const attendanceSeries = [
  { label: 'ش', value: 88 },
  { label: 'ی', value: 92 },
  { label: 'د', value: 84 },
  { label: 'س', value: 95 },
  { label: 'چ', value: 90 },
  { label: 'پ', value: 86 },
  { label: 'ج', value: 78 },
];

export const courseProgress = [
  { id: 'math', name: 'ریاضی پیشرفته', progress: 78, students: 32, tone: 'sky' },
  { id: 'physics', name: 'فیزیک کنکور', progress: 66, students: 26, tone: 'emerald' },
  { id: 'chemistry', name: 'شیمی پایه', progress: 54, students: 21, tone: 'amber' },
  { id: 'english', name: 'زبان عمومی', progress: 83, students: 29, tone: 'rose' },
];

export const assignments = [
  {
    id: 'A-1401',
    title: 'آزمون فصل سوم ریاضی',
    className: 'نهم A',
    dueDate: '1404/11/03',
    submissions: '28 از 32',
    status: 'نیاز به بررسی',
  },
  {
    id: 'A-1402',
    title: 'تمرین تحلیلی فیزیک',
    className: 'دهم B',
    dueDate: '1404/11/05',
    submissions: '22 از 26',
    status: 'در حال انجام',
  },
  {
    id: 'A-1403',
    title: 'کوییز مفهومی شیمی',
    className: 'یازدهم C',
    dueDate: '1404/11/07',
    submissions: '21 از 21',
    status: 'تکمیل شده',
  },
  {
    id: 'A-1404',
    title: 'نگارش Essay انگلیسی',
    className: 'دوازدهم A',
    dueDate: '1404/11/08',
    submissions: '14 از 29',
    status: 'تاخیر بالا',
  },
];

export const activities = [
  {
    id: 1,
    title: 'ارزیابی آزمون ریاضی برای کلاس نهم کامل شد.',
    time: '10 دقیقه قبل',
    type: 'success',
  },
  {
    id: 2,
    title: '3 دانش آموز جدید در کلاس فیزیک ثبت نام کردند.',
    time: '45 دقیقه قبل',
    type: 'info',
  },
  {
    id: 3,
    title: 'موعد تمرین شیمی برای 7 دانش آموز گذشته است.',
    time: '1 ساعت قبل',
    type: 'warning',
  },
  {
    id: 4,
    title: 'برنامه هفتگی ترم جدید منتشر شد.',
    time: 'امروز - 09:20',
    type: 'default',
  },
];
