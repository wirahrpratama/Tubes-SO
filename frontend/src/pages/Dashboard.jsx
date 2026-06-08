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
      if (!processes || processes.length === 0) {
        addToast("error", "Harap tambahkan setidaknya satu proses.");
        return;
      }

      for (const proc of processes) {
        if (!proc.id || proc.id.trim() === "") {
          addToast("error", "Semua proses harus memiliki ID yang valid.");
          return;
        }
        const arrival = Number(proc.arrival);
        const burst = Number(proc.burst);
        const priority = Number(proc.priority);
        if (isNaN(arrival) || arrival < 0) {
          addToast("error", `${proc.id}: Waktu kedatangan harus ≥ 0.`);
          return;
        }
        if (isNaN(burst) || burst <= 0) {
          addToast("error", `${proc.id}: Waktu burst harus > 0.`);
          return;
        }
        if (isNaN(priority) || priority < 0) {
          addToast("error", `${proc.id}: Prioritas harus ≥ 0.`);
          return;
        }
      }

      const q = Number(quantum);
      if (isNaN(q) || q <= 0) {
        addToast("error", "Waktu quantum harus > 0.");
        return;
      }

      // Check duplicate IDs
      const ids = processes.map((p) => p.id.trim());
      const uniqueIds = new Set(ids);
      if (uniqueIds.size !== ids.length) {
        addToast("error", "Terdeteksi ID proses ganda.");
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
        addToast("success", "Simulasi berhasil diselesaikan!");
      } catch (err) {
        const msg = err.response?.data?.error || err.message || "Terjadi kesalahan tak terduga.";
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

      {/* Dashboard Header */}
      <header className="mb-8 border-b border-surface-800 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Simulator Penjadwalan CPU
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Analisis dan benchmark algoritma FCFS, SJF, Round Robin, dan Priority secara real-time.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 font-mono">v1.2.0</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Konsol Siap</span>
          </div>
        </div>
      </header>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Panel */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
          <SimulationForm onSubmit={handleSubmit} isLoading={isLoading} />
        </aside>

        {/* Right Column: Output Console & Visualization */}
        <main className="lg:col-span-8">
          {isLoading && <LoadingSpinner />}

          {!simulationData && !isLoading && (
            <div className="text-center py-20 card border-dashed border-2 border-surface-800 bg-surface-850 max-w-2xl mx-auto animate-fade-in shadow-inner">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-surface-900 border border-surface-800 mb-5 text-slate-400">
                <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-800 mb-2">Belum ada data simulasi</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Tambahkan proses menggunakan panel formulir kiri dan klik <strong className="text-slate-700 font-semibold">Jalankan Simulasi</strong> untuk menghitung dan memvisualisasikan metrik.
              </p>
            </div>
          )}

          {simulationData && !isLoading && (
            <div className="space-y-10 animate-fade-in">
              {/* Section: Gantt Charts */}
              <section className="card p-6 shadow-sm border border-surface-800 bg-white">
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-surface-800">
                  <span className="w-1.5 h-4 bg-amber-500 rounded-full"></span>
                  <h2 className="text-sm font-bold text-slate-800 tracking-tight uppercase">Bagan Gantt</h2>
                </div>
                <div className="space-y-8">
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
              <section className="card p-6 shadow-sm border border-surface-800 bg-white">
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-surface-800">
                  <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
                  <h2 className="text-sm font-bold text-slate-800 tracking-tight uppercase">Perbandingan Performa</h2>
                </div>
                <ComparisonChart simulationData={simulationData} />
              </section>

              {/* Section: Detailed Metrics & Result Tables */}
              <section className="space-y-6">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-surface-800">
                  <span className="w-1.5 h-4 bg-indigo-500 rounded-full"></span>
                  <h2 className="text-sm font-bold text-slate-800 tracking-tight uppercase">Log Eksekusi Detail</h2>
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
            </div>
          )}
        </main>
      </div>
    </>
  );
}
