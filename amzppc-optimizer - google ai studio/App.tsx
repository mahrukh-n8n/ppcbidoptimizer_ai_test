import React from 'react';
import { Calculator } from './components/Calculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <Calculator />
      <footer className="mt-12 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} consologist.com. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
