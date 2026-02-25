import PanelCard from '../common/PanelCard';

function LineChartCard({ data }) {
  const maxValue = Math.max(...data.map((point) => point.value));
  const minValue = Math.min(...data.map((point) => point.value));
  const range = maxValue - minValue || 1;
  const total = data.reduce((sum, point) => sum + point.value, 0);
  const average = Math.round(total / data.length);
  const lastPoint = data[data.length - 1];
  const growth = data.length > 1 ? Math.round(((lastPoint.value - data[0].value) / data[0].value) * 100) : 0;

  const coordinates = data.map((point, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * 100;
    const y = 90 - ((point.value - minValue) / range) * 72;
    return { ...point, x, y };
  });

  const polylinePoints = coordinates.map((point) => `${point.x},${point.y}`).join(' ');
  const areaPath = `M0,90 L${polylinePoints} L100,90 Z`;

  return (
    <PanelCard
      title="روند عملکرد ماهانه"
      subtitle="تحلیل پیشرفت کیفیت کلاس ها در 8 ماه اخیر"
      action={<span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">+{growth}% رشد</span>}
    >
      <div className="space-y-4">
        <div className="h-64 rounded-xl bg-slate-50 p-4">
          <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none" dir="ltr">
            {[15, 35, 55, 75].map((line) => (
              <line key={line} x1="0" y1={line} x2="100" y2={line} stroke="#dbeafe" strokeDasharray="2 4" />
            ))}
            <path d={areaPath} fill="url(#areaGradient)" opacity="0.6" />
            <polyline
              fill="none"
              points={polylinePoints}
              stroke="#0284c7"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {coordinates.map((point) => (
              <circle key={point.label} cx={point.x} cy={point.y} r="1.8" fill="#0369a1" />
            ))}
            <defs>
              <linearGradient id="areaGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center text-xs text-slate-500">
          {data.map((point) => (
            <div key={point.label}>
              <p className="font-semibold text-slate-700">{point.value}%</p>
              <p>{point.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">میانگین</p>
            <p className="text-lg font-bold text-slate-900">{average}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">کمترین مقدار</p>
            <p className="text-lg font-bold text-slate-900">{minValue}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">بیشترین مقدار</p>
            <p className="text-lg font-bold text-slate-900">{maxValue}%</p>
          </div>
        </div>
      </div>
    </PanelCard>
  );
}

export default LineChartCard;
