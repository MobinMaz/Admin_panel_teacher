import { BellIcon, MenuIcon, SearchIcon } from '../icons/Icons';

function Topbar({ title, onMenuClick }) {
  const todayLabel = new Intl.DateTimeFormat('fa-IR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="باز کردن منو"
          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:text-slate-900 lg:hidden"
        >
          <MenuIcon />
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">{todayLabel}</p>
          <h2 className="truncate text-lg font-semibold text-slate-900">{title}</h2>
        </div>

        <label className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 md:flex md:w-72">
          <SearchIcon className="h-4 w-4" />
          <input
            type="text"
            className="w-full border-none bg-transparent p-0 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            placeholder="جستجو در کلاس ها و گزارش ها"
          />
        </label>

        <button
          type="button"
          className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:text-slate-900"
          aria-label="اعلان ها"
        >
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
          <BellIcon />
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1 text-right shadow-sm transition hover:border-slate-300"
        >
          <div>
            <p className="text-xs text-slate-500">مدیر سیستم</p>
            <p className="text-sm font-semibold text-slate-900">آرسیا</p>
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-cyan-500 text-sm font-bold text-white">
            A
          </div>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
