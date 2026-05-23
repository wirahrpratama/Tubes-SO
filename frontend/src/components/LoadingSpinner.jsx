/**
 * Loading spinner with pulsing animation.
 */
export default function LoadingSpinner({ message = "Running simulation..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 animate-fade-in">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-4 border-slate-700"></div>
        <div className="absolute top-0 left-0 w-14 h-14 rounded-full border-4 border-transparent border-t-indigo-500 animate-spin"></div>
        <div
          className="absolute top-1 left-1 w-12 h-12 rounded-full border-4 border-transparent border-t-purple-500 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
        ></div>
      </div>
      <p className="text-slate-400 text-sm font-medium tracking-wide">{message}</p>
    </div>
  );
}
