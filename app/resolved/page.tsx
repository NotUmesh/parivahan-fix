'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function ResolvedPage() {
  const { state } = useApp();

  return (
    <main className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-green-600">Step 4 of 4</span>
        <h1 className="text-3xl font-bold mt-1">Application Resolved</h1>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-2">
        <span className="text-xs font-bold text-green-700 uppercase">Status: {state.paymentStatus}</span>
        <h2 className="text-xl font-bold text-green-900">Transaction Reconciled Automatically</h2>
        <p className="text-sm text-green-800">
          The auto-heal bot successfully synchronized your ledger status and resolved all pending states.
        </p>
      </div>

      {/* Live Audit Log Section */}
      <div className="bg-white border rounded-lg p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-gray-800">Audit Trail History</h3>
        <div className="space-y-3">
          {state.auditTrail.map((log) => (
            <div key={log.id} className="border-l-2 border-indigo-500 pl-3 py-1 text-sm">
              <div className="flex justify-between text-xs text-gray-400">
                <span>{log.source}</span>
                <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="font-medium text-gray-800 mt-0.5">{log.event}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Link href="/transparency">
          <button className="bg-purple-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-purple-700 transition">
            View Transparency Disclosure →
          </button>
        </Link>
      </div>
    </main>
  );
}
