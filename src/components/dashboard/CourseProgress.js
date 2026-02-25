import PanelCard from '../common/PanelCard';

const toneClasses = {
  sky: 'bg-sky-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
};

function CourseProgress({ items }) {
  return (
    <PanelCard title="پیشرفت کلاس ها" subtitle="درصد تکمیل سرفصل هر کلاس">
      <div className="space-y-4">
        {items.map((course) => (
          <article key={course.id}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <h4 className="font-semibold text-slate-800">{course.name}</h4>
              <span className="text-slate-500">{course.students} دانش آموز</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${toneClasses[course.tone] ?? 'bg-sky-500'}`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-slate-500">{course.progress}% تکمیل شده</div>
          </article>
        ))}
      </div>
    </PanelCard>
  );
}

export default CourseProgress;
