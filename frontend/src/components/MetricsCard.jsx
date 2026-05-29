/**
 * MetricsCard — Displays average WT, TAT, RT, and Throughput for an algorithm.
 */
export default function MetricsCard({ metrics, algorithmKey }) {
  if (!metrics) return null;

  const colorMap = {
    fcfs: { accent: "text-indigo-700" },
    sjf: { accent: "text-teal-700" },
    round_robin: { accent: "text-amber-700" },
    priority: { accent: "text-purple-700" },
  };

  const styles = colorMap[algorithmKey] || colorMap.fcfs;

  const items = [
    {
      label: "Rata-rata Waktu Tunggu",
      value: metrics.avg_wt,
      icon: (
        <svg className={`w-4 h-4 ${styles.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      )
    },
    {
      label: "Rata-rata Turnaround",
      value: metrics.avg_tat,
      icon: (
        <svg className={`w-4 h-4 ${styles.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
      )
    },
    {
      label: "Rata-rata Respons",
      value: metrics.avg_rt,
      icon: (
        <svg className={`w-4 h-4 ${styles.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      )
    },
    {
      label: "Throughput",
      value: metrics.throughput,
      icon: (
        <svg className={`w-4 h-4 ${styles.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125z" />
        </svg>
      ),
      suffix: " p/u"
    },
  ];

  return (
    <div className="rounded-xl bg-surface-900 p-4 border border-surface-800 shadow-sm">
      <div className="grid grid-cols-2 gap-4 divide-x divide-y divide-surface-800">
        {items.map((item, idx) => (
          <div key={item.label} className={`flex flex-col items-center justify-center p-2 ${idx === 0 ? "border-t-0 border-l-0" : ""} ${idx === 1 ? "border-t-0" : ""} ${idx === 2 ? "border-l-0" : ""}`}>
            <p className="mb-1">{item.icon}</p>
            <p className={`text-base font-bold font-mono ${styles.accent}`}>
              {item.value}
              {item.suffix && <span className="text-[10px] font-normal text-slate-500 font-sans ml-0.5">{item.suffix}</span>}
            </p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 text-center">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
