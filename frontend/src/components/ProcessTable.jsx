/**
 * ProcessTable — Editable table for process input.
 * Each row: PID, Arrival Time, Burst Time, Priority, Delete button.
 */
export default function ProcessTable({ processes, onChange, onRemove }) {
  const handleChange = (index, field, value) => {
    onChange(index, field, value);
  };

  if (processes.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <p className="text-sm">No processes added yet</p>
        <p className="text-xs mt-1 text-slate-600">Click "Add Process" or "Sample Data" to begin</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-slate-400 text-xs uppercase tracking-wider">
            <th className="text-left py-3 px-3 font-semibold">Process ID</th>
            <th className="text-left py-3 px-3 font-semibold">Arrival Time</th>
            <th className="text-left py-3 px-3 font-semibold">Burst Time</th>
            <th className="text-left py-3 px-3 font-semibold">Priority</th>
            <th className="text-center py-3 px-3 font-semibold w-16"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/50">
          {processes.map((proc, idx) => (
            <tr
              key={idx}
              className="group hover:bg-white/[0.02] transition-colors"
            >
              <td className="py-2 px-3">
                <input
                  id={`process-id-${idx}`}
                  type="text"
                  value={proc.id}
                  onChange={(e) => handleChange(idx, "id", e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition placeholder-slate-600"
                  placeholder="P1"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  id={`arrival-${idx}`}
                  type="number"
                  min="0"
                  value={proc.arrival}
                  onChange={(e) => handleChange(idx, "arrival", e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition placeholder-slate-600"
                  placeholder="0"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  id={`burst-${idx}`}
                  type="number"
                  min="1"
                  value={proc.burst}
                  onChange={(e) => handleChange(idx, "burst", e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition placeholder-slate-600"
                  placeholder="1"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  id={`priority-${idx}`}
                  type="number"
                  min="0"
                  value={proc.priority}
                  onChange={(e) => handleChange(idx, "priority", e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition placeholder-slate-600"
                  placeholder="0"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <button
                  id={`remove-process-${idx}`}
                  onClick={() => onRemove(idx)}
                  className="p-1.5 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove process"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
