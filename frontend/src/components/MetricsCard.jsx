/**
 * MetricsCard — Displays average WT, TAT, RT, and Throughput for an algorithm.
 */
export default function MetricsCard({ metrics, algorithmKey }) {
  if (!metrics) return null;

  const colorMap = {
    fcfs: { gradient: "from-blue-600/20 to-blue-800/10", accent: "text-blue-400", bar: "bg-blue-500" },
    sjf: { gradient: "from-emerald-600/20 to-emerald-800/10", accent: "text-emerald-400", bar: "bg-emerald-500" },
    round_robin: { gradient: "from-amber-600/20 to-amber-800/10", accent: "text-amber-400", bar: "bg-amber-500" },
    priority: { gradient: "from-purple-600/20 to-purple-800/10", accent: "text-purple-400", bar: "bg-purple-500" },
  };

  const styles = colorMap[algorithmKey] || colorMap.fcfs;

  const items = [
    { label: "Avg Waiting", value: metrics.avg_wt, icon: "⏳" },
    { label: "Avg Turnaround", value: metrics.avg_tat, icon: "🔄" },
    { label: "Avg Response", value: metrics.avg_rt, icon: "⚡" },
    { label: "Throughput", value: metrics.throughput, icon: "📊", suffix: " p/u" },
  ];

  return (
    <div className={`rounded-xl bg-gradient-to-br ${styles.gradient} p-4 border border-white/5`}>
      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <p className="text-lg mb-0.5">{item.icon}</p>
            <p className={`text-lg font-bold ${styles.accent}`}>
              {item.value}
              {item.suffix && <span className="text-[10px] font-normal text-slate-500">{item.suffix}</span>}
            </p>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
