/**
 * Footer component with credits.
 */
export default function Footer() {
  return (
    <footer className="border-t border-surface-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Simulator Penjadwalan CPU &mdash; Tugas Besar Sistem Operasi
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-600">
              FCFS &bull; SJF &bull; Round Robin &bull; Priority
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
