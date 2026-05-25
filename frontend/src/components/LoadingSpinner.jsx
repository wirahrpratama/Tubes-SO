/**
 * Loading spinner with pulsing animation.
 */
export default function LoadingSpinner({ message = "Running simulation..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 animate-fade-in">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-surface-800"></div>
        <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-2 border-transparent border-t-indigo-600 animate-spin"></div>
      </div>
      <p className="text-slate-500 text-xs font-bold tracking-widest uppercase font-mono">{message}</p>
    </div>
  );
}
