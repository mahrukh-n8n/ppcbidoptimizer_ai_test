interface HeaderProps {
  className?: string;
}

export function Header({ className = "" }: HeaderProps) {
  return (
    <header className={`bg-white shadow-sm ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center sm:items-start">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Amazon PPC BID Optimizer
          </h1>
          <p className="mt-1 text-sm font-medium text-indigo-600">
            By Consologist.com
          </p>
        </div>
      </div>
    </header>
  );
}
