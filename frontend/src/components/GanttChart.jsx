import { useMemo } from "react";

/**
 * GanttChart — Modern horizontal Gantt chart with colored process blocks.
 */

const ALGO_COLORS = {
  fcfs: { bg: "bg-indigo-600", text: "text-indigo-100", idle: "bg-slate-700" },
  sjf: { bg: "bg-teal-600", text: "text-teal-100", idle: "bg-slate-700" },
  round_robin: { bg: "bg-amber-600", text: "text-amber-100", idle: "bg-slate-700" },
  priority: { bg: "bg-purple-600", text: "text-purple-100", idle: "bg-slate-700" },
};

const PROCESS_SHADES = {
  fcfs: [
    "bg-indigo-500", "bg-indigo-600", "bg-indigo-400", "bg-indigo-700",
    "bg-blue-500", "bg-blue-600", "bg-sky-500", "bg-indigo-300",
  ],
  sjf: [
    "bg-teal-500", "bg-teal-600", "bg-teal-400", "bg-teal-700",
    "bg-emerald-500", "bg-emerald-600", "bg-cyan-600", "bg-teal-300",
  ],
  round_robin: [
    "bg-amber-500", "bg-amber-600", "bg-amber-400", "bg-amber-700",
    "bg-orange-500", "bg-orange-600", "bg-yellow-500", "bg-amber-300",
  ],
  priority: [
    "bg-purple-500", "bg-purple-600", "bg-purple-400", "bg-purple-700",
    "bg-violet-500", "bg-violet-600", "bg-fuchsia-600", "bg-purple-300",
  ],
};

export default function GanttChart({ gantt, algorithmKey, title }) {
  const colors = ALGO_COLORS[algorithmKey] || ALGO_COLORS.fcfs;
  const shades = PROCESS_SHADES[algorithmKey] || PROCESS_SHADES.fcfs;

  // Build a stable color map for processes
  const processColorMap = useMemo(() => {
    if (!gantt) return {};
    const map = {};
    let idx = 0;
    gantt.forEach((block) => {
      if (block.process !== "Idle" && !(block.process in map)) {
        map[block.process] = shades[idx % shades.length];
        idx++;
      }
    });
    return map;
  }, [gantt, shades]);

  if (!gantt || gantt.length === 0) return null;

  const totalTime = Math.max(...gantt.map((g) => g.end));
  const minTime = Math.min(...gantt.map((g) => g.start));
  const timeRange = totalTime - minTime || 1; // Prevent division by zero

  // Generate time markers
  const timeMarkers = [];
  for (let t = minTime; t <= totalTime; t++) {
    timeMarkers.push(t);
  }

  return (
    <div className="animate-slide-up">
      <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-4 flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colors.bg}`}></span>
        {title}
      </h4>

      <div className="overflow-x-auto pb-3">
        <div className="min-w-[400px] px-4">
          {/* Gantt blocks track */}
          <div className="flex h-11 rounded-lg overflow-hidden shadow-sm bg-surface-850 border border-surface-800">
            {gantt.map((block, idx) => {
              const width = ((block.end - block.start) / timeRange) * 100;
              const isIdle = block.process === "Idle";

              return (
                <div
                  key={idx}
                  className={`gantt-block relative flex items-center justify-center ${isIdle ? "bg-slate-100 text-slate-400 font-normal" : (processColorMap[block.process] || colors.bg) + " text-white"} text-xs font-bold transition-all cursor-default border-r border-slate-200 last:border-r-0`}
                  style={{ width: `${Math.max(width, 2)}%` }}
                  title={`${block.process}: ${block.start} → ${block.end}`}
                >
                  {width > (isIdle ? 4.5 : 1.5) && (
                    <span className={`truncate px-0.5 ${isIdle ? "font-sans font-semibold tracking-wider text-[10px] uppercase opacity-70" : "font-mono text-[10px]"}`}>
                      {isIdle ? "Idle" : block.process}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time axis */}
          <div className="relative h-6 mt-2 font-mono">
            {(() => {
              const seen = new Set();
              return gantt.map((block, idx) => {
                if (seen.has(block.start)) return null;
                seen.add(block.start);
                const leftPercent = ((block.start - minTime) / timeRange) * 100;
                return (
                  <span
                    key={`start-${idx}`}
                    className="absolute text-[10px] text-slate-500 font-semibold -translate-x-1/2"
                    style={{ left: `${leftPercent}%`, top: 0 }}
                  >
                    {block.start}
                  </span>
                );
              });
            })()}
            {/* End marker for last block */}
            <span
              className="absolute text-[10px] text-slate-500 font-semibold -translate-x-1/2"
              style={{ left: "100%", top: 0 }}
            >
              {totalTime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
