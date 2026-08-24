'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function ProcessingPage() {
  const { state, triggerAutoHeal } = useApp();

  return (
    <main className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-amber-600">Step 3 of 4</span>
        <h1 className="text-3xl font-bold mt-1">Processing Payment</h1>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 space-y-3">
        <div className="flex items-center gap-3 text-amber-800">
          <div className="w-4 h-4 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          <h2 className="font-bold text-lg">System Out of Sync (Glitch State)</h2>
        </div>
        <p className="text-sm text-amber-900">
          Payment complete, but the central Parivahan database hasn&apos;t acknowledged the transaction yet.
        </p>
        <div className="text-xs bg-amber-100 p-3 rounded font-mono text-amber-900 mt-2">
          Active Failure Flag: <b>{state.failureMode || 'NONE'}</b>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center pt-2">
        <Link href="/pay">
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md font-medium hover:bg-gray-200">
            ← Retry Payment
          </button>
        </Link>
        <Link href="/resolved">
          <button 
            onClick={triggerAutoHeal}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-indigo-700 transition"
          >
            Run Auto-Heal Reconciliation →
          </button>
        </Link>
      </div>
    </main>
  );
}
