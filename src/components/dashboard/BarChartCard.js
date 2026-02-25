import PanelCard from '../common/PanelCard';

function BarChartCard({ data }) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <PanelCard title="حضور هفتگی" subtitle="درصد حضور در روزهای هفته">
      <div className="rounded-xl bg-slate-50 p-4">
        <div className="flex h-52 items-end gap-2" dir="ltr">
          {data.map((item) => {
            const heightPercent = Math.round((item.value / maxValue) * 100);

            return (
              <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="text-xs font-semibold text-slate-700">{item.value}%</div>
                <div className="relative flex h-40 w-full items-end justify-center rounded-lg bg-slate-200/70">
                  <div
                    className="w-3/4 rounded-md bg-gradient-to-t from-sky-700 to-cyan-400 shadow-sm"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <div className="text-xs text-slate-500">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </PanelCard>
  );
}

export default BarChartCard;
