import ActivityFeed from '../components/dashboard/ActivityFeed';
import AssignmentsTable from '../components/dashboard/AssignmentsTable';
import BarChartCard from '../components/dashboard/BarChartCard';
import CourseProgress from '../components/dashboard/CourseProgress';
import LineChartCard from '../components/dashboard/LineChartCard';
import StatGrid from '../components/dashboard/StatGrid';
import {
  activities,
  assignments,
  attendanceSeries,
  courseProgress,
  performanceSeries,
  statCards,
} from '../data/dashboardData';

function DashboardPage() {
  return (
    <>
      <section className="overflow-hidden rounded-2xl bg-gradient-to-l from-sky-700 via-sky-600 to-cyan-500 p-5 text-white shadow-lg sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">داشبورد مدیریت معلم</h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
              نمای یکپارچه از وضعیت کلاس ها، عملکرد دانش آموزان و روند تکالیف برای تصمیم گیری سریع و دقیق.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
            >
              ایجاد گزارش
            </button>
            <button
              type="button"
              className="rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              افزودن کلاس
            </button>
          </div>
        </div>
      </section>

      <StatGrid items={statCards} />

      <section className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <LineChartCard data={performanceSeries} />
        </div>
        <div className="xl:col-span-4">
          <BarChartCard data={attendanceSeries} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AssignmentsTable items={assignments} />
        </div>
        <div>
          <CourseProgress items={courseProgress} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <ActivityFeed items={activities} />
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">نکات مدیریتی</h3>
          <p className="mt-1 text-sm text-slate-500">چک لیست کوتاه برای کنترل روزانه کیفیت آموزش</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="rounded-xl bg-slate-50 px-3 py-2">بررسی کلاس های با نرخ حضور زیر 85 درصد.</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">اولویت دادن به ارزیابی تکالیف با وضعیت "نیاز به بررسی".</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">تحلیل هفتگی روند عملکرد و هم راستاسازی با برنامه درسی.</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">هماهنگی برنامه هفتگی معلم ها پیش از شروع هفته جدید.</li>
          </ul>
        </article>
      </section>
    </>
  );
}

export default DashboardPage;
