import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/**
 * DashboardLayout — Main layout wrapper with navbar + footer.
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-950">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-600/3 rounded-full blur-3xl"></div>
      </div>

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
