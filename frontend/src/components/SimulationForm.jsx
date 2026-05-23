import { useState, useCallback } from "react";
import ProcessTable from "./ProcessTable";

const SAMPLE_DATA = [
  { id: "P1", arrival: "0", burst: "8", priority: "3" },
  { id: "P2", arrival: "1", burst: "4", priority: "1" },
  { id: "P3", arrival: "2", burst: "9", priority: "2" },
  { id: "P4", arrival: "3", burst: "5", priority: "4" },
];

const EMPTY_PROCESS = { id: "", arrival: "0", burst: "1", priority: "0" };

/**
 * SimulationForm — Process input form with quantum, action buttons.
 */
export default function SimulationForm({ onSubmit, isLoading }) {
  const [processes, setProcesses] = useState([]);
  const [quantum, setQuantum] = useState("3");

  const handleProcessChange = useCallback((index, field, value) => {
    setProcesses((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }, []);

  const addProcess = useCallback(() => {
    setProcesses((prev) => {
      const nextNum = prev.length + 1;
      return [...prev, { ...EMPTY_PROCESS, id: `P${nextNum}` }];
    });
  }, []);

  const removeProcess = useCallback((index) => {
    setProcesses((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const loadSampleData = useCallback(() => {
    setProcesses(SAMPLE_DATA.map((p) => ({ ...p })));
    setQuantum("3");
  }, []);

  const resetForm = useCallback(() => {
    setProcesses([]);
    setQuantum("3");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(processes, quantum);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Process Table */}
      <div className="glass rounded-2xl p-5 gradient-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-200 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Process List
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            {processes.length} {processes.length === 1 ? "process" : "processes"}
          </span>
        </div>

        <ProcessTable
          processes={processes}
          onChange={handleProcessChange}
          onRemove={removeProcess}
        />

        {/* Action buttons row */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-800/50">
          <button
            id="add-process-btn"
            type="button"
            onClick={addProcess}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add Process
          </button>
          <button
            id="sample-data-btn"
            type="button"
            onClick={loadSampleData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/30 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Sample Data
          </button>
          <button
            id="reset-btn"
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 hover:border-slate-500/30 transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset
          </button>
        </div>
      </div>

      {/* Quantum + Submit Row */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Quantum Input */}
        <div className="glass rounded-2xl p-5 gradient-border flex-1">
          <label htmlFor="quantum-input" className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
            <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Time Quantum
            <span className="text-[10px] font-normal text-slate-500 ml-1">(Round Robin)</span>
          </label>
          <input
            id="quantum-input"
            type="number"
            min="1"
            value={quantum}
            onChange={(e) => setQuantum(e.target.value)}
            className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/40 transition placeholder-slate-600"
            placeholder="3"
          />
        </div>

        {/* Submit Button */}
        <div className="flex items-end">
          <button
            id="run-simulation-btn"
            type="submit"
            disabled={isLoading || processes.length === 0}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-300"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Simulating...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Run Simulation
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
