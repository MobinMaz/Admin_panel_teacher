import PanelCard from '../common/PanelCard';

const typeClasses = {
  success: 'bg-emerald-500',
  info: 'bg-sky-500',
  warning: 'bg-amber-500',
  default: 'bg-slate-400',
};

function ActivityFeed({ items }) {
  return (
    <PanelCard title="فعالیت های اخیر" subtitle="آخرین رویدادهای ثبت شده در سیستم">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="mt-1 flex flex-col items-center">
              <span className={`h-2.5 w-2.5 rounded-full ${typeClasses[item.type] ?? 'bg-slate-400'}`} />
              <span className="mt-2 h-full w-px bg-slate-200" />
            </div>
            <div className="pb-4">
              <p className="text-sm font-medium leading-6 text-slate-800">{item.title}</p>
              <p className="mt-1 text-xs text-slate-500">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

export default ActivityFeed;
