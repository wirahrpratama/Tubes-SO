/**
 * ResultTable — Read-only table showing scheduling results per algorithm.
 */
export default function ResultTable({ title, results, color, algorithmKey }) {
  if (!results || results.length === 0) return null;

  const colorMap = {
    fcfs: { badge: "bg-blue-500/15 text-blue-400 border-blue-500/25", header: "text-blue-400" },
    sjf: { badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25", header: "text-emerald-400" },
    round_robin: { badge: "bg-amber-500/15 text-amber-400 border-amber-500/25", header: "text-amber-400" },
    priority: { badge: "bg-purple-500/15 text-purple-400 border-purple-500/25", header: "text-purple-400" },
  };

  const styles = colorMap[algorithmKey] || colorMap.fcfs;

  return (
    <div className="glass rounded-2xl p-5 gradient-border animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${styles.badge}`}>
          {algorithmKey?.toUpperCase().replace("_", " ")}
        </span>
        <h3 className={`text-sm font-semibold ${styles.header}`}>{title}</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-400 uppercase tracking-wider border-b border-slate-800/50">
              <th className="text-left py-2 px-2 font-semibold">PID</th>
              <th className="text-center py-2 px-2 font-semibold">Arrival</th>
              <th className="text-center py-2 px-2 font-semibold">Burst</th>
              <th className="text-center py-2 px-2 font-semibold">Start</th>
              <th className="text-center py-2 px-2 font-semibold">Finish</th>
              <th className="text-center py-2 px-2 font-semibold">Waiting</th>
              <th className="text-center py-2 px-2 font-semibold">Turnaround</th>
              <th className="text-center py-2 px-2 font-semibold">Response</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/30">
            {results.map((row) => (
              <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="py-2 px-2 font-semibold text-slate-200">{row.id}</td>
                <td className="py-2 px-2 text-center text-slate-400">{row.arrival}</td>
                <td className="py-2 px-2 text-center text-slate-400">{row.burst}</td>
                <td className="py-2 px-2 text-center text-slate-300">{row.start}</td>
                <td className="py-2 px-2 text-center text-slate-300">{row.finish}</td>
                <td className="py-2 px-2 text-center font-medium text-amber-400">{row.waiting}</td>
                <td className="py-2 px-2 text-center font-medium text-emerald-400">{row.turnaround}</td>
                <td className="py-2 px-2 text-center font-medium text-blue-400">{row.response}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
