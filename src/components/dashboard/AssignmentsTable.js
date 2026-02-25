import PanelCard from '../common/PanelCard';

const statusClasses = {
  'نیاز به بررسی': 'bg-amber-100 text-amber-700',
  'در حال انجام': 'bg-sky-100 text-sky-700',
  'تکمیل شده': 'bg-emerald-100 text-emerald-700',
  'تاخیر بالا': 'bg-rose-100 text-rose-700',
};

function AssignmentsTable({ items }) {
  return (
    <PanelCard
      title="پیگیری تکالیف"
      subtitle="آخرین تکالیف ثبت شده توسط معلم ها"
      action={
        <button
          type="button"
          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400"
        >
          مشاهده همه
        </button>
      }
    >
      <div className="overflow-x-auto">
        <table className="min-w-full text-right text-sm">
          <thead className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="whitespace-nowrap px-3 py-2">کد</th>
              <th className="whitespace-nowrap px-3 py-2">عنوان</th>
              <th className="whitespace-nowrap px-3 py-2">کلاس</th>
              <th className="whitespace-nowrap px-3 py-2">موعد</th>
              <th className="whitespace-nowrap px-3 py-2">ارسال</th>
              <th className="whitespace-nowrap px-3 py-2">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            {items.map((assignment) => (
              <tr key={assignment.id} className="border-b border-slate-100 last:border-b-0">
                <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-slate-600">{assignment.id}</td>
                <td className="whitespace-nowrap px-3 py-3 font-semibold text-slate-800">{assignment.title}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">{assignment.className}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">{assignment.dueDate}</td>
                <td className="whitespace-nowrap px-3 py-3 text-slate-600">{assignment.submissions}</td>
                <td className="whitespace-nowrap px-3 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      statusClasses[assignment.status] ?? 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {assignment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelCard>
  );
}

export default AssignmentsTable;
