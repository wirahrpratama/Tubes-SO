/**
 * ResultTable — Read-only table showing scheduling results per algorithm.
 */
export default function ResultTable({ title, results, color, algorithmKey }) {
  if (!results || results.length === 0) return null;

  const colorMap = {
    fcfs: { badge: "bg-indigo-50 text-indigo-700 border-indigo-200", header: "text-indigo-700" },
    sjf: { badge: "bg-teal-50 text-teal-700 border-teal-200", header: "text-teal-700" },
    round_robin: { badge: "bg-amber-50 text-amber-700 border-amber-200", header: "text-amber-700" },
    priority: { badge: "bg-purple-50 text-purple-700 border-purple-200", header: "text-purple-700" },
  };

  const styles = colorMap[algorithmKey] || colorMap.fcfs;

  return (
    <div className="card p-6 shadow-sm animate-slide-up">
      <div className="flex items-center gap-3 mb-5">
        <span className={`inline-flex px-2.5 py-1 rounded-md text-[11px] font-bold border tracking-wider ${styles.badge}`}>
          {algorithmKey?.toUpperCase().replace("_", " ")}
        </span>
        <h3 className={`text-sm font-bold ${styles.header}`}>{title}</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="text-slate-500 uppercase tracking-wider border-b border-surface-800 font-semibold text-[11px]">
              <th className="py-2.5 px-2">PID</th>
              <th className="text-center py-2.5 px-2">Kedatangan</th>
              <th className="text-center py-2.5 px-2">Burst</th>
              <th className="text-center py-2.5 px-2">Mulai</th>
              <th className="text-center py-2.5 px-2">Selesai</th>
              <th className="text-center py-2.5 px-2">Tunggu</th>
              <th className="text-center py-2.5 px-2">Turnaround</th>
              <th className="text-center py-2.5 px-2">Respons</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-800 font-mono">
            {results.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-2.5 px-2 font-bold text-slate-800">{row.id}</td>
                <td className="py-2.5 px-2 text-center text-slate-600">{row.arrival}</td>
                <td className="py-2.5 px-2 text-center text-slate-600">{row.burst}</td>
                <td className="py-2.5 px-2 text-center text-slate-700">{row.start}</td>
                <td className="py-2.5 px-2 text-center text-slate-700">{row.finish}</td>
                <td className="py-2.5 px-2 text-center font-bold text-amber-600">{row.waiting}</td>
                <td className="py-2.5 px-2 text-center font-bold text-teal-600">{row.turnaround}</td>
                <td className="py-2.5 px-2 text-center font-bold text-indigo-600">{row.response}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
