import { ArrowDownIcon, ArrowUpIcon, MetricIcons } from '../icons/Icons';

function StatCard({ title, value, change, trend, description, icon }) {
  const Icon = MetricIcons[icon];
  const isUp = trend === 'up';
  const trendClass = isUp ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50';

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-700">
          {Icon ? <Icon className="h-5 w-5" /> : null}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${trendClass}`}>
          {isUp ? <ArrowUpIcon className="h-3.5 w-3.5" /> : <ArrowDownIcon className="h-3.5 w-3.5" />}
          {change}
        </span>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </article>
  );
}

export default StatCard;
