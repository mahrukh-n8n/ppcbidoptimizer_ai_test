import { BidCalculator } from "./components/BidCalculator";

export default function Home(): React.ReactElement {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <header className="mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-slate-900">
              Amazon PPC Bid Optimizer
            </h1>
            <p className="mt-2 text-slate-600">
              Calculate optimal bid amounts across Top of Search, Rest of Search,
              and Product Pages placements with accurate modifier-to-bid
              synchronization.
            </p>
          </div>
        </header>

        {/* Bid Calculator - Main Content */}
        <BidCalculator />

        {/* Footer */}
        <footer className="mt-8 py-6 border-t border-slate-200">
          <div className="text-center text-sm text-slate-500">
            <p>Amazon PPC Bid Optimizer — Built with Next.js and Recharts</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
