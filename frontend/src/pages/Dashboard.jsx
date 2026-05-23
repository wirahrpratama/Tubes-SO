import { useState, useCallback } from "react";
import SimulationForm from "../components/SimulationForm";
import ResultTable from "../components/ResultTable";
import MetricsCard from "../components/MetricsCard";
import GanttChart from "../components/GanttChart";
import ComparisonChart from "../components/ComparisonChart";
import LoadingSpinner from "../components/LoadingSpinner";
import Toast, { useToast } from "../components/Toast";
import { simulate } from "../services/api";
import { ALGORITHM_COLORS, ALGORITHM_KEYS } from "../charts/chartConfig";

/**
 * Dashboard — Main page orchestrating all sections.
 */
export default function Dashboard() {
  const [simulationData, setSimulationData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const handleSubmit = useCallback(
    async (processes, quantum) => {
      // Validate
      if (!processes || processes.length === 0) {
        addToast("error", "Please add at least one process.");
        return;
      }

      for (const proc of processes) {
        if (!proc.id || proc.id.trim() === "") {
          addToast("error", "All processes must have a valid ID.");
          return;
        }
        const arrival = Number(proc.arrival);
        const burst = Number(proc.burst);
        const priority = Number(proc.priority);

        if (isNaN(arrival) || arrival < 0) {
          addToast("error", `${proc.id}: Arrival time must be ≥ 0.`);
          return;
        }
        if (isNaN(burst) || burst <= 0) {
          addToast("error", `${proc.id}: Burst time must be > 0.`);
          return;
        }
        if (isNaN(priority) || priority < 0) {
          addToast("error", `${proc.id}: Priority must be ≥ 0.`);
          return;
        }
      }

      const q = Number(quantum);
      if (isNaN(q) || q <= 0) {
        addToast("error", "Time quantum must be > 0.");
        return;
      }

      // Check duplicate IDs
      const ids = processes.map((p) => p.id.trim());
      const uniqueIds = new Set(ids);
      if (uniqueIds.size !== ids.length) {
        addToast("error", "Duplicate process IDs detected.");
        return;
      }

      // Build payload
      const payload = processes.map((p) => ({
        id: p.id.trim(),
        arrival: Number(p.arrival),
        burst: Number(p.burst),
        priority: Number(p.priority),
      }));

      setIsLoading(true);
      setSimulationData(null);

      try {
        const data = await simulate(payload, q);
        setSimulationData(data);
        addToast("success", "Simulation completed successfully!");
      } catch (err) {
        const msg = err.response?.data?.error || err.message || "An unexpected error occurred.";
        addToast("error", msg);
      } finally {
        setIsLoading(false);
      }
    },
    [addToast]
  );

  return (
    <>
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Hero */}
      <section className="mb-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              CPU Scheduling
            </span>{" "}
            <span className="text-slate-200">Simulator</span>
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Simulate and compare FCFS, SJF, Round Robin, and Priority scheduling algorithms.
            Visualize Gantt charts and analyze performance metrics in real time.
          </p>
        </div>

        <SimulationForm onSubmit={handleSubmit} isLoading={isLoading} />
      </section>

      {/* Loading */}
      {isLoading && <LoadingSpinner />}

      {/* Results */}
      {simulationData && !isLoading && (
        <div className="space-y-10 animate-fade-in">
          {/* Section: Results + Metrics */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-slate-100">Scheduling Results</h2>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {ALGORITHM_KEYS.map((key) => {
                const algo = simulationData[key];
                if (!algo) return null;
                return (
                  <div key={key} className="space-y-4">
                    <ResultTable
                      title={ALGORITHM_COLORS[key].label}
                      results={algo.results}
                      algorithmKey={key}
                    />
                    <MetricsCard metrics={algo.metrics} algorithmKey={key} />
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section: Gantt Charts */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-slate-100">Gantt Charts</h2>
            </div>

            <div className="glass rounded-2xl p-6 gradient-border space-y-8">
              {ALGORITHM_KEYS.map((key) => {
                const algo = simulationData[key];
                if (!algo) return null;
                return (
                  <GanttChart
                    key={key}
                    gantt={algo.gantt}
                    algorithmKey={key}
                    title={ALGORITHM_COLORS[key].label}
                  />
                );
              })}
            </div>
          </section>

          {/* Section: Comparison Charts */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-slate-100">Algorithm Comparison</h2>
            </div>

            <ComparisonChart simulationData={simulationData} />
          </section>
        </div>
      )}

      {/* Empty State */}
      {!simulationData && !isLoading && (
        <div className="text-center py-20 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800/50 border border-slate-700/30 mb-5">
            <svg className="w-10 h-10 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-400 mb-2">No simulation data yet</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Add processes using the form above and click <strong className="text-slate-400">Run Simulation</strong> to see the results.
          </p>
        </div>
      )}
    </>
  );
}
