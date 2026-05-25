import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/**
 * DashboardLayout — Main layout wrapper with navbar + footer.
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-950 text-slate-900">
      <Navbar />

      <main className="flex-1 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
