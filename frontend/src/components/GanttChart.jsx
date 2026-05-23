import { useMemo } from "react";

/**
 * GanttChart — Modern horizontal Gantt chart with colored process blocks.
 */

const ALGO_COLORS = {
  fcfs: { bg: "bg-blue-500", text: "text-blue-100", idle: "bg-slate-700" },
  sjf: { bg: "bg-emerald-500", text: "text-emerald-100", idle: "bg-slate-700" },
  round_robin: { bg: "bg-amber-500", text: "text-amber-100", idle: "bg-slate-700" },
  priority: { bg: "bg-purple-500", text: "text-purple-100", idle: "bg-slate-700" },
};

const PROCESS_SHADES = {
  fcfs: [
    "bg-blue-500", "bg-blue-600", "bg-blue-400", "bg-sky-500",
    "bg-blue-700", "bg-cyan-500", "bg-sky-600", "bg-blue-300",
  ],
  sjf: [
    "bg-emerald-500", "bg-emerald-600", "bg-green-500", "bg-teal-500",
    "bg-emerald-400", "bg-green-600", "bg-teal-600", "bg-emerald-700",
  ],
  round_robin: [
    "bg-amber-500", "bg-orange-500", "bg-yellow-500", "bg-amber-600",
    "bg-orange-400", "bg-yellow-600", "bg-amber-400", "bg-orange-600",
  ],
  priority: [
    "bg-purple-500", "bg-violet-500", "bg-fuchsia-500", "bg-purple-600",
    "bg-violet-400", "bg-fuchsia-600", "bg-purple-400", "bg-violet-600",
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
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colors.bg}`}></span>
        {title}
      </h4>

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[400px]">
          {/* Gantt blocks */}
          <div className="flex h-11 rounded-xl overflow-hidden shadow-inner bg-slate-900/50">
            {gantt.map((block, idx) => {
              const width = ((block.end - block.start) / timeRange) * 100;
              const isIdle = block.process === "Idle";

              return (
                <div
                  key={idx}
                  className={`gantt-block relative flex items-center justify-center ${isIdle ? "bg-slate-800/80" : processColorMap[block.process] || colors.bg} ${isIdle ? "text-slate-500" : colors.text} text-[11px] font-bold transition-all cursor-default border-r border-black/20 last:border-r-0`}
                  style={{ width: `${Math.max(width, 2)}%` }}
                  title={`${block.process}: ${block.start} → ${block.end}`}
                >
                  {width > 5 && (
                    <span className="truncate px-1">{isIdle ? "💤" : block.process}</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Time axis — deduplicated markers */}
          <div className="relative h-6 mt-1">
            {(() => {
              const seen = new Set();
              return gantt.map((block, idx) => {
                if (seen.has(block.start)) return null;
                seen.add(block.start);
                const leftPercent = ((block.start - minTime) / timeRange) * 100;
                return (
                  <span
                    key={`start-${idx}`}
                    className="absolute text-[9px] text-slate-500 font-mono -translate-x-1/2"
                    style={{ left: `${leftPercent}%`, top: 0 }}
                  >
                    {block.start}
                  </span>
                );
              });
            })()}
            {/* End marker for last block */}
            <span
              className="absolute text-[9px] text-slate-500 font-mono -translate-x-1/2"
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
