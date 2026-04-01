'use client'; 

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('API Crash Captured:', error);
  }, [error]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-rose-100 text-center">
        <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl animate-pulse">
          ⚠️
        </div>

        <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
          System Interruption
        </h2>
        
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          We encountered a critical error while connecting to our product database. 
          Our technical team has been notified.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => reset()}
            className="w-full bg-[#2874f0] text-white font-bold py-4 rounded-xl uppercase tracking-widest text-xs hover:bg-[#1a5ac1] transition-all shadow-md active:scale-95"
          >
            Try Connection Again
          </button>
          
          <a 
            href="/" 
            className="text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            Return to Dashboard
          </a>
        </div>
      </div>
    </main>
  );
}